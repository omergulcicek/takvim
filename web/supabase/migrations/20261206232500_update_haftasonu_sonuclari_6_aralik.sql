-- 6 Aralik 2026 oynanan maclarin skorlari ve gol/kart bilgileri (Super Lig, La Liga, Premier Lig)

UPDATE takvim.events
SET title = 'Osasuna 2 - 0 Elche',
    description = NULLIF(E'Aimar Oroz 3''\nAnte Budimir 50'' (Penaltı)', '')
WHERE title = 'Osasuna - Elche' OR title = 'Osasuna 2 - 0 Elche';

UPDATE takvim.events
SET title = 'Beşiktaş 6 - 2 Samsunspor',
    description = NULLIF(E'Dusan Vlahovic 19''\nFabio Miretti 70'', 83'', 88''\nOh Hyeon-Gyu 73'', 90+1''\n\nJosafat Mendes 45'' (Kırmızı kart)\nMohamed Bayo 53'', 76''', '')
WHERE title = 'Beşiktaş - Samsunspor' OR title = 'Beşiktaş 6 - 2 Samsunspor';

UPDATE takvim.events
SET title = 'Newcastle United 0 - 1 Sunderland',
    description = NULLIF(E'Amar Dedić 45+7'' (Kırmızı kart)\n\nTrai Hume 45+5'' (Penaltı)', '')
WHERE title = 'Newcastle United - Sunderland' OR title = 'Newcastle United 0 - 1 Sunderland';

UPDATE takvim.events
SET title = 'Everton 2 - 2 Fulham',
    description = NULLIF(E'Thierno Barry 19''\nKiernan Dewsbury-Hall 68''\n\nHugo Larsson 22''\nKenny Tete 82''', '')
WHERE title = 'Everton - Fulham' OR title = 'Everton 2 - 2 Fulham';

UPDATE takvim.events
SET title = 'Athletic Club 1 - 1 Real Madrid',
    description = NULLIF(E'Aymeric Laporte 51''\n\nAurélien Tchouaméni 33'' (Kırmızı kart)\nDean Huijsen 56''', '')
WHERE title = 'Athletic Club - Real Madrid' OR title = 'Athletic Club 1 - 1 Real Madrid';

UPDATE takvim.events
SET title = 'Trabzonspor 3 - 0 Çorum FK',
    description = NULLIF(E'Mohamed Salah 10''\nAli Habeşoğlu 24''\nPaul Onuachu 90+1''', '')
WHERE title = 'Trabzonspor - Çorum FK' OR title = 'Trabzonspor 3 - 0 Çorum FK';

UPDATE takvim.events
SET title = 'Tottenham 1 - 1 Arsenal',
    description = NULLIF(E'Mohammed Kudus 37''\n\nGabriel Magalhães 74''', '')
WHERE title = 'Tottenham - Arsenal' OR title = 'Tottenham 1 - 1 Arsenal';

UPDATE takvim.events
SET title = 'Getafe 0 - 3 Valencia',
    description = NULLIF(E'Sebastián Boselli 90+2'' (Kırmızı kart)\n\nPepelu 65'' (Penaltı)\nArnaut Danjuma 68'', 78''', '')
WHERE title = 'Getafe - Valencia' OR title = 'Getafe 0 - 3 Valencia';

UPDATE takvim.events
SET title = 'Atlético Madrid 5 - 6 Real Betis',
    description = NULLIF(E'Marc Pubill 6''\nGiuliano Simeone 31''\nÁlex Baena 64''\nJonathan David 67''\nAlejandro Grimaldo 81'' (Penaltı)\n\nIsco 39''\nAbde Ezzalzouli 46'', 90+9''\nCucho Hernández 51''\nNelson Deossa 55''\nTroy Parrott 86''', '')
WHERE title = 'Atlético Madrid - Real Betis' OR title = 'Atlético Madrid 5 - 6 Real Betis';
