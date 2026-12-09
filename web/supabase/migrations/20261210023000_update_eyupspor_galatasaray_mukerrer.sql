-- Eyüpspor - Galatasaray mükerrer kaydı (13 Aralık 12:00 placeholder) silindi; doğru kayıt 12 Aralık 19:00.
DELETE FROM takvim.event_categories
WHERE event_id = 'd23c01c9-1b84-492a-9fba-279e182926a6';

DELETE FROM takvim.events
WHERE id = 'd23c01c9-1b84-492a-9fba-279e182926a6'
  AND title = 'Eyüpspor - Galatasaray'
  AND start_date = ('2026-12-13 12:00:00'::timestamp AT TIME ZONE 'Europe/Istanbul');
