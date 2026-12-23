-- Premier Lig: Manchester United - Newcastle United (7 Ocak 2027). Saat henüz iki kaynakta doğrulanmadı, 12:00 placeholder.

WITH inserted AS (
  INSERT INTO takvim.events (
    title, description, start_date, end_date, is_all_day, status, recurrence
  )
  SELECT
    'Manchester United - Newcastle United',
    NULL,
    ('2027-01-07 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    ('2027-01-07 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false,
    'published',
    'none'
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = 'Manchester United - Newcastle United'
      AND e.start_date = ('2027-01-07 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id
FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;
