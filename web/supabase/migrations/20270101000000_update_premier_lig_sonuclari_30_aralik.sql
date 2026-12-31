-- Premier Lig 30 Aralık 2026 sonuçları: Aston Villa 2 - 5 Liverpool, Ipswich 0 - 4 Chelsea

UPDATE takvim.events
SET
  title = 'Aston Villa 2 - 5 Liverpool',
  description = NULLIF(E'Pau Torres 21''
John McGinn 26'' (Penaltı)
Tyrone Mings 40'' (Kırmızı kart)

Trey Nyoni 45+8''
Alexis Mac Allister 62''
Federico Chiesa 71''
Lewis Koumas 87''
Florian Wirtz 89''', '')
WHERE title = 'Aston Villa - Liverpool'
   OR title = 'Aston Villa 2 - 5 Liverpool';

UPDATE takvim.events
SET
  title = 'Ipswich 0 - 4 Chelsea',
  description = NULLIF(E'Moisés Caicedo 37'', 50''
Morgan Rogers 78''
João Pedro 83''', '')
WHERE title = 'Ipswich - Chelsea'
   OR title = 'Ipswich 0 - 4 Chelsea';
