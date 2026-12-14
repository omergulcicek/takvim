-- Premier Lig 29 Aralık 2026 maçları (fikstür penceresi): Hull City - Leeds United, Tottenham - Brighton, Everton - Manchester City.
-- Kaynaklar: ESPN + Livescore (başlama saatleri iki kaynakta aynı).

WITH m(title, kickoff) AS (
  VALUES
    ('Hull City - Leeds United', '2026-12-29 22:30:00'::timestamp),
    ('Tottenham - Brighton', '2026-12-29 22:30:00'::timestamp),
    ('Everton - Manchester City', '2026-12-29 23:15:00'::timestamp)
),
inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT
    m.title,
    NULL,
    (m.kickoff AT TIME ZONE 'Europe/Istanbul'),
    (m.kickoff AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false,
    'published',
    'none'
  FROM m
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = m.title
      AND e.start_date = (m.kickoff AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT inserted.id, c.id
FROM inserted
CROSS JOIN takvim.categories c
WHERE c.slug = 'premier-lig'
ON CONFLICT DO NOTHING;
