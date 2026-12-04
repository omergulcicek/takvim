-- Galatasaray 3 - 2 Ç. Rizespor (Süper Lig) maç sonucu ve goller
-- Kaynaklar: ESPN (skor, goller, dakikalar) + Sky Sports (skor, FT). Kırmızı kart yok.

UPDATE takvim.events
SET
  title = 'Galatasaray 3 - 2 Ç. Rizespor',
  description = NULLIF(E'Barış Alper Yılmaz 10'', 27'' (Penaltı)
Deniz Gül 65''

Emrecan Bulut 63''
Gennaro Borrelli 74''', '')
WHERE title = 'Galatasaray - Ç. Rizespor'
   OR title = 'Galatasaray 3 - 2 Ç. Rizespor';
