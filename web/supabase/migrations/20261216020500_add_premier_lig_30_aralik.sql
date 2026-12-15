-- Premier Lig 30 Aralık 2026 fikstürü (7 maç) eklenir

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Coventry City - Brentford', NULL, ('2026-12-30 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul'), ('2026-12-30 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours', false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Coventry City - Brentford' AND e.start_date = ('2026-12-30 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Crystal Palace - Bournemouth', NULL, ('2026-12-30 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul'), ('2026-12-30 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours', false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Crystal Palace - Bournemouth' AND e.start_date = ('2026-12-30 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Fulham - Arsenal', NULL, ('2026-12-30 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul'), ('2026-12-30 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours', false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Fulham - Arsenal' AND e.start_date = ('2026-12-30 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Manchester United - Sunderland', NULL, ('2026-12-30 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul'), ('2026-12-30 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours', false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Manchester United - Sunderland' AND e.start_date = ('2026-12-30 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Newcastle United - Nottingham Forest', NULL, ('2026-12-30 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul'), ('2026-12-30 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours', false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Newcastle United - Nottingham Forest' AND e.start_date = ('2026-12-30 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Aston Villa - Liverpool', NULL, ('2026-12-30 23:15:00'::timestamp AT TIME ZONE 'Europe/Istanbul'), ('2026-12-30 23:15:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours', false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Aston Villa - Liverpool' AND e.start_date = ('2026-12-30 23:15:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Ipswich - Chelsea', NULL, ('2026-12-30 23:15:00'::timestamp AT TIME ZONE 'Europe/Istanbul'), ('2026-12-30 23:15:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours', false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Ipswich - Chelsea' AND e.start_date = ('2026-12-30 23:15:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;
