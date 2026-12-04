-- Fikstür penceresi (5 - 19 Aralık 2026): Takvim'de eksik olan kapsam içi maçlar eklenir.
-- Kaynaklar: ESPN + Sky Sports (tarih ve başlama saatleri iki kaynakta aynı).
-- Millî takımlar (8 takım) kontrol edildi: pencerede kapsam içi maç yok.

WITH src (title, descr, kickoff, cats) AS (
  VALUES
    -- Premier Lig
    ('Manchester City - Hull City', NULL::text, '2026-12-19 18:00:00', ARRAY['premier-lig']),
    ('Liverpool - Tottenham',       NULL,       '2026-12-19 20:30:00', ARRAY['premier-lig']),
    -- La Liga
    ('Barcelona - Real Sociedad',   NULL,       '2026-12-19 23:00:00', ARRAY['la-liga']),
    -- Serie A (iki taraf da takip edilen kulüp)
    ('Roma - Juventus',             NULL,       '2026-12-19 22:45:00', ARRAY['serie-a'])
),
inserted AS (
  INSERT INTO takvim.events (
    title, description, start_date, end_date, is_all_day, status, recurrence
  )
  SELECT
    s.title,
    s.descr,
    (s.kickoff::timestamp AT TIME ZONE 'Europe/Istanbul'),
    (s.kickoff::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false,
    'published',
    'none'
  FROM src s
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = s.title
      AND e.start_date = (s.kickoff::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id, title
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT i.id, c.id
FROM inserted i
JOIN src s ON s.title = i.title
CROSS JOIN LATERAL unnest(s.cats) AS u(cat_slug)
JOIN takvim.categories c ON c.slug = u.cat_slug
ON CONFLICT DO NOTHING;
