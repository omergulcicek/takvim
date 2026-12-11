-- Elche 0 - 0 Sevilla (La Liga) maç sonucu; gol yok, açıklama NULL

UPDATE takvim.events
SET
  title = 'Elche 0 - 0 Sevilla',
  description = NULL
WHERE title = 'Elche - Sevilla'
   OR title = 'Elche 0 - 0 Sevilla';
