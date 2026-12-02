-- Konferans Ligi lig aşaması 6. hafta: Red Star Belgrade - Trabzonspor (17 Aralık 2026 23:00)

WITH inserted AS (
  INSERT INTO takvim.events (
    title, description, start_date, end_date, is_all_day, status, recurrence
  )
  SELECT
    'Red Star Belgrade - Trabzonspor',
    'Konferans Ligi lig aşaması — 6. hafta',
    ('2026-12-17 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2026-12-17 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false,
    'published',
    'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Red Star Belgrade - Trabzonspor'
      AND e.start_date = ('2026-12-17 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id
FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug IN ('trabzonspor')
ON CONFLICT DO NOTHING;
