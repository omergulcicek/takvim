# Haftalık kontrol — 2026-12-23

Dal: `claude/dazzling-babbage-gk170e` (platformun atadığı dal). Koşu: 02:03 TR.

## Adım 1 — Sonuçlar
Sorgu çalıştırıldı: skorsuz geçmiş maç sayısı **0**. Güncellenen yok, atlanan yok.

## Adım 2 — Fikstür
Pencere 2026-12-23 → 2027-01-06. Takvim'de pencerede 21 maç vardı; ESPN'den Süper Lig, La Liga, Premier Lig, Serie A, Şampiyonlar Ligi, Avrupa Ligi, hazırlık ve millî takım (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya) kapsamı gün gün tarandı.
- Eklenen (4, Premier Lig, saatler ESPN'den):
  - Nottingham Forest - Newcastle United (30 Ara 22:30)
  - Chelsea - Crystal Palace (6 Oca 22:30)
  - Tottenham - Fulham (6 Oca 22:30)
  - Manchester City - Leeds United (6 Oca 23:15)
- Not: bu dört maçın saati yalnızca ESPN'de doğrulanabildi (ikinci kaynak erişilemedi). Diğer maçların Takvim saatleri ESPN ile tutarlıdır.
- Eklenmeyen: kapsam dışı takım maçları (Atlético, Serie A'da iki kulüp kuralı sağlanmayanlar vb.). Süper Lig, Şampiyonlar Ligi, Avrupa Ligi ve sekiz millî takımın resmî maçı pencerede ESPN'de yok (0 maç).

## Adım 3 — Saatler
Sorgu çalıştırıldı: penceredeki 12:00 placeholder sayısı **0**. Uyarı yok.

## Kaynaklar
- site.api.espn.com: erişildi (çok günlü `dates=A-B` aralığı 400 verdi, gün gün sorgu çalıştı)
- fotmob.com: 404 (API), flashscore.com: ana sayfa 200 ama fikstür alınmadı, bbc: WebFetch engelli, skysports.com: ilgili tarihler yok, tff.org: 200 (fikstür alınmadı)

## Migration
`20261223230500_add_premier_lig_eksik_maclar.sql` — 4 eksik Premier Lig maçı eklendi, `apply_migration` ile uygulandı, SELECT ile doğrulandı.

## Kalan iş
- Skorsuz maç: yok
- Pencere içi placeholder saat: yok
- Dört yeni maçın saati ikinci kaynakla teyit edilmedi.
