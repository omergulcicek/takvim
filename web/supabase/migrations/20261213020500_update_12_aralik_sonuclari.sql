-- 12 Aralık 2026 maç sonuçları ve goller (Premier Lig, La Liga, Süper Lig)
-- Skorlar ESPN + BBC'de aynı; kırmızı kartlar (Sivera, Pedro Díaz) iki kaynakta doğrulandı.

-- Fulham 0 - 2 Brentford
UPDATE takvim.events
SET
  title = 'Fulham 0 - 2 Brentford',
  description = NULLIF(E'Jaidon Anthony 5''
Keane Lewis-Potter 12''', '')
WHERE title = 'Fulham - Brentford'
   OR title = 'Fulham 0 - 2 Brentford';

-- Ipswich 0 - 3 Newcastle United
UPDATE takvim.events
SET
  title = 'Ipswich 0 - 3 Newcastle United',
  description = NULLIF(E'Matias Fernandez-Pardo 1'', 7''
Dara O''Shea 9'' (Kendi Kalesine)', '')
WHERE title = 'Ipswich - Newcastle United'
   OR title = 'Ipswich 0 - 3 Newcastle United';

-- Liverpool 0 - 0 Leeds United
UPDATE takvim.events
SET
  title = 'Liverpool 0 - 0 Leeds United',
  description = NULL
WHERE title = 'Liverpool - Leeds United'
   OR title = 'Liverpool 0 - 0 Leeds United';

-- Manchester City 3 - 3 Chelsea
UPDATE takvim.events
SET
  title = 'Manchester City 3 - 3 Chelsea',
  description = NULLIF(E'Erling Haaland 52''
Iliman Ndiaye 62''
Levi Colwill 84'' (Kendi Kalesine)

Levi Colwill 20''
Morgan Rogers 74''
Cole Palmer 78''', '')
WHERE title = 'Manchester City - Chelsea'
   OR title = 'Manchester City 3 - 3 Chelsea';

-- Levante 3 - 3 Alavés
UPDATE takvim.events
SET
  title = 'Levante 3 - 3 Alavés',
  description = NULLIF(E'Petar Ratkov 5'', 18'', 51''

Toni Martínez 56'', 64'' (Penaltı), 90+12'' (Penaltı)
Antonio Sivera 90+3'' (Kırmızı kart)', '')
WHERE title = 'Levante - Alavés'
   OR title = 'Levante 3 - 3 Alavés';

-- Villarreal 2 - 0 Rayo Vallecano
UPDATE takvim.events
SET
  title = 'Villarreal 2 - 0 Rayo Vallecano',
  description = NULLIF(E'Nicolas Pépé 18''
Pape Gueye 90+1''

Pedro Díaz 81'' (Kırmızı kart)', '')
WHERE title = 'Villarreal - Rayo Vallecano'
   OR title = 'Villarreal 2 - 0 Rayo Vallecano';

-- Málaga 0 - 6 Barcelona
UPDATE takvim.events
SET
  title = 'Málaga 0 - 6 Barcelona',
  description = NULLIF(E'Fermín López 15'', 33''
Raphinha 45+4'' (Penaltı)
Gabriel Jesus 76'', 80''
Karim Adeyemi 85''', '')
WHERE title = 'Málaga - Barcelona'
   OR title = 'Málaga 0 - 6 Barcelona';

-- Real Betis 1 - 1 Racing Santander
UPDATE takvim.events
SET
  title = 'Real Betis 1 - 1 Racing Santander',
  description = NULLIF(E'Isco 66''

Yassir Zabiri 30''', '')
WHERE title = 'Real Betis - Racing Santander'
   OR title = 'Real Betis 1 - 1 Racing Santander';

-- Eyüpspor 0 - 4 Galatasaray
UPDATE takvim.events
SET
  title = 'Eyüpspor 0 - 4 Galatasaray',
  description = NULLIF(E'Alexey Batrakov 17''
Eren Elmalı 32''
Gabriel Sara 34''
Renato Nhaga 83''', '')
WHERE title = 'Eyüpspor - Galatasaray'
   OR title = 'Eyüpspor 0 - 4 Galatasaray';
