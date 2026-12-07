-- Sevilla 6 - 1 Málaga (La Liga) sonucu ve goller
UPDATE takvim.events
SET
  title = 'Sevilla 6 - 1 Málaga',
  description = NULLIF(E'Rubén Vargas 8'', 68''\nGabriel Suazo 30''\nYoussouf Fofana 50''\nPeque Fernández 81''\nIsaac Romero 85''\n\nKike Salas 13'' (Kendi Kalesine)', '')
WHERE title = 'Sevilla - Málaga'
   OR title = 'Sevilla 6 - 1 Málaga';
