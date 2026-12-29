-- Tottenham 1 - 1 Brighton (Premier Lig) sonucu ve gol dakikaları
-- Kaynaklar: ESPN ve LiveScore (skor ve dakikalar aynı); kırmızı kart yok

UPDATE takvim.events
SET
  title = 'Tottenham 1 - 1 Brighton',
  description = NULLIF(E'Omar Marmoush 4''\n\nCharalampos Kostoulas 33''', '')
WHERE title = 'Tottenham - Brighton'
   OR title = 'Tottenham 1 - 1 Brighton';
