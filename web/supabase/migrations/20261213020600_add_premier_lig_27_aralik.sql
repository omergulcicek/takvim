-- 27 Aralık 2026 Premier Lig maçları (pencerede eksik olanlar)
-- Saatler ESPN + BBC'de aynı (TR saati).

-- Coventry City - Chelsea
WITH inserted AS (
  INSERT INTO takvim.events (
    title, description, start_date, end_date, is_all_day, status, recurrence
  )
  SELECT
    'Coventry City - Chelsea',
    NULL,
    ('2026-12-27 17:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2026-12-27 17:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false,
    'published',
    'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Coventry City - Chelsea'
      AND e.start_date = ('2026-12-27 17:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id
FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

-- Manchester United - Nottingham Forest
WITH inserted AS (
  INSERT INTO takvim.events (
    title, description, start_date, end_date, is_all_day, status, recurrence
  )
  SELECT
    'Manchester United - Nottingham Forest',
    NULL,
    ('2026-12-27 19:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2026-12-27 19:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false,
    'published',
    'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Manchester United - Nottingham Forest'
      AND e.start_date = ('2026-12-27 19:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id
FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

-- Crystal Palace - Arsenal
WITH inserted AS (
  INSERT INTO takvim.events (
    title, description, start_date, end_date, is_all_day, status, recurrence
  )
  SELECT
    'Crystal Palace - Arsenal',
    NULL,
    ('2026-12-27 22:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2026-12-27 23:55:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    false,
    'published',
    'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Crystal Palace - Arsenal'
      AND e.start_date = ('2026-12-27 22:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id
FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;
