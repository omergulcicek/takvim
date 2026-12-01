-- 29-30 Kasım 2026 haftasının skorsuz kalan 7 maçının sonuçları (Adım 1)
-- Doğrulama: skorlar ESPN + BBC'de aynı; Meunier kırmızı kartı ESPN + BBC'de aynı

-- Everton 1 - 1 Liverpool (Premier Lig)
UPDATE takvim.events
SET title = 'Everton 1 - 1 Liverpool',
    description = NULLIF(E'Jeremie Frimpong 25'' (Kendi Kalesine)

Dominik Szoboszlai 5''', '')
WHERE (title = 'Everton - Liverpool' OR title = 'Everton 1 - 1 Liverpool')
  AND start_date = ('2026-11-29 15:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul');

-- Sunderland 0 - 2 Tottenham (Premier Lig)
UPDATE takvim.events
SET title = 'Sunderland 0 - 2 Tottenham',
    description = NULLIF(E'Thomas Meunier 12'' (Kırmızı kart)

James Maddison 35'', 70''', '')
WHERE (title = 'Sunderland - Tottenham' OR title = 'Sunderland 0 - 2 Tottenham')
  AND start_date = ('2026-11-29 17:05:00'::timestamp AT TIME ZONE 'Europe/Istanbul');

-- Deportivo A Coruña 1 - 5 Barcelona (La Liga)
UPDATE takvim.events
SET title = 'Deportivo A Coruña 1 - 5 Barcelona',
    description = NULLIF(E'Pierre-Emerick Aubameyang 9''

Lamine Yamal 2''
Dani Olmo 20''
Raphinha 50'', 83'', 90+1''', '')
WHERE (title = 'Deportivo A Coruña - Barcelona' OR title = 'Deportivo A Coruña 1 - 5 Barcelona')
  AND start_date = ('2026-11-29 18:15:00'::timestamp AT TIME ZONE 'Europe/Istanbul');

-- Fenerbahçe 3 - 0 Erzurumspor FK (Süper Lig)
UPDATE takvim.events
SET title = 'Fenerbahçe 3 - 0 Erzurumspor FK',
    description = NULLIF(E'Oğuz Aydın 53''
Milan Škriniar 57''
Mason Greenwood 88''', '')
WHERE (title = 'Fenerbahçe - Erzurumspor FK' OR title = 'Fenerbahçe 3 - 0 Erzurumspor FK')
  AND start_date = ('2026-11-29 19:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul');

-- Arsenal 2 - 2 Manchester City (Premier Lig)
UPDATE takvim.events
SET title = 'Arsenal 2 - 2 Manchester City',
    description = NULLIF(E'Kai Havertz 40''
Jurriën Timber 83''

Erling Haaland 34''
Enzo Fernández 48''', '')
WHERE (title = 'Arsenal - Manchester City' OR title = 'Arsenal 2 - 2 Manchester City')
  AND start_date = ('2026-11-29 19:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul');

-- Göztepe 0 - 1 Trabzonspor (Süper Lig)
UPDATE takvim.events
SET title = 'Göztepe 0 - 1 Trabzonspor',
    description = NULLIF(E'Ernest Muçi 47''', '')
WHERE (title = 'Göztepe - Trabzonspor' OR title = 'Göztepe 0 - 1 Trabzonspor')
  AND start_date = ('2026-11-30 19:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul');

-- Beşiktaş 1 - 1 Galatasaray (Süper Lig)
UPDATE takvim.events
SET title = 'Beşiktaş 1 - 1 Galatasaray',
    description = NULLIF(E'Dusan Vlahović 31''

Barış Alper Yılmaz 17''', '')
WHERE (title = 'Beşiktaş - Galatasaray' OR title = 'Beşiktaş 1 - 1 Galatasaray')
  AND start_date = ('2026-11-30 21:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul');
