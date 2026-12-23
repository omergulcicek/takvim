# Haftalık Kontrol — 2026-12-24

Dal: `claude/dazzling-babbage-1ellbl` (platform atadı). Pencere: 2026-12-24 → 2027-01-07.

## Adım 1 — Sonuçlar
Sorgu çalıştırıldı: skorsuz geçmiş maç sayısı **0**. Güncelleme yok.

## Adım 2 — Fikstür
- Kontrol: ESPN (gün gün) — Premier Lig 40, La Liga 10, Serie A 20, Süper Lig 0, Şampiyonlar Ligi 0, Avrupa Ligi 0, millî takım hazırlık 2 (Katar/Suudi Arabistan, Ürdün/Suudi Arabistan; kapsam dışı). Millî takımlar: İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya için pencerede resmî/hazırlık maçı bulunmadı.
- Takvim ile karşılaştırma: tek eksik **Manchester United - Newcastle United** (7 Ocak 2027). Eklendi; saat tek kaynakta (ESPN 20:00Z = 23:00 TR) olduğundan 12:00 placeholder yazıldı.
- Serie A: iki tarafı da Inter/Juventus/Milan/Napoli/Roma olan maç yok. Diğer lig maçları kapsam dışı takımlar.

## Adım 3 — Saatler
Sorgu çalıştırıldı: koşu başında placeholder sayısı **0**. Adım 2'de eklenen Man United - Newcastle 12:00 placeholder (7 Oca, 72 saatten uzak) — saat netleşmedi, ikinci kaynak bulunamadı (fotmob 403, sky/premierleague sayfalarında saat yok). Uyarı yok.

## Kaynaklar
site.api.espn.com erişildi (aralık parametresi 400 verdi, gün gün sorgulandı; conmebol.worldq 400). fotmob.com 403 (Turnstile). bbc.co.uk 404. skysports.com / premierleague.com erişildi, ilgili saat yok. flashscore.com 404.

## Migration
`20261224230500_add_premier_lig_manchester_united_newcastle.sql` — Man United - Newcastle United maçı eklendi (apply_migration başarılı, doğrulandı).

## Kalan iş
Skorsuz maç yok. Pencerede placeholder: Manchester United - Newcastle United (2027-01-07 12:00, saat netleşecek).
