-- Kapsam dışı 3 Şampiyonlar Ligi maçını sil (listedeki hiçbir takım oynamıyor; 6 Aralık koşusunda eklenmişti)
DELETE FROM takvim.events
WHERE title IN ('Villarreal 4 - 2 Sabah', 'Real Betis 0 - 0 Como', 'PSV Eindhoven 1 - 1 Atlético Madrid')
  AND start_date >= '2026-12-08';
