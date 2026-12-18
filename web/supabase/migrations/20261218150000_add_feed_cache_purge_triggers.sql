-- Takvim feed'leri Vercel CDN'de bir yıl tutulur. Bir kategorinin verisi değişince yalnızca o kategoriyi içeren
-- feed'lerin önbelleği temizlensin diye her değişiklik ilgili etiketleri (feed-<slug> ve feed-all) bir kuyruğa yazar.
-- İşlem commit edilirken kuyruk tek seferde Vercel'in "dangerously-delete-by-tags" API'sine gönderilir. "invalidate"
-- yerine "delete" seçildi: invalidate sonraki ilk isteğe eski kopyayı verir ve çoğu abonelik adresinin tek abonesi
-- olduğu için düzeltilen maç saati ona bir yenileme gecikmeli ulaşırdı. Bu trafikte ani yük riski önemsiz.
-- Etiket adları web/src/lib/feeds/cache-tags.ts ile aynı olmalı.
--
-- Gerekli Vault sırları (Supabase > Project Settings > Vault):
--   takvim_vercel_token       Vercel erişim token'ı
--   takvim_vercel_project_id  Vercel proje kimliği ya da adı
--   takvim_vercel_team_id     Vercel takım kimliği (kişisel hesapta boş bırakılabilir)
-- Token yoksa temizleme sessizce atlanır; veri yazımı hiçbir koşulda başarısız olmaz.

create extension if not exists pg_net;

create table if not exists takvim.feed_cache_purge_queue (
  tag text primary key
);

comment on table takvim.feed_cache_purge_queue is
  'İşlem sonunda Vercel''e gönderilecek feed önbellek etiketleri. Commit anında boşaltılır.';

alter table takvim.feed_cache_purge_queue enable row level security;
revoke all on takvim.feed_cache_purge_queue from anon, authenticated;

-- Verilen kategori slug'larının etiketlerini ve her zaman feed-all'ı kuyruğa ekler.
create or replace function takvim.enqueue_feed_cache_tags(slugs text[])
returns void
language sql
security definer
set search_path = ''
as $$
  insert into takvim.feed_cache_purge_queue (tag)
  select tag
  from unnest(
    array['feed-all'] || coalesce(
      array(select 'feed-' || s from unnest(slugs) as s where s is not null and s <> ''),
      '{}'::text[]
    )
  ) as tag
  on conflict (tag) do nothing;
$$;

-- Bir etkinliğin kategorilerinin slug'ları.
create or replace function takvim.event_category_slugs(p_event_id uuid)
returns text[]
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(array_agg(c.slug), '{}'::text[])
  from takvim.event_categories ec
  join takvim.categories c on c.id = ec.category_id
  where ec.event_id = p_event_id;
$$;

-- events: başlık, tarih, durum vb. değişiklikleri. Silmede event_categories satırları cascade ile gider ve
-- kendi tetikleyicileri kategoriyi yakalar.
create or replace function takvim.queue_feed_cache_purge_for_event()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  begin
    perform takvim.enqueue_feed_cache_tags(
      takvim.event_category_slugs(coalesce(new.id, old.id))
    );
  exception when others then
    raise warning 'takvim feed önbellek kuyruğu yazılamadı: %', sqlerrm;
  end;
  return null;
end;
$$;

create or replace function takvim.queue_feed_cache_purge_for_event_category()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  begin
    perform takvim.enqueue_feed_cache_tags(array(
      select c.slug
      from takvim.categories c
      where c.id in (
        case when tg_op <> 'DELETE' then new.category_id end,
        case when tg_op <> 'INSERT' then old.category_id end
      )
    ));
  exception when others then
    raise warning 'takvim feed önbellek kuyruğu yazılamadı: %', sqlerrm;
  end;
  return null;
end;
$$;

create or replace function takvim.queue_feed_cache_purge_for_gregorian_date()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  begin
    perform takvim.enqueue_feed_cache_tags(
      takvim.event_category_slugs(case when tg_op = 'DELETE' then old.event_id else new.event_id end)
      || case when tg_op = 'UPDATE' and old.event_id <> new.event_id
           then takvim.event_category_slugs(old.event_id) else '{}'::text[] end
    );
  exception when others then
    raise warning 'takvim feed önbellek kuyruğu yazılamadı: %', sqlerrm;
  end;
  return null;
end;
$$;

-- subjects: açıklama ve kaynak bağlantısı bağlı etkinliklerin feed'ine yansır.
create or replace function takvim.queue_feed_cache_purge_for_subject()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  begin
    perform takvim.enqueue_feed_cache_tags(array(
      select c.slug
      from takvim.events e
      join takvim.event_categories ec on ec.event_id = e.id
      join takvim.categories c on c.id = ec.category_id
      where e.subject_id = coalesce(new.id, old.id)
    ));
  exception when others then
    raise warning 'takvim feed önbellek kuyruğu yazılamadı: %', sqlerrm;
  end;
  return null;
end;
$$;

create or replace function takvim.queue_feed_cache_purge_for_category()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  begin
    perform takvim.enqueue_feed_cache_tags(array[
      case when tg_op <> 'DELETE' then new.slug end,
      case when tg_op <> 'INSERT' then old.slug end
    ]);
  exception when others then
    raise warning 'takvim feed önbellek kuyruğu yazılamadı: %', sqlerrm;
  end;
  return null;
end;
$$;

-- Kuyruğu boşaltıp etiketleri 16'lık gruplar hâlinde Vercel'e gönderir (API sınırı). pg_net isteği yalnızca işlem
-- commit edilirse yollar; geri alınan bir işlem önbelleğe dokunmaz.
create or replace function takvim.flush_feed_cache_purge_queue()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_tags text[];
  v_token text;
  v_project text;
  v_team text;
  v_params jsonb;
  i int;
begin
  -- Bu blok commit anında çalışır; içindeki hiçbir hata işlemi geri aldırmamalı.
  begin
    with drained as (
      delete from takvim.feed_cache_purge_queue returning tag
    )
    select array_agg(tag order by tag) into v_tags from drained;

    -- Aynı işlemdeki diğer kuyruk satırları için de tetiklenir; kuyruk boşsa yapılacak iş yok.
    if v_tags is null then
      return null;
    end if;

    select decrypted_secret into v_token
    from vault.decrypted_secrets where name = 'takvim_vercel_token';
    select decrypted_secret into v_project
    from vault.decrypted_secrets where name = 'takvim_vercel_project_id';
    select decrypted_secret into v_team
    from vault.decrypted_secrets where name = 'takvim_vercel_team_id';

    if coalesce(v_token, '') = '' or coalesce(v_project, '') = '' then
      raise log 'takvim feed önbelleği temizlenmedi: Vercel sırları eksik (etiketler: %)', v_tags;
      return null;
    end if;

    v_params := jsonb_strip_nulls(jsonb_build_object(
      'projectIdOrName', v_project,
      'teamId', nullif(v_team, '')
    ));

    for i in 0 .. (cardinality(v_tags) - 1) / 16 loop
      perform net.http_post(
        url := 'https://api.vercel.com/v1/edge-cache/dangerously-delete-by-tags',
        body := jsonb_build_object(
          'tags', to_jsonb(v_tags[i * 16 + 1 : i * 16 + 16]),
          'target', 'production'
        ),
        params := v_params,
        headers := jsonb_build_object(
          'Authorization', 'Bearer ' || v_token,
          'Content-Type', 'application/json'
        ),
        timeout_milliseconds := 5000
      );
    end loop;
  exception when others then
    raise warning 'takvim feed önbelleği temizlenemedi: %', sqlerrm;
  end;

  return null;
end;
$$;

revoke all on function takvim.enqueue_feed_cache_tags(text[]) from public, anon, authenticated;
revoke all on function takvim.event_category_slugs(uuid) from public, anon, authenticated;
revoke all on function takvim.queue_feed_cache_purge_for_event() from public, anon, authenticated;
revoke all on function takvim.queue_feed_cache_purge_for_event_category() from public, anon, authenticated;
revoke all on function takvim.queue_feed_cache_purge_for_gregorian_date() from public, anon, authenticated;
revoke all on function takvim.queue_feed_cache_purge_for_subject() from public, anon, authenticated;
revoke all on function takvim.queue_feed_cache_purge_for_category() from public, anon, authenticated;
revoke all on function takvim.flush_feed_cache_purge_queue() from public, anon, authenticated;

drop trigger if exists feed_cache_purge on takvim.events;
create trigger feed_cache_purge
  after insert or update or delete on takvim.events
  for each row execute function takvim.queue_feed_cache_purge_for_event();

drop trigger if exists feed_cache_purge on takvim.event_categories;
create trigger feed_cache_purge
  after insert or update or delete on takvim.event_categories
  for each row execute function takvim.queue_feed_cache_purge_for_event_category();

drop trigger if exists feed_cache_purge on takvim.event_gregorian_dates;
create trigger feed_cache_purge
  after insert or update or delete on takvim.event_gregorian_dates
  for each row execute function takvim.queue_feed_cache_purge_for_gregorian_date();

drop trigger if exists feed_cache_purge on takvim.subjects;
create trigger feed_cache_purge
  after update or delete on takvim.subjects
  for each row execute function takvim.queue_feed_cache_purge_for_subject();

drop trigger if exists feed_cache_purge on takvim.categories;
create trigger feed_cache_purge
  after insert or update or delete on takvim.categories
  for each row execute function takvim.queue_feed_cache_purge_for_category();

-- Kuyruk commit anında boşaltılır. Bir etiket kuyruğa yalnızca bir kez girer (on conflict do nothing), ilk tetiklenme
-- kuyruğun tamamını gönderir, sonrakiler boş kuyruk görüp çıkar: işlem başına tek seferlik gönderim.
drop trigger if exists feed_cache_purge_flush on takvim.feed_cache_purge_queue;
create constraint trigger feed_cache_purge_flush
  after insert on takvim.feed_cache_purge_queue
  deferrable initially deferred
  for each row execute function takvim.flush_feed_cache_purge_queue();
