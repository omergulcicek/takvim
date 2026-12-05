-- Beşiktaş - Rizespor kick-off 12:00 placeholder'dan 19:00'a güncellendi (ESPN + BBC)

UPDATE takvim.events
SET start_date = ('2026-12-20 19:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
    end_date   = ('2026-12-20 21:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul')
WHERE title = 'Beşiktaş - Ç. Rizespor'
  AND start_date = ('2026-12-20 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul');
