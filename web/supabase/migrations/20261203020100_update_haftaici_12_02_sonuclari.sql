-- 2 Aralık 2026 La Liga ve Premier Lig maç sonuçları (skor ve goller)

UPDATE takvim.events
SET
  title = 'Real Sociedad 0 - 4 Real Madrid',
  description = NULLIF(E'Eduardo Camavinga 51''\nAntonio Rüdiger 65''\nArda Güler 71''\nVinícius Júnior 76''', '')
WHERE title = 'Real Sociedad - Real Madrid' OR title = 'Real Sociedad 0 - 4 Real Madrid';

UPDATE takvim.events
SET
  title = 'Barcelona 2 - 1 Atlético Madrid',
  description = NULLIF(E'Raphinha 27'' (Penaltı)\nLamine Yamal 50''\n\nJonathan David 88''', '')
WHERE title = 'Barcelona - Atlético Madrid' OR title = 'Barcelona 2 - 1 Atlético Madrid';

UPDATE takvim.events
SET
  title = 'Chelsea 2 - 1 Crystal Palace',
  description = NULLIF(E'Levi Colwill 90+4''\nEstêvão 90+6''\n\nJean-Philippe Mateta 49''', '')
WHERE title = 'Chelsea - Crystal Palace' OR title = 'Chelsea 2 - 1 Crystal Palace';

UPDATE takvim.events
SET
  title = 'Liverpool 2 - 1 Sunderland',
  description = NULLIF(E'Florian Wirtz 9''\nBradley Barcola 90+5''\n\nWilson Isidor 33''', '')
WHERE title = 'Liverpool - Sunderland' OR title = 'Liverpool 2 - 1 Sunderland';

UPDATE takvim.events
SET
  title = 'Manchester City 2 - 0 Leeds United',
  description = NULLIF(E'Enzo Fernández 28''\nErling Haaland 40''', '')
WHERE title = 'Manchester City - Leeds United' OR title = 'Manchester City 2 - 0 Leeds United';

UPDATE takvim.events
SET
  title = 'Brentford 1 - 1 Arsenal',
  description = NULLIF(E'Dango Ouattara 88''\n\nEberechi Eze 29''', '')
WHERE title = 'Brentford - Arsenal' OR title = 'Brentford 1 - 1 Arsenal';

UPDATE takvim.events
SET
  title = 'Newcastle United 2 - 1 Manchester United',
  description = NULLIF(E'Harvey Barnes 30'', 85''\n\nLuke Shaw 88''', '')
WHERE title = 'Newcastle United - Manchester United' OR title = 'Newcastle United 2 - 1 Manchester United';
