-- Premier Lig 26 Aralık maç sonuçları (Tottenham, Hull City, Newcastle United)

UPDATE takvim.events
SET
  title = 'Tottenham 1 - 0 Bournemouth',
  description = NULLIF(E'James Maddison 12''', '')
WHERE title = 'Tottenham - Bournemouth'
   OR title = 'Tottenham 1 - 0 Bournemouth';

UPDATE takvim.events
SET
  title = 'Hull City 1 - 1 Liverpool',
  description = NULLIF(E'John Egan 60''

Alexis Mac Allister 45+1''', '')
WHERE title = 'Hull City - Liverpool'
   OR title = 'Hull City 1 - 1 Liverpool';

UPDATE takvim.events
SET
  title = 'Newcastle United 1 - 2 Manchester City',
  description = NULLIF(E'Jacob Murphy 41''

Erling Haaland 17''
Jérémy Doku 44''', '')
WHERE title = 'Newcastle United - Manchester City'
   OR title = 'Newcastle United 1 - 2 Manchester City';
