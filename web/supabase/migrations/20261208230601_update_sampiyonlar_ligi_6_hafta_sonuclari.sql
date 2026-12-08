-- Şampiyonlar Ligi lig aşaması 6. hafta (8 Aralık 2026) sonuçları ve olaylar
-- Kaynaklar: site.api.espn.com + skysports.com (skor ve kırmızı kartlar iki kaynakta doğrulandı)

-- Villarreal 4 - 2 Sabah
UPDATE takvim.events
SET
  title = 'Villarreal 4 - 2 Sabah',
  description = NULLIF(E'Ayoze Pérez 10'', 12''
Pape Gueye 71''
Carlos Romero 87'' (Kırmızı kart)
Georges Mikautadze 90+5''

Veljko Simic 27''
Steve Solvet 65''
Júnior Almeida 90+5'' (Kırmızı kart)', '')
WHERE title = 'Villarreal - Sabah'
   OR title = 'Villarreal 4 - 2 Sabah';

-- Aston Villa 1 - 1 Paris Saint-Germain
UPDATE takvim.events
SET
  title = 'Aston Villa 1 - 1 Paris Saint-Germain',
  description = NULLIF(E'Leon Goretzka 35''

Willian Pacho 88''', '')
WHERE title = 'Aston Villa - Paris Saint-Germain'
   OR title = 'Aston Villa 1 - 1 Paris Saint-Germain';

-- Barcelona 2 - 1 Manchester City
UPDATE takvim.events
SET
  title = 'Barcelona 2 - 1 Manchester City',
  description = NULLIF(E'Fermín López 34''
Raphinha 78''

Erling Haaland 73''', '')
WHERE title = 'Barcelona - Manchester City'
   OR title = 'Barcelona 2 - 1 Manchester City';

-- Bayern Münih 3 - 5 Slavia Prague
UPDATE takvim.events
SET
  title = 'Bayern Münih 3 - 5 Slavia Prague',
  description = NULLIF(E'Hiroki Ito 5''
Lennart Karl 49''
Michael Olise 76''

David Jurásek 19'', 45+1''
Oskar Kubiak 40'', 64''
Mubarak Suleiman 78''', '')
WHERE title = 'Bayern Münih - Slavia Prague'
   OR title = 'Bayern Münih 3 - 5 Slavia Prague';

-- AEK Athens 3 - 3 Galatasaray
UPDATE takvim.events
SET
  title = 'AEK Athens 3 - 3 Galatasaray',
  description = NULLIF(E'Luka Jović 25'' (Penaltı)
Zini 66'', 90+2''
Lazaros Rota 90+8'' (Kırmızı kart)

Lucas Torreira 41''
Barış Alper Yılmaz 49'', 69''
Barış Alper Yılmaz 90+8'' (Kırmızı kart)', '')
WHERE title = 'AEK Athens - Galatasaray'
   OR title = 'AEK Athens 3 - 3 Galatasaray';

-- Roma 0 - 0 Sporting CP (gol ve kırmızı kart yok)
UPDATE takvim.events
SET
  title = 'Roma 0 - 0 Sporting CP',
  description = NULLIF(E'', '')
WHERE title = 'Roma - Sporting CP'
   OR title = 'Roma 0 - 0 Sporting CP';

-- Napoli 2 - 1 Club Brugge
UPDATE takvim.events
SET
  title = 'Napoli 2 - 1 Club Brugge',
  description = NULLIF(E'Rasmus Højlund 10''
Kevin De Bruyne 81'' (Penaltı)

Nicolo Tresoldi 36''', '')
WHERE title = 'Napoli - Club Brugge'
   OR title = 'Napoli 2 - 1 Club Brugge';

-- Manchester United 1 - 1 RB Leipzig
UPDATE takvim.events
SET
  title = 'Manchester United 1 - 1 RB Leipzig',
  description = NULLIF(E'Mason Mount 33''

Ridle Baku 63''', '')
WHERE title = 'Manchester United - RB Leipzig'
   OR title = 'Manchester United 1 - 1 RB Leipzig';
