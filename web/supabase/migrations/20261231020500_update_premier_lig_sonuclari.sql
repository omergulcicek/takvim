-- Premier Lig: 29-30 Aralık 2026 maç sonuçları (skor ve gol listesi)

-- Everton 0 - 0 Manchester City
UPDATE takvim.events
SET
  title = 'Everton 0 - 0 Manchester City',
  description = NULL
WHERE title = 'Everton - Manchester City'
   OR title = 'Everton 0 - 0 Manchester City';

-- Fulham 1 - 2 Arsenal
UPDATE takvim.events
SET
  title = 'Fulham 1 - 2 Arsenal',
  description = NULLIF(E'Calvin Bassey 12''

Piero Hincapié 20''
Christos Tzolis 41''', '')
WHERE title = 'Fulham - Arsenal'
   OR title = 'Fulham 1 - 2 Arsenal';

-- Manchester United 2 - 0 Sunderland
UPDATE takvim.events
SET
  title = 'Manchester United 2 - 0 Sunderland',
  description = NULLIF(E'Marcus Rashford 2''
Bruno Fernandes 67''', '')
WHERE title = 'Manchester United - Sunderland'
   OR title = 'Manchester United 2 - 0 Sunderland';

-- Newcastle United 2 - 2 Nottingham Forest (ev sahibi Newcastle United; kaynaklar ESPN, Flashscore, Sky Sports)
UPDATE takvim.events
SET
  title = 'Newcastle United 2 - 2 Nottingham Forest',
  description = NULLIF(E'Harvey Barnes 10'', 20''
Dan Burn 90+3'' (Kırmızı kart)

Liam Delap 49''
Morgan Gibbs-White 62''', '')
WHERE title = 'Nottingham Forest - Newcastle United'
   OR title = 'Newcastle United - Nottingham Forest'
   OR title = 'Newcastle United 2 - 2 Nottingham Forest';
