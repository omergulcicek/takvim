-- 16 Ocak 2027 fikstürü: Premier Lig, La Liga ve Süper Lig eksik maçları (saat kesin değil, 12:00 placeholder)

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Sunderland - Chelsea', NULL, ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'), ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours', false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Sunderland - Chelsea' AND e.start_date = ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Arsenal - Hull City', NULL, ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'), ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours', false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Arsenal - Hull City' AND e.start_date = ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Crystal Palace - Liverpool', NULL, ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'), ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours', false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Crystal Palace - Liverpool' AND e.start_date = ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Nottingham Forest - Manchester City', NULL, ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'), ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours', false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Nottingham Forest - Manchester City' AND e.start_date = ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Aston Villa - Manchester United', NULL, ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'), ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours', false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Aston Villa - Manchester United' AND e.start_date = ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Real Madrid - Málaga', NULL, ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'), ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours', false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Real Madrid - Málaga' AND e.start_date = ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug IN ('la-liga')
ON CONFLICT DO NOTHING;

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Amed SFK - Fenerbahçe', NULL, ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'), ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours', false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Amed SFK - Fenerbahçe' AND e.start_date = ('2027-01-16 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug IN ('fenerbahce')
ON CONFLICT DO NOTHING;
