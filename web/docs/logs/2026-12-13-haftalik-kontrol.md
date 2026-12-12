# Haftalık kontrol — 2026-12-13

Koşu: 02:03 TR, otomatik. Dal: `claude/dazzling-babbage-wg36df` (platformun atadığı dal). Pencere: 2026-12-13 → 2026-12-27.

## Adım 1 — Sonuçlar

Sorgu: skorsuz ve 3 saatten eski maçlar → **9 satır** (hepsi 12 Aralık).

| Maç                         | Başlangıç (TR)   | Sonuç                           |
| --------------------------- | ---------------- | ------------------------------- |
| Levante - Alavés            | 2026-12-12 16:00 | 3 - 3, güncellendi              |
| Liverpool - Leeds United    | 2026-12-12 18:00 | 0 - 0, güncellendi              |
| Ipswich - Newcastle United  | 2026-12-12 18:00 | 0 - 3, güncellendi              |
| Fulham - Brentford          | 2026-12-12 18:00 | 0 - 2, güncellendi              |
| Villarreal - Rayo Vallecano | 2026-12-12 18:15 | 2 - 0, güncellendi              |
| Eyüpspor - Galatasaray      | 2026-12-12 19:00 | 0 - 4, güncellendi              |
| Manchester City - Chelsea   | 2026-12-12 20:30 | 3 - 3, güncellendi              |
| Málaga - Barcelona          | 2026-12-12 20:30 | 0 - 6, güncellendi              |
| Real Betis - Racing Santander | 2026-12-12 23:00 | 1 - 1, güncellendi            |

- Güncellenen: 9. Atlanan: 0.
- Skorların hepsi ESPN ve BBC'de aynı (FT). Gol dakikaları ESPN'den; BBC ile dakika sayısı ve dakikalar uyumlu.
- Kırmızı kartlar iki kaynakta (ESPN + BBC) doğrulandı: Antonio Sivera 90+3' (Alavés), Pedro Díaz 81' (Rayo Vallecano, ikinci sarı). Başka kart yok. "Kart doğrulanamadı" satırı yok.
- Kendi kalesine goller: Ipswich - Newcastle'da Dara O'Shea 9' (Newcastle bloğunda), Manchester City - Chelsea'de Levi Colwill 84' (City bloğunda).
- Uygulama sonrası aynı sorgu: **0 satır**.

## Adım 2 — Fikstür

- Kontrol edilen: kapsam içi **50 maç** (Premier Lig 26, La Liga 15, Süper Lig 4 takımlı 6, Serie A beşli 2, Konferans Ligi Trabzonspor 1).
- Eklenen: **3** — 27 Aralık Premier Lig:
  - Coventry City - Chelsea, 17:00
  - Manchester United - Nottingham Forest, 19:30
  - Crystal Palace - Arsenal, 22:00 (bitiş 23:55)
- Saatler ESPN ve BBC'de aynı. Diğer 47 maç Takvim'de zaten vardı.
- Millî takımlar: İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya sekizi için ESPN'de friendly, Uluslar Ligi, eleme, Copa América, Dünya Kupası uç noktaları tarandı. Pencerede sekiz takımın hiçbirinin maçı yok (friendly'de yalnızca ABD - Jamaika ve Suudi Arabistan - Katar, kapsam dışı).
- Şampiyonlar Ligi ve Avrupa Ligi uç noktaları pencerede maç döndürmedi. Konferans Ligi: Kızılyıldız - Trabzonspor (17 Aralık) zaten kayıtlı.

## Adım 3 — Saatler

- Sorgu çalıştırıldı: pencerede 12:00 placeholder'lı gelecek maç **0**.
- Netleşen: yok. Netleşmeyen: yok. Uyarı: yok.
- Not: 27 Aralık'taki 3 yeni maç saatleriyle (iki kaynak) eklendi, placeholder değil.

## Kaynaklar

| Kaynak                         | Durum                                                    |
| ------------------------------ | -------------------------------------------------------- |
| site.api.espn.com              | Erişildi (curl); WebFetch aracıyla 403                   |
| bbc.co.uk                      | Erişildi: skor, olay, kart, fikstür saatleri             |
| flashscore.com / .com.tr       | Ana sayfa erişildi, maç verisi kullanılmadı              |
| fotmob.com                     | API 401, web sayfası yönlendirme/404                     |
| sofascore.com                  | 403                                                      |
| skysports.com                  | Sonuç sayfası 404                                        |
| livescore.com                  | 301, kullanılmadı                                        |

## Migration

- `20261213020500_update_12_aralik_sonuclari.sql` — 12 Aralık'ın 9 maçının skoru ve golleri.
- `20261213020600_add_premier_lig_27_aralik.sql` — 27 Aralık Premier Lig'in 3 eksik maçı.
- Adım 3 için dosya yok (iş çıkmadı). İkisi de `apply_migration` ile uygulandı, doğrulandı.

## Kalan iş

- Skorsuz maç: yok.
- Pencere içinde placeholder saat: yok.
- Eksik maç: yok.
