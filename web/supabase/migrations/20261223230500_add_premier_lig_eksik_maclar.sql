-- Premier Lig: 30 Aralık 2026 ve 6 Ocak 2027 tarihli eksik maçlar eklenir (kaynak: ESPN)

-- Nottingham Forest - Newcastle United
WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Nottingham Forest - Newcastle United', NULL, ('2026-12-30 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul'), ('2026-12-30 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours', false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e WHERE e.title = 'Nottingham Forest - Newcastle United' AND e.start_date = ('2026-12-30 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

-- Chelsea - Crystal Palace
WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Chelsea - Crystal Palace', NULL, ('2027-01-06 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul'), ('2027-01-06 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours', false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e WHERE e.title = 'Chelsea - Crystal Palace' AND e.start_date = ('2027-01-06 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

-- Tottenham - Fulham
WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Tottenham - Fulham', NULL, ('2027-01-06 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul'), ('2027-01-06 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours', false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e WHERE e.title = 'Tottenham - Fulham' AND e.start_date = ('2027-01-06 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

-- Manchester City - Leeds United
WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Manchester City - Leeds United', NULL, ('2027-01-06 23:15:00'::timestamp AT TIME ZONE 'Europe/Istanbul'), ('2027-01-06 23:15:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours', false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e WHERE e.title = 'Manchester City - Leeds United' AND e.start_date = ('2027-01-06 23:15:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;
