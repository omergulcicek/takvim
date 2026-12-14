-- 14 Aralık 2026 maç sonuçları: Gaziantep FK - Beşiktaş, Hull City - Tottenham, Espanyol - Celta Vigo.
-- Kaynaklar: ESPN + Livescore + BBC (skor ve bitiş üç kaynakta aynı; Febas kırmızı kartı ESPN, Livescore ve BBC'de aynı).

UPDATE takvim.events
SET
  title = 'Gaziantep FK 1 - 3 Beşiktaş',
  description = NULLIF(E'Sontje Hansen 87''\n\nOh Hyeon-Gyu 73'', 78''\nDušan Vlahović 90+3''', '')
WHERE title = 'Gaziantep FK - Beşiktaş'
   OR title = 'Gaziantep FK 1 - 3 Beşiktaş';

UPDATE takvim.events
SET
  title = 'Hull City 2 - 0 Tottenham',
  description = NULLIF(E'Antonín Kinský 10'' (Kendi Kalesine)\nOliver McBurnie 21'' (Penaltı)', '')
WHERE title = 'Hull City - Tottenham'
   OR title = 'Hull City 2 - 0 Tottenham';

UPDATE takvim.events
SET
  title = 'Espanyol 1 - 1 Celta Vigo',
  description = NULLIF(E'Javi Hernández 16''\n\nIlaix Moriba 84''\nAleix Febas 90+4'' (Kırmızı kart)', '')
WHERE title = 'Espanyol - Celta Vigo'
   OR title = 'Espanyol 1 - 1 Celta Vigo';
