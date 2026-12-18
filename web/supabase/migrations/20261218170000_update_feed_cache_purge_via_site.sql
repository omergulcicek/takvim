-- Önbellek temizliği artık Vercel REST API'si yerine sitenin kendi uç noktasından yapılır
-- (POST https://takvim.omergulcicek.com/api/feed-cache-purge). Site, Vercel Functions çalışma ortamının sağladığı
-- yetkiyle temizler; böylece veritabanında Vercel token'ı saklanmaz.
--
-- Akış: değişiklik etiketleri kuyruğa yazar → commit anında flush etiketleri günlüğe taşır ve uç noktayı çağırır →
-- uç nokta son birkaç dakikanın etiketlerini recent_feed_cache_purge_tags() ile okuyup temizler.
-- Etiketler istekle değil veritabanından geldiği için uç noktaya yapılan rastgele bir çağrı yalnızca az önce
-- düzenlenmiş feed'leri yeniden temizleyebilir.

create table if not exists takvim.feed_cache_purge_log (
  tag text not null,
  queued_at timestamptz not null default now()
);

create index if not exists feed_cache_purge_log_queued_at_idx
  on takvim.feed_cache_purge_log (queued_at);

comment on table takvim.feed_cache_purge_log is
  'Son değişikliklerin feed önbellek etiketleri; /api/feed-cache-purge bunları okuyup temizler. Bir günden eski kayıtlar silinir.';

alter table takvim.feed_cache_purge_log enable row level security;
revoke all on takvim.feed_cache_purge_log from anon, authenticated;

-- Uç noktanın okuduğu etiketler: son 5 dakikada kuyruğa girenler.
create or replace function takvim.recent_feed_cache_purge_tags()
returns text[]
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(array_agg(distinct tag), '{}'::text[])
  from takvim.feed_cache_purge_log
  where queued_at > now() - interval '5 minutes';
$$;

revoke all on function takvim.recent_feed_cache_purge_tags() from public;
grant execute on function takvim.recent_feed_cache_purge_tags() to anon, authenticated;

create or replace function takvim.flush_feed_cache_purge_queue()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_count int;
begin
  -- Bu blok commit anında çalışır; içindeki hiçbir hata işlemi geri aldırmamalı.
  begin
    with drained as (
      delete from takvim.feed_cache_purge_queue returning tag
    )
    insert into takvim.feed_cache_purge_log (tag)
    select tag from drained;
    get diagnostics v_count = row_count;

    -- Aynı işlemdeki diğer kuyruk satırları için de tetiklenir; kuyruk boşsa yapılacak iş yok.
    if v_count = 0 then
      return null;
    end if;

    delete from takvim.feed_cache_purge_log where queued_at < now() - interval '1 day';

    -- pg_net isteği yalnızca işlem commit edilirse gönderir.
    perform net.http_post(
      url := 'https://takvim.omergulcicek.com/api/feed-cache-purge',
      body := '{}'::jsonb,
      timeout_milliseconds := 10000
    );
  exception when others then
    raise warning 'takvim feed önbelleği temizlenemedi: %', sqlerrm;
  end;

  return null;
end;
$$;

revoke all on function takvim.flush_feed_cache_purge_queue() from public, anon, authenticated;
