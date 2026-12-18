-- Vault'taki takvim_vercel_team_id hem takım kimliğini (team_...) hem takım slug'ını kabul etsin diye temizleme
-- fonksiyonu yenilenir. Vercel API'si ikisini ayrı parametreyle (teamId / slug) bekler.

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

    -- Takım kimliği (team_...) ya da takım slug'ı kabul edilir; API ikisini ayrı parametreyle bekler.
    v_params := jsonb_build_object('projectIdOrName', v_project);
    if coalesce(v_team, '') <> '' then
      v_params := v_params || jsonb_build_object(
        case when v_team like 'team\_%' then 'teamId' else 'slug' end,
        v_team
      );
    end if;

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
