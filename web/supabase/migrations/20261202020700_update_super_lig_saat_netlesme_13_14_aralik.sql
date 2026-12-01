-- Süper Lig 12:00 placeholder saatlerinin netleşmesi (Adım 3)
-- Kaynaklar: ESPN + BBC (BBC saatleri İngiltere saatiyle, +3 saat = Europe/Istanbul)

-- Fenerbahçe - Trabzonspor: 13 Aralık 12:00 -> 19:00
UPDATE takvim.events
SET start_date = ('2026-12-13 19:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    end_date   = ('2026-12-13 19:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours'
WHERE title = 'Fenerbahçe - Trabzonspor'
  AND start_date = ('2026-12-13 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul');

-- Gaziantep FK - Beşiktaş: maç 14 Aralık 20:00'ye oynanıyor (placeholder 13 Aralık 12:00)
UPDATE takvim.events
SET start_date = ('2026-12-14 20:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    end_date   = ('2026-12-14 20:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours'
WHERE title = 'Gaziantep FK - Beşiktaş'
  AND start_date = ('2026-12-13 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul');
