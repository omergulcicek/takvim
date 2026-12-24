-- Manchester United - Newcastle United (Premier Lig) kesin başlama saati: 23:00 (Europe/Istanbul)
-- Kaynaklar: ESPN ve FotMob, ikisi de 2027-01-07 20:00 UTC

UPDATE takvim.events
SET
  start_date = ('2027-01-07 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
  end_date = ('2027-01-07 23:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours'
WHERE title = 'Manchester United - Newcastle United'
  AND start_date = ('2027-01-07 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul');
