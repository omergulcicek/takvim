-- Süper Lig: Gaziantep FK - Galatasaray (15 Ocak 2027, 20:00)

WITH inserted AS (
  INSERT INTO takvim.events (
    title, description, start_date, end_date, is_all_day, status, recurrence
  )
  SELECT
    'Gaziantep FK - Galatasaray',
    NULL,
    ('2027-01-15 20:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2027-01-15 20:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false,
    'published',
    'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Gaziantep FK - Galatasaray'
      AND e.start_date = ('2027-01-15 20:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id
FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug IN ('galatasaray')
ON CONFLICT DO NOTHING;
