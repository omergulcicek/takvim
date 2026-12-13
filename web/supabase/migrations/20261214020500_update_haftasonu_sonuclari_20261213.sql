-- 13 Aralık 2026 maç sonuçları (Premier Lig, La Liga, Serie A, Süper Lig)
-- Skorlar ESPN ve FotMob'da aynı; goller/kartlar iki kaynakta doğrulandı.

UPDATE takvim.events
SET
  title = 'Atlético Madrid 2 - 2 Valencia',
  description = NULLIF(E'José Copete 18'' (Kendi Kalesine)
Alejandro Grimaldo 34''

Umar Sadiq 29''
Arnaut Danjuma 44''
Hugo Duro 87'' (Kırmızı kart)', '')
WHERE title = 'Atlético Madrid - Valencia'
   OR title = 'Atlético Madrid 2 - 2 Valencia';

UPDATE takvim.events
SET
  title = 'Arsenal 4 - 1 Bournemouth',
  description = NULLIF(E'Kai Havertz 9'' (Penaltı)
Martin Ødegaard 52'' (Penaltı), 75''
Bruno Guimarães 56''

James Hill 32''', '')
WHERE title = 'Arsenal - Bournemouth'
   OR title = 'Arsenal 4 - 1 Bournemouth';

UPDATE takvim.events
SET
  title = 'Sunderland 2 - 2 Nottingham Forest',
  description = NULLIF(E'Wilson Isidor 4''
Luke O''Nien 61''

Dan Ndoye 45+2''
Liam Delap 52''', '')
WHERE title = 'Sunderland - Nottingham Forest'
   OR title = 'Sunderland 2 - 2 Nottingham Forest';

UPDATE takvim.events
SET
  title = 'Brighton 2 - 1 Everton',
  description = NULLIF(E'Pascal Groß 21''
Charalampos Kostoulas 61''

Tyler Dibling 72''', '')
WHERE title = 'Brighton - Everton'
   OR title = 'Brighton 2 - 1 Everton';

UPDATE takvim.events
SET
  title = 'Deportivo A Coruña 1 - 1 Athletic Club',
  description = NULLIF(E'Bil Nsongo 19''

Diego Villares 85'' (Kendi Kalesine)', '')
WHERE title = 'Deportivo A Coruña - Athletic Club'
   OR title = 'Deportivo A Coruña 1 - 1 Athletic Club';

UPDATE takvim.events
SET
  title = 'Fenerbahçe 3 - 1 Trabzonspor',
  description = NULLIF(E'Milan Škriniar 44''
Vedat Muriqi 46''
Mason Greenwood 51''

Mohamed Salah 10''', '')
WHERE title = 'Fenerbahçe - Trabzonspor'
   OR title = 'Fenerbahçe 3 - 1 Trabzonspor';

UPDATE takvim.events
SET
  title = 'Coventry City 0 - 6 Aston Villa',
  description = NULLIF(E'Nicolas Jackson 13'', 49'', 89''
Johan Manzambi 18''
Alysson 78'', 80''', '')
WHERE title = 'Coventry City - Aston Villa'
   OR title = 'Coventry City 0 - 6 Aston Villa';

UPDATE takvim.events
SET
  title = 'Real Sociedad 2 - 0 Getafe',
  description = NULLIF(E'Carlos Soler 36''
Mikel Oyarzabal 63'' (Penaltı)

Davinchi 88'' (Kırmızı kart)', '')
WHERE title = 'Real Sociedad - Getafe'
   OR title = 'Real Sociedad 2 - 0 Getafe';

UPDATE takvim.events
SET
  title = 'Crystal Palace 2 - 1 Manchester United',
  description = NULLIF(E'Jean-Philippe Mateta 35'', 59''

Bryan Mbeumo 81''', '')
WHERE title = 'Crystal Palace - Manchester United'
   OR title = 'Crystal Palace 2 - 1 Manchester United';

UPDATE takvim.events
SET
  title = 'Napoli 1 - 1 Milan',
  description = NULLIF(E'Scott McTominay 52''

Christian Pulisic 46''', '')
WHERE title = 'Napoli - Milan'
   OR title = 'Napoli 1 - 1 Milan';

UPDATE takvim.events
SET
  title = 'Real Madrid 5 - 0 Osasuna',
  description = NULLIF(E'Kylian Mbappé 23'' (Penaltı)
Bernardo Silva 51''
Arda Güler 69''
Vinícius Júnior 77''
Carlos Espí 87''', '')
WHERE title = 'Real Madrid - Osasuna'
   OR title = 'Real Madrid 5 - 0 Osasuna';
