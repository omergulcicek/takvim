-- 21 Aralık 2026 maç sonuçları: Trabzonspor 0 - 1 Kocaelispor (Süper Lig), Chelsea 0 - 2 Aston Villa (Premier Lig)

UPDATE takvim.events
SET
  title = 'Trabzonspor 0 - 1 Kocaelispor',
  description = NULLIF(E'Tobias Gulliksen 90+5''', '')
WHERE title = 'Trabzonspor - Kocaelispor'
   OR title = 'Trabzonspor 0 - 1 Kocaelispor';

UPDATE takvim.events
SET
  title = 'Chelsea 0 - 2 Aston Villa',
  description = NULLIF(E'Alysson 9'', 37''
João Gomes 55'' (Kırmızı kart)', '')
WHERE title = 'Chelsea - Aston Villa'
   OR title = 'Chelsea 0 - 2 Aston Villa';
