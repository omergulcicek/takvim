-- 20 Aralık 2026 maç sonuçları (Süper Lig, Premier Lig, La Liga)

UPDATE takvim.events
SET
  title = 'Beşiktaş 3 - 0 Ç. Rizespor',
  description = NULLIF(E'Václav Cerný 44''\nJunior Olaitan 50''\nDusan Vlahovic 74''', '')
WHERE title = 'Beşiktaş - Ç. Rizespor'
   OR title = 'Beşiktaş 3 - 0 Ç. Rizespor';

UPDATE takvim.events
SET
  title = 'Arsenal 3 - 2 Manchester United',
  description = NULLIF(E'Christos Tzolis 7''\nPiero Hincapié 32''\nKai Havertz 49''\n\nBruno Fernandes 45+4'' (Penaltı), 52''', '')
WHERE title = 'Arsenal - Manchester United'
   OR title = 'Arsenal 3 - 2 Manchester United';

UPDATE takvim.events
SET
  title = 'Deportivo A Coruña 0 - 3 Real Madrid',
  description = NULLIF(E'Kylian Mbappé 20'' (Penaltı), 65''\nJude Bellingham 78''', '')
WHERE title = 'Deportivo A Coruña - Real Madrid'
   OR title = 'Deportivo A Coruña 0 - 3 Real Madrid';
