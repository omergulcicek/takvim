-- Serie A: Inter - Juventus (10 Ocak) ve La Liga: Osasuna - Barcelona (10 Ocak)

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT
    'Inter - Juventus',
    NULL,
    ('2027-01-10 22:45:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2027-01-10 22:45:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Inter - Juventus'
      AND e.start_date = ('2027-01-10 22:45:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id
FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug IN ('serie-a')
ON CONFLICT DO NOTHING;

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT
    'Osasuna - Barcelona',
    NULL,
    ('2027-01-10 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2027-01-10 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Osasuna - Barcelona'
      AND e.start_date = ('2027-01-10 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id
FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug IN ('la-liga')
ON CONFLICT DO NOTHING;
