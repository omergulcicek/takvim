-- 19 Aralık 2026 maçlarının sonuçları ve goller (Premier Lig, La Liga, Süper Lig, Serie A)
-- Skorlar ESPN ve Flashscore'da aynı; gol dakikaları ESPN. Kırmızı kartlar doğrulanamadığı için yazılmadı.

-- Brentford 1 - 4 Newcastle United
UPDATE takvim.events
SET
  title = 'Brentford 1 - 4 Newcastle United',
  description = NULLIF(E'Dango Ouattara 4''

Harvey Barnes 34'', 51''
Joelinton 47''
Matias Fernandez-Pardo 57''', '')
WHERE title = 'Brentford - Newcastle United'
   OR title = 'Brentford 1 - 4 Newcastle United';

-- Sevilla 4 - 0 Racing Santander
UPDATE takvim.events
SET
  title = 'Sevilla 4 - 0 Racing Santander',
  description = NULLIF(E'Robbie Ure 14''
Rubén Vargas 34''
Giorgi Kochorashvili 83''
Marc Scuri 90''', '')
WHERE title = 'Sevilla - Racing Santander'
   OR title = 'Sevilla 4 - 0 Racing Santander';

-- Manchester City 2 - 1 Hull City
UPDATE takvim.events
SET
  title = 'Manchester City 2 - 1 Hull City',
  description = NULLIF(E'Erling Haaland 42'', 76''

Ilyas Ansah 86''', '')
WHERE title = 'Manchester City - Hull City'
   OR title = 'Manchester City 2 - 1 Hull City';

-- Bournemouth 1 - 1 Coventry City
UPDATE takvim.events
SET
  title = 'Bournemouth 1 - 1 Coventry City',
  description = NULLIF(E'António Silva 45+1''

Tatsuhiro Sakamoto 89''', '')
WHERE title = 'Bournemouth - Coventry City'
   OR title = 'Bournemouth 1 - 1 Coventry City';

-- Leeds United 3 - 0 Fulham
UPDATE takvim.events
SET
  title = 'Leeds United 3 - 0 Fulham',
  description = NULLIF(E'Dominic Calvert-Lewin 78'', 90+2''
Daniel James 86''', '')
WHERE title = 'Leeds United - Fulham'
   OR title = 'Leeds United 3 - 0 Fulham';

-- Valencia 0 - 2 Espanyol
UPDATE takvim.events
SET
  title = 'Valencia 0 - 2 Espanyol',
  description = NULLIF(E'Roberto Fernández 9''
Copete 45+1'' (Kendi Kalesine)', '')
WHERE title = 'Valencia - Espanyol'
   OR title = 'Valencia 0 - 2 Espanyol';

-- Galatasaray 1 - 1 Alanyaspor
UPDATE takvim.events
SET
  title = 'Galatasaray 1 - 1 Alanyaspor',
  description = NULLIF(E'Lucas Torreira 10''

Iván Cédric 89''', '')
WHERE title = 'Galatasaray - Alanyaspor'
   OR title = 'Galatasaray 1 - 1 Alanyaspor';

-- Liverpool 2 - 1 Tottenham
UPDATE takvim.events
SET
  title = 'Liverpool 2 - 1 Tottenham',
  description = NULLIF(E'Cody Gakpo 37'', 83''

James Maddison 55''', '')
WHERE title = 'Liverpool - Tottenham'
   OR title = 'Liverpool 2 - 1 Tottenham';

-- Osasuna 1 - 3 Villarreal
UPDATE takvim.events
SET
  title = 'Osasuna 1 - 3 Villarreal',
  description = NULLIF(E'Aimar Oroz 5''

Carlos Romero 8''
Georges Mikautadze 31'', 35''', '')
WHERE title = 'Osasuna - Villarreal'
   OR title = 'Osasuna 1 - 3 Villarreal';

-- Roma 0 - 3 Juventus
UPDATE takvim.events
SET
  title = 'Roma 0 - 3 Juventus',
  description = NULLIF(E'Randal Kolo Muani 18''
Nick Woltemade 42'' (Penaltı)
Francisco Conceição 79''', '')
WHERE title = 'Roma - Juventus'
   OR title = 'Roma 0 - 3 Juventus';

-- Barcelona 3 - 0 Real Sociedad
UPDATE takvim.events
SET
  title = 'Barcelona 3 - 0 Real Sociedad',
  description = NULLIF(E'Raphinha 1'', 5''
João Cancelo 51''', '')
WHERE title = 'Barcelona - Real Sociedad'
   OR title = 'Barcelona 3 - 0 Real Sociedad';
