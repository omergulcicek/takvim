-- Süper Lig 20 Aralık 12:00 placeholder maçlarının tarih ve saati netleşti.
-- Kaynaklar: ESPN + Sky Sports (tarih ve başlama saati iki kaynakta aynı).

UPDATE takvim.events
SET
  start_date = ('2026-12-19 19:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
  end_date   = ('2026-12-19 19:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours'
WHERE title = 'Galatasaray - Alanyaspor'
  AND start_date = ('2026-12-20 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul');

UPDATE takvim.events
SET
  start_date = ('2026-12-18 20:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul'),
  end_date   = ('2026-12-18 20:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul') + interval '2 hours'
WHERE title = 'Kasımpaşa - Fenerbahçe'
  AND start_date = ('2026-12-20 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul');
