-- Trabzonspor - Kocaelispor: 20 Aralik 12:00 placeholder yerine kesin tarih/saat 21 Aralik 20:00 (ESPN + BBC)

UPDATE takvim.events
SET start_date = ('2026-12-21 20:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    end_date   = ('2026-12-21 20:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours'
WHERE title = 'Trabzonspor - Kocaelispor'
  AND start_date = ('2026-12-20 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul');
