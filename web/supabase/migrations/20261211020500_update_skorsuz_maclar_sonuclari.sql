-- 9-10 Aralık 2026 oynanan 9 maçın sonucu ve golleri (ESPN + Livescore'da skor aynı)

-- Real Betis 0 - 0 Como (Şampiyonlar Ligi)
UPDATE takvim.events
SET
  title = 'Real Betis 0 - 0 Como',
  description = NULL
WHERE title = 'Real Betis - Como'
   OR title = 'Real Betis 0 - 0 Como';

-- Rayo Vallecano 0 - 5 Athletic Club (La Liga)
UPDATE takvim.events
SET
  title = 'Rayo Vallecano 0 - 5 Athletic Club',
  description = NULLIF(E'Beñat Gerenabarrena 37''\nOihan Sancet 45+2''\nIñigo Ruiz de Galarreta 64''\nAymeric Laporte 73''\nÁlex Berenguer 90+2''', '')
WHERE title = 'Rayo Vallecano - Athletic Club'
   OR title = 'Rayo Vallecano 0 - 5 Athletic Club';

-- Borussia Dortmund 2 - 1 Inter (Şampiyonlar Ligi)
UPDATE takvim.events
SET
  title = 'Borussia Dortmund 2 - 1 Inter',
  description = NULLIF(E'Serhou Guirassy 63'' (Penaltı)\nMaximilian Beier 90+5''\n\nFederico Dimarco 44''', '')
WHERE title = 'Borussia Dortmund - Inter'
   OR title = 'Borussia Dortmund 2 - 1 Inter';

-- LASK 2 - 2 Fenerbahçe
UPDATE takvim.events
SET
  title = 'LASK 2 - 2 Fenerbahçe',
  description = NULLIF(E'Samuel Adeniran 58''\nChristoph Lang 83''\n\nMatteo Guendouzi 26''\nMason Greenwood 76''', '')
WHERE title = 'LASK - Fenerbahçe'
   OR title = 'LASK 2 - 2 Fenerbahçe';

-- PSV Eindhoven 1 - 1 Atlético Madrid (Şampiyonlar Ligi)
UPDATE takvim.events
SET
  title = 'PSV Eindhoven 1 - 1 Atlético Madrid',
  description = NULLIF(E'Ricardo Pepi 85''\n\nAlejandro Grimaldo 20'' (Penaltı)', '')
WHERE title = 'PSV Eindhoven - Atlético Madrid'
   OR title = 'PSV Eindhoven 1 - 1 Atlético Madrid';

-- Liverpool 1 - 2 FC Porto (Şampiyonlar Ligi)
UPDATE takvim.events
SET
  title = 'Liverpool 1 - 2 FC Porto',
  description = NULLIF(E'Florian Wirtz 60''\n\nPepê 80''\nBorja Sainz 89''', '')
WHERE title = 'Liverpool - FC Porto'
   OR title = 'Liverpool 1 - 2 FC Porto';

-- Arsenal 2 - 4 Real Madrid (Şampiyonlar Ligi)
UPDATE takvim.events
SET
  title = 'Arsenal 2 - 4 Real Madrid',
  description = NULLIF(E'Martin Ødegaard 13''\nViktor Gyökeres 38''\n\nKylian Mbappé 2'', 19''\nYan Diomande 4''\nJude Bellingham 45+3''', '')
WHERE title = 'Arsenal - Real Madrid'
   OR title = 'Arsenal 2 - 4 Real Madrid';

-- Trabzonspor 2 - 0 Jablonec (Konferans Ligi)
UPDATE takvim.events
SET
  title = 'Trabzonspor 2 - 0 Jablonec',
  description = NULLIF(E'Paul Onuachu 34''\nFabinho 90+1'' (Penaltı)', '')
WHERE title = 'Trabzonspor - Jablonec'
   OR title = 'Trabzonspor 2 - 0 Jablonec';

-- Bayer Leverkusen 4 - 0 Beşiktaş (Avrupa Ligi)
UPDATE takvim.events
SET
  title = 'Bayer Leverkusen 4 - 0 Beşiktaş',
  description = NULLIF(E'Afonso Moreira 18''\nChristian Kofane 55''\nJarell Quansah 86'', 90+1''', '')
WHERE title = 'Bayer Leverkusen - Beşiktaş'
   OR title = 'Bayer Leverkusen 4 - 0 Beşiktaş';
