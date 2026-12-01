-- Fikstür penceresinde (2-16 Aralık 2026) eksik iki maç (Adım 2)
-- Kaynaklar: ESPN + BBC (saatler iki kaynakta aynı)

-- Hull City - Tottenham (Premier Lig, 14 Aralık 23:00)
WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT
    'Hull City - Tottenham',
    NULL,
    ('2026-12-14 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2026-12-14 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false,
    'published',
    'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Hull City - Tottenham'
      AND e.start_date = ('2026-12-14 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id
FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

-- Napoli - Milan (Serie A, 13 Aralık 22:45)
WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT
    'Napoli - Milan',
    NULL,
    ('2026-12-13 22:45:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2026-12-13 22:45:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false,
    'published',
    'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Napoli - Milan'
      AND e.start_date = ('2026-12-13 22:45:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id
FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug IN ('serie-a')
ON CONFLICT DO NOTHING;
