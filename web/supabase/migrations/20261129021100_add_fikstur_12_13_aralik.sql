-- 13 Aralık fikstürü: Arsenal - Bournemouth, Crystal Palace - Manchester United (Premier Lig), Real Madrid - Osasuna (La Liga)

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Arsenal - Bournemouth', NULL,
    ('2026-12-13 17:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2026-12-13 17:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Arsenal - Bournemouth'
      AND e.start_date = ('2026-12-13 17:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

-- 22:00 başlangıç: bitiş 00:00 olacağından 23:55 yazılır
WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Crystal Palace - Manchester United', NULL,
    ('2026-12-13 22:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2026-12-13 23:55:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Crystal Palace - Manchester United'
      AND e.start_date = ('2026-12-13 22:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Real Madrid - Osasuna', NULL,
    ('2026-12-13 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2026-12-13 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Real Madrid - Osasuna'
      AND e.start_date = ('2026-12-13 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('la-liga')
ON CONFLICT DO NOTHING;
