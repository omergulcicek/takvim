-- Tottenham 1 - 1 Fulham (Premier Lig) sonucu ve goller

UPDATE takvim.events
SET
  title = 'Tottenham 1 - 1 Fulham',
  description = NULLIF(E'Lucas Bergvall 60''

Rodrigo Muniz 21''', '')
WHERE title = 'Tottenham - Fulham'
   OR title = 'Tottenham 1 - 1 Fulham';
