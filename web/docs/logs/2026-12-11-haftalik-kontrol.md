# Haftalık Kontrol — 2026-12-11

Koşu: 02:05 TR (tetik 2026-12-10 23:03 UTC). Dal: `claude/dazzling-babbage-6g61ud` (platform atadı). Pencere: 2026-12-11 → 2026-12-25.

## Adım 1 — Sonuçlar

Sorgu: `NOT (title ~ '[0-9] - [0-9]') AND title LIKE '% - %' AND start_date + interval '3 hours' < now()`, alt sınır yok. Satır sayısı: **9**

| Maç                            | Başlangıç (TR)   | Sonuç |
| ------------------------------ | ---------------- | ----- |
| Real Betis - Como              | 2026-12-09 20:45 | 0 - 0 |
| Rayo Vallecano - Athletic Club | 2026-12-09 22:00 | 0 - 5 |
| Borussia Dortmund - Inter      | 2026-12-09 23:00 | 2 - 1 |
| LASK - Fenerbahçe              | 2026-12-09 23:00 | 2 - 2 |
| PSV Eindhoven - Atlético Madrid | 2026-12-09 23:00 | 1 - 1 |
| Liverpool - FC Porto           | 2026-12-09 23:00 | 1 - 2 |
| Arsenal - Real Madrid          | 2026-12-09 23:00 | 2 - 4 |
| Trabzonspor - Jablonec         | 2026-12-10 20:45 | 2 - 0 |
| Bayer Leverkusen - Beşiktaş    | 2026-12-10 23:00 | 4 - 0 |

- Güncellenen: 9/9. FT ve skor ESPN ile Livescore'da aynı; gol dakikaları ve oyuncular iki kaynakta uyumlu.
- Kırmızı kart: iki kaynakta da yok. "Kart doğrulanamadı" satırı yok.
- Atlanan: yok.
- Uygulama sonrası aynı sorgu: 0 satır.

## Adım 2 — Fikstür

Pencerede eksik maç yok. Kontrol edilen kapsam içi maç: **50**, hepsi Takvim'de mevcut.

- Süper Lig (4 kulüp): 7. La Liga: 20. Premier Lig: 20. Serie A (iki taraf da 5 kulüpten): 2 (Napoli - Milan, Roma - Juventus). Konferans Ligi: 1 (Kızılyıldız - Trabzonspor).
- Şampiyonlar Ligi / Avrupa Ligi: pencerede maç yok (ESPN 0 kayıt).
- Millî takımlar: İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya sekizi de kontrol edildi (ESPN fifa.friendly, uefa.nations, fifa.worldq.uefa, fifa.world); pencerede sekizinden hiçbirinin maçı yok (tek hazırlık: ABD - Jamaika, kapsam dışı).
- Eklenmeyenler: kapsam dışı maçlar (ör. Lazio - Roma, Inter - Torino, Juventus - Monza, Atalanta - Napoli, kalan Süper Lig maçları).
- Not: ESPN'de 22-25 Aralık için La Liga / Süper Lig / Serie A maçı henüz yok; 26 Aralık Premier Lig maçları pencere dışı.

## Adım 3 — Saatler

Sorgu çalıştırıldı (`12:00` placeholder, pencere içi gelecek maçlar). Placeholder sayısı: **0**. Netleşen: yok. Netleşmeyen: yok. Uyarı: yok.

## Kaynaklar

| Kaynak                                  | Durum                                                     |
| --------------------------------------- | --------------------------------------------------------- |
| site.api.espn.com                       | Erişildi (sonuç, gol, kart, fikstür)                      |
| prod-public-api.livescore.com           | Erişildi (skor ve olaylar; ikinci kaynak)                 |
| fotmob.com                              | Ana sayfa 200; API 404/401, kullanılamadı                 |
| flashscore.com.tr, bbc.co.uk            | 200 (JS ağırlıklı, veri çıkarılmadı)                      |
| sofascore.com                           | 403                                                       |
| uefa.com, skysports.com                 | Bağlantı kurulamadı / yönlendirme                         |

## Migration

- `20261211020500_update_skorsuz_maclar_sonuclari.sql` — 9 maçın sonucu ve golleri. `apply_migration` ile uygulandı.
- Adım 2 ve Adım 3 için iş çıkmadığından fikstür/saat dosyası oluşturulmadı.

## Kalan iş

- Skorsuz maç: yok.
- Pencere içinde placeholder saat: yok.
