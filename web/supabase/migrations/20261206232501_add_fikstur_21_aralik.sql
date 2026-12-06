-- 21 Aralik 2026: La Liga (Athletic Club - Real Betis) ve Premier Lig (Chelsea - Aston Villa) maclari

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Athletic Club - Real Betis', NULL,
    ('2026-12-21 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2026-12-21 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Athletic Club - Real Betis'
      AND e.start_date = ('2026-12-21 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('la-liga')
ON CONFLICT DO NOTHING;

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Chelsea - Aston Villa', NULL,
    ('2026-12-21 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2026-12-21 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Chelsea - Aston Villa'
      AND e.start_date = ('2026-12-21 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;
