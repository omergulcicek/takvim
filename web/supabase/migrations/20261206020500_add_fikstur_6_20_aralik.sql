-- 6-20 Aralık 2026 penceresi: Premier Lig, La Liga ve Şampiyonlar Ligi (La Liga kulüpleri) eksik maçları

WITH v(title, description, s, e, cats) AS (
  VALUES
  ('Osasuna - Elche', NULL, '2026-12-06 16:00:00'::timestamp, '2026-12-06 18:00:00'::timestamp, ARRAY['la-liga']),
  ('Everton - Fulham', NULL, '2026-12-06 17:00:00'::timestamp, '2026-12-06 19:00:00'::timestamp, ARRAY['premier-lig']),
  ('Newcastle United - Sunderland', NULL, '2026-12-06 17:00:00'::timestamp, '2026-12-06 19:00:00'::timestamp, ARRAY['premier-lig']),
  ('Getafe - Valencia', NULL, '2026-12-06 20:30:00'::timestamp, '2026-12-06 22:30:00'::timestamp, ARRAY['la-liga']),
  ('Atlético Madrid - Real Betis', NULL, '2026-12-06 23:00:00'::timestamp, '2026-12-07 01:00:00'::timestamp, ARRAY['la-liga']),
  ('Sevilla - Málaga', NULL, '2026-12-07 23:00:00'::timestamp, '2026-12-08 01:00:00'::timestamp, ARRAY['la-liga']),
  ('Villarreal - Sabah', 'Şampiyonlar Ligi lig aşaması — 6. hafta', '2026-12-08 20:45:00'::timestamp, '2026-12-08 22:45:00'::timestamp, ARRAY['la-liga','sampiyonlar-ligi']),
  ('Real Betis - Como', 'Şampiyonlar Ligi lig aşaması — 6. hafta', '2026-12-09 20:45:00'::timestamp, '2026-12-09 22:45:00'::timestamp, ARRAY['la-liga','sampiyonlar-ligi']),
  ('Rayo Vallecano - Athletic Club', NULL, '2026-12-09 22:00:00'::timestamp, '2026-12-09 23:55:00'::timestamp, ARRAY['la-liga']),
  ('PSV Eindhoven - Atlético Madrid', 'Şampiyonlar Ligi lig aşaması — 6. hafta', '2026-12-09 23:00:00'::timestamp, '2026-12-10 01:00:00'::timestamp, ARRAY['la-liga','sampiyonlar-ligi']),
  ('Elche - Sevilla', NULL, '2026-12-11 23:00:00'::timestamp, '2026-12-12 01:00:00'::timestamp, ARRAY['la-liga']),
  ('Levante - Alavés', NULL, '2026-12-12 16:00:00'::timestamp, '2026-12-12 18:00:00'::timestamp, ARRAY['la-liga']),
  ('Fulham - Brentford', NULL, '2026-12-12 18:00:00'::timestamp, '2026-12-12 20:00:00'::timestamp, ARRAY['premier-lig']),
  ('Ipswich - Newcastle United', NULL, '2026-12-12 18:00:00'::timestamp, '2026-12-12 20:00:00'::timestamp, ARRAY['premier-lig']),
  ('Villarreal - Rayo Vallecano', NULL, '2026-12-12 18:15:00'::timestamp, '2026-12-12 20:15:00'::timestamp, ARRAY['la-liga']),
  ('Real Betis - Racing Santander', NULL, '2026-12-12 23:00:00'::timestamp, '2026-12-13 01:00:00'::timestamp, ARRAY['la-liga']),
  ('Atlético Madrid - Valencia', NULL, '2026-12-13 16:00:00'::timestamp, '2026-12-13 18:00:00'::timestamp, ARRAY['la-liga']),
  ('Brighton - Everton', NULL, '2026-12-13 17:00:00'::timestamp, '2026-12-13 19:00:00'::timestamp, ARRAY['premier-lig']),
  ('Sunderland - Nottingham Forest', NULL, '2026-12-13 17:00:00'::timestamp, '2026-12-13 19:00:00'::timestamp, ARRAY['premier-lig']),
  ('Deportivo A Coruña - Athletic Club', NULL, '2026-12-13 18:15:00'::timestamp, '2026-12-13 20:15:00'::timestamp, ARRAY['la-liga']),
  ('Coventry City - Aston Villa', NULL, '2026-12-13 19:30:00'::timestamp, '2026-12-13 21:30:00'::timestamp, ARRAY['premier-lig']),
  ('Real Sociedad - Getafe', NULL, '2026-12-13 20:30:00'::timestamp, '2026-12-13 22:30:00'::timestamp, ARRAY['la-liga']),
  ('Espanyol - Celta Vigo', NULL, '2026-12-14 23:00:00'::timestamp, '2026-12-15 01:00:00'::timestamp, ARRAY['la-liga']),
  ('Brentford - Newcastle United', NULL, '2026-12-19 15:30:00'::timestamp, '2026-12-19 17:30:00'::timestamp, ARRAY['premier-lig']),
  ('Sevilla - Racing Santander', NULL, '2026-12-19 16:00:00'::timestamp, '2026-12-19 18:00:00'::timestamp, ARRAY['la-liga']),
  ('Bournemouth - Coventry City', NULL, '2026-12-19 18:00:00'::timestamp, '2026-12-19 20:00:00'::timestamp, ARRAY['premier-lig']),
  ('Leeds United - Fulham', NULL, '2026-12-19 18:00:00'::timestamp, '2026-12-19 20:00:00'::timestamp, ARRAY['premier-lig']),
  ('Valencia - Espanyol', NULL, '2026-12-19 18:15:00'::timestamp, '2026-12-19 20:15:00'::timestamp, ARRAY['la-liga']),
  ('Osasuna - Villarreal', NULL, '2026-12-19 20:30:00'::timestamp, '2026-12-19 22:30:00'::timestamp, ARRAY['la-liga']),
  ('Rayo Vallecano - Málaga', NULL, '2026-12-20 16:00:00'::timestamp, '2026-12-20 18:00:00'::timestamp, ARRAY['la-liga']),
  ('Brighton - Ipswich', NULL, '2026-12-20 17:00:00'::timestamp, '2026-12-20 19:00:00'::timestamp, ARRAY['premier-lig']),
  ('Nottingham Forest - Everton', NULL, '2026-12-20 17:00:00'::timestamp, '2026-12-20 19:00:00'::timestamp, ARRAY['premier-lig']),
  ('Sunderland - Crystal Palace', NULL, '2026-12-20 17:00:00'::timestamp, '2026-12-20 19:00:00'::timestamp, ARRAY['premier-lig']),
  ('Celta Vigo - Atlético Madrid', NULL, '2026-12-20 18:15:00'::timestamp, '2026-12-20 20:15:00'::timestamp, ARRAY['la-liga']),
  ('Arsenal - Manchester United', NULL, '2026-12-20 19:30:00'::timestamp, '2026-12-20 21:30:00'::timestamp, ARRAY['premier-lig']),
  ('Alavés - Elche', NULL, '2026-12-20 20:30:00'::timestamp, '2026-12-20 22:30:00'::timestamp, ARRAY['la-liga']),
  ('Getafe - Levante', NULL, '2026-12-20 20:30:00'::timestamp, '2026-12-20 22:30:00'::timestamp, ARRAY['la-liga']),
  ('Deportivo A Coruña - Real Madrid', NULL, '2026-12-20 23:00:00'::timestamp, '2026-12-21 01:00:00'::timestamp, ARRAY['la-liga'])
),
inserted AS (
  INSERT INTO takvim.events (title, description, start_date, end_date, is_all_day, status, recurrence)
  SELECT v.title, v.description,
    (v.s AT TIME ZONE 'Europe/Istanbul'),
    (v.e AT TIME ZONE 'Europe/Istanbul'),
    false, 'published', 'none'
  FROM v
  WHERE NOT EXISTS (
    SELECT 1 FROM takvim.events x
    WHERE x.title = v.title
      AND x.start_date = (v.s AT TIME ZONE 'Europe/Istanbul')
  )
  RETURNING id, title, start_date
)
INSERT INTO takvim.event_categories (event_id, category_id)
SELECT i.id, c.id
FROM inserted i
JOIN v ON v.title = i.title AND (v.s AT TIME ZONE 'Europe/Istanbul') = i.start_date
JOIN takvim.categories c ON c.slug = ANY (v.cats)
ON CONFLICT DO NOTHING;
