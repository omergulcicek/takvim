-- Premier Lig 5 Ocak 2027: Arsenal - Brentford ve Sunderland - Liverpool (fikstür penceresinde eksikti)

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Arsenal - Brentford', NULL,
    ('2027-01-05 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2027-01-05 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Arsenal - Brentford'
      AND e.start_date = ('2027-01-05 22:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul'))
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;

WITH inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT 'Sunderland - Liverpool', NULL,
    ('2027-01-05 23:15:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2027-01-05 23:15:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false, 'published', 'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Sunderland - Liverpool'
      AND e.start_date = ('2027-01-05 23:15:00'::timestamp AT TIME ZONE 'Europe/Istanbul'))
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id FROM inserted CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;
