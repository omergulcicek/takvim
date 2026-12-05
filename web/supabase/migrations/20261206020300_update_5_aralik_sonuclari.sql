-- 5 Aralık 2026 maç sonuçları (Premier Lig, La Liga, Süper Lig)

UPDATE takvim.events
SET title = 'Chelsea 3 - 0 Liverpool',
    description = NULLIF(E'Moisés Caicedo 17''\nEmmanuel Emegha 82''\nEstêvão 87''\n\nBradley Barcola 60'' (Kırmızı kart)', '')
WHERE (title = 'Chelsea - Liverpool' OR title = 'Chelsea 3 - 0 Liverpool')
  AND start_date = ('2026-12-05 15:30:00'::timestamp AT TIME ZONE 'Europe/Istanbul');

UPDATE takvim.events
SET title = 'Manchester United 3 - 1 Coventry City',
    description = NULLIF(E'Matheus Cunha 8'', 10''\nBruno Fernandes 30''\n\nJack Rudoni 53'' (Penaltı)', '')
WHERE (title = 'Manchester United - Coventry City' OR title = 'Manchester United 3 - 1 Coventry City')
  AND start_date = ('2026-12-05 18:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul');

UPDATE takvim.events
SET title = 'Başakşehir 2 - 2 Fenerbahçe',
    description = NULLIF(E'Milan Škriniar 30'' (Kendi Kalesine)\nDavie Selke 61''\n\nMason Greenwood 56''\nNene Dorgeles 87''', '')
WHERE (title = 'Başakşehir - Fenerbahçe' OR title = 'Başakşehir 2 - 2 Fenerbahçe')
  AND start_date = ('2026-12-05 19:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul');

UPDATE takvim.events
SET title = 'Brentford 1 - 1 Manchester City',
    description = NULLIF(E'Igor Thiago 88''\n\nErling Haaland 45'' (Penaltı)', '')
WHERE (title = 'Brentford - Manchester City' OR title = 'Brentford 1 - 1 Manchester City')
  AND start_date = ('2026-12-05 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul');

UPDATE takvim.events
SET title = 'Barcelona 4 - 1 Celta Vigo',
    description = NULLIF(E'Gavi 42''\nAnthony Gordon 57''\nRaphinha 68'', 81''\n\nWilliot Swedberg 89''', '')
WHERE (title = 'Barcelona - Celta Vigo' OR title = 'Barcelona 4 - 1 Celta Vigo')
  AND start_date = ('2026-12-05 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul');
