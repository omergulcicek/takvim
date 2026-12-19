# Haftalık Kontrol — 2026-12-20

Koşu: 2026-12-19 23:03 UTC (2026-12-20 02:03 TR). Dal: `claude/dazzling-babbage-j9qitj`.

## Adım 1 — Sonuçlar

Sorgu runbook'taki gibi çalıştırıldı. Skorsuz maç sayısı: **11** (hepsi 2026-12-19).

| Maç                                | Sonuç |
| ---------------------------------- | ----- |
| Brentford - Newcastle United       | 1 - 4 |
| Sevilla - Racing Santander         | 4 - 0 |
| Manchester City - Hull City        | 2 - 1 |
| Bournemouth - Coventry City        | 1 - 1 |
| Leeds United - Fulham              | 3 - 0 |
| Valencia - Espanyol                | 0 - 2 |
| Galatasaray - Alanyaspor           | 1 - 1 |
| Liverpool - Tottenham              | 2 - 1 |
| Osasuna - Villarreal               | 1 - 3 |
| Roma - Juventus                    | 0 - 3 |
| Barcelona - Real Sociedad          | 3 - 0 |

Hepsi güncellendi: skor ESPN ve Flashscore'da aynı, gol ve dakikalar ESPN. Atlanan maç yok.

**Kart doğrulanamadı** (oyuncu/kart yalnızca ESPN'de; ikinci kaynak yok, satır yazılmadı):

- Brentford: Caoimhín Kelleher kırmızı kart 31'
- Fulham: Antonee Robinson kırmızı kart 45+3'
- Osasuna: Enzo Boyomo kırmızı kart 45+5'
- Barcelona: Gerard Martín kırmızı kart 38'

Not: Leeds - Fulham'da Calvert-Lewin 78' penaltısı kurtarıldı, aynı dakikadaki gol (kaçan penaltı sonrası) normal gol olarak yazıldı.

## Adım 2 — Fikstür

Pencere 2026-12-20 → 2027-01-03. ESPN'den Premier Lig, La Liga, Süper Lig, Serie A, Şampiyonlar Ligi, Avrupa Ligi, Uluslar Ligi ve hazırlık maçları gün gün tarandı (yaklaşık 70 lig maçı). Premier Lig / La Liga için DB ile karşılaştırıldı.

- Eklenen 7 maç (hepsi 3 Ocak 2027): Villarreal - Sevilla, Real Madrid - Getafe, Málaga - Elche, Racing Santander - Athletic Club, Celta Vigo - Deportivo A Coruña (La Liga); Chelsea - Newcastle United, Manchester City - Tottenham (Premier Lig).
- Serie A: kapsam kuralına (iki taraf da Inter/Juventus/Milan/Napoli/Roma) uyan maç yok.
- Süper Lig: kapsam dışı takımların maçları eklenmedi.
- Avrupa kupaları: pencerede maç yok (ESPN boş).
- Millî takımlar (sekiz takım): ESPN'de uefa.nations ve fifa.friendly tarandı, pencerede kapsamdaki takımların maçı çıkmadı (yalnızca Suudi Arabistan - Katar/Ürdün hazırlıkları, kapsam dışı). Resmî turnuva/eleme ligleri ayrıca taranmadı; dönemde millî ara yok.
- Fikstür kaynağı yalnızca ESPN (ikinci kaynakla çapraz doğrulama yapılmadı).

## Adım 3 — Saatler

Sorgu çalıştırıldı: penceredeki 12:00 placeholder sayısı **0**. Uyarı yok.

## Kaynaklar

| Kaynak            | Durum                                                         |
| ----------------- | ------------------------------------------------------------- |
| site.api.espn.com | Erişildi                                                      |
| flashscore.com    | Erişildi (sonuç sayfaları, skor doğrulama)                    |
| fotmob.com        | Turnstile doğrulaması (erişilemedi)                           |
| livescore.com     | Ana sayfa 200; ek API denemesi izin sistemince engellendi     |

## Migration

- `20261220020000_update_super_lig_premier_la_liga_serie_a_19_aralik_sonuclari.sql` — 11 maçın skoru ve golleri.
- `20261220020100_add_la_liga_premier_lig_3_ocak_fikstur.sql` — 7 eksik maç (uygulanan sürüm tek `VALUES` sorgusudur, sonuç aynı).

Saat migration'ı yok (Adım 3 iş çıkarmadı). İkisi de `apply_migration` ile uygulandı; doğrulama: skorsuz maç 0, 7 maçın 7 kategori bağlantısı var.

## Kalan iş

- Skorsuz maç: yok.
- Pencerede placeholder saat: yok.
- Doğrulanamayan 4 kırmızı kart (yukarıda).
