-- 2 Ocak 2027 Premier Lig ve La Liga maçları eklendi (pencere sonu)

WITH m(title, kickoff, slug) AS (
  VALUES
    ('Brighton - Manchester United', '2027-01-02 15:30:00', 'premier-lig'),
    ('Rayo Vallecano - Atlético Madrid', '2027-01-02 16:00:00', 'la-liga'),
    ('Liverpool - Coventry City', '2027-01-02 18:00:00', 'premier-lig'),
    ('Brentford - Crystal Palace', '2027-01-02 18:00:00', 'premier-lig'),
    ('Nottingham Forest - Fulham', '2027-01-02 18:00:00', 'premier-lig'),
    ('Sunderland - Hull City', '2027-01-02 18:00:00', 'premier-lig'),
    ('Arsenal - Ipswich', '2027-01-02 18:00:00', 'premier-lig'),
    ('Levante - Valencia', '2027-01-02 18:15:00', 'la-liga'),
    ('Bournemouth - Aston Villa', '2027-01-02 20:30:00', 'premier-lig'),
    ('Real Sociedad - Osasuna', '2027-01-02 20:30:00', 'la-liga'),
    ('Espanyol - Barcelona', '2027-01-02 23:00:00', 'la-liga')
),
inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT m.title, NULL,
    (m.kickoff::timestamp AT TIME ZONE 'Europe/Istanbul'),
    (m.kickoff::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours',
    false, 'published', 'none'
  FROM m
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events e
    WHERE e.title = m.title AND e.start_date = (m.kickoff::timestamp AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id, title
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT i.id, c.id
FROM inserted i
JOIN m ON m.title = i.title
JOIN takvim.categories c ON c.slug = m.slug
ON CONFLICT DO NOTHING;
