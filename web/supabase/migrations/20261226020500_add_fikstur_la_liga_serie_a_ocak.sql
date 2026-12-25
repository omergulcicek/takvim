-- 9 Ocak 2027 fikstürü: Levante - Real Madrid (La Liga) ve Milan - Roma (Serie A)
-- Kickoff: ESPN ve FotMob'da aynı (17:00Z / 20:00Z → 20:00 / 23:00 TR)

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Levante - Real Madrid', NULL,
    ('2027-01-09 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2027-01-09 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Levante - Real Madrid'
      AND e.start_date = ('2027-01-09 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('la-liga')
ON CONFLICT DO NOTHING;

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Milan - Roma', NULL,
    ('2027-01-09 20:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2027-01-09 20:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Milan - Roma'
      AND e.start_date = ('2027-01-09 20:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('serie-a')
ON CONFLICT DO NOTHING;
