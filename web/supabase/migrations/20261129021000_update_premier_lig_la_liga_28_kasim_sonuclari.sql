-- 28 Kasım maç sonuçları: Manchester United - Brentford (Premier Lig), Real Madrid - Alavés (La Liga)
-- Real Madrid - Alavés: Bellingham 88' kırmızı kartı tek kaynakta (ESPN) olduğundan yazılmadı.

UPDATE takvim.events
SET
  title = 'Manchester United 0 - 4 Brentford',
  description = NULLIF(E'Callum Wilson 19'', 32''
Kristoffer Ajer 82''
Kevin Schade 90+1''', '')
WHERE title = 'Manchester United - Brentford'
   OR title = 'Manchester United 0 - 4 Brentford';

UPDATE takvim.events
SET
  title = 'Real Madrid 1 - 2 Alavés',
  description = NULLIF(E'Kylian Mbappé 69''

Toni Martínez 22''
Ángel Pérez 61''', '')
WHERE title = 'Real Madrid - Alavés'
   OR title = 'Real Madrid 1 - 2 Alavés';
