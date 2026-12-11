-- Premier Lig 26 Aralık (Boxing Day) maçları: pencere eklemesi, saatler ESPN ve Flashscore'da aynı

WITH fikstur(title, kickoff) AS (
  VALUES
    ('Aston Villa - Leeds United', '2026-12-26 15:30:00'::timestamp),
    ('Everton - Sunderland', '2026-12-26 18:00:00'::timestamp),
    ('Fulham - Brighton', '2026-12-26 18:00:00'::timestamp),
    ('Ipswich - Brentford', '2026-12-26 18:00:00'::timestamp),
    ('Tottenham - Bournemouth', '2026-12-26 18:00:00'::timestamp),
    ('Hull City - Liverpool', '2026-12-26 20:30:00'::timestamp),
    ('Newcastle United - Manchester City', '2026-12-26 23:00:00'::timestamp)
),
inserted AS (
  INSERT INTO takvim.events (
    title, description, start_date, end_date, is_all_day, status, recurrence
  )
  SELECT
    f.title,
    NULL,
    (f.kickoff AT TIME ZONE 'Europe/Istanbul'),
    (f.kickoff AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false,
    'published',
    'none'
  FROM fikstur f
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = f.title
      AND e.start_date = (f.kickoff AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id
FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug IN ('premier-lig')
ON CONFLICT DO NOTHING;
