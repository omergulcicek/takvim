-- Kasımpaşa 0 - 0 Fenerbahçe (Süper Lig) sonucu; ESPN ve LiveScore'da skor aynı, gol ve kırmızı kart yok

UPDATE takvim.events
SET
  title = 'Kasımpaşa 0 - 0 Fenerbahçe',
  description = NULL
WHERE title = 'Kasımpaşa - Fenerbahçe'
   OR title = 'Kasımpaşa 0 - 0 Fenerbahçe';
