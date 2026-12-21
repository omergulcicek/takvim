# Haftalık Kontrol — 2026-12-22

Koşu 02:03 TR. Pencere: 2026-12-22 → 2027-01-05.

## Adım 1 — Sonuçlar

Sorgu: `NOT (title ~ '[0-9] - [0-9]') AND title LIKE '% - %' AND start_date + interval '3 hours' < now()`. Satır sayısı: **2**

| Maç                       | Başlangıç (TR)   | Sonuç |
| ------------------------- | ---------------- | ----- |
| Trabzonspor - Kocaelispor | 2026-12-21 20:00 | 0 - 1 |
| Chelsea - Aston Villa     | 2026-12-21 23:00 | 0 - 2 |

- Trabzonspor 0 - 1 Kocaelispor: skor ESPN ve Flashscore'da aynı. Gol: Tobias Gulliksen 90+5' (ESPN). Kart satırı yok.
- Chelsea 0 - 2 Aston Villa: skor ESPN ve BBC'de aynı. Goller Alysson 9', 37' (ESPN ve BBC dakikaları aynı). João Gomes 55' ikinci sarıdan kırmızı kart — ad ve dakika ESPN ve BBC'de aynı.
- Atlanan: yok. Uygulama sonrası aynı sorgu 0 satır.

## Adım 2 — Fikstür

Kontrol: ESPN günlük skor tabloları (tur.1, eng.1, esp.1, uefa.champions, uefa.europa, fifa.friendly) 22 Aralık – 5 Ocak. Kapsam içi (Premier Lig'de Arsenal, Liverpool, Manchester City, Manchester United, Tottenham, Chelsea; La Liga'da Barcelona, Real Madrid) 26 maç DB ile karşılaştırıldı. Sekiz millî takım (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya) için pencerede maç yok. Süper Lig ve Avrupa kupalarında pencerede maç yok.

Eklenen (2):

- Arsenal - Brentford — 2027-01-05 22:30 TR (ESPN 19:30Z, BBC 19:30)
- Sunderland - Liverpool — 2027-01-05 23:15 TR (ESPN 20:15Z, BBC 20:15)

Eksik başka maç yok.

## Adım 3 — Saatler

Placeholder (12:00 TR) sorgusu penceredeki gelecek maçlarda çalıştırıldı: **0 satır**. 72 saat uyarısı yok.

## Kaynaklar

| Kaynak               | Durum                                     |
| -------------------- | ----------------------------------------- |
| site.api.espn.com    | Erişildi (tarih aralığı 400, günlük çalıştı) |
| espn.com maç sayfası | Erişildi                                  |
| flashscore.com.tr    | Erişildi (Trabzonspor maçı)               |
| bbc.co.uk            | Erişildi                                  |
| livescore.com        | Erişildi, skor yok                        |
| fotmob.com           | 404 / Turnstile                           |
| sofascore.com        | 403                                       |
| skysports.com        | 301                                       |
| fanatik.com.tr       | 403 (proxy)                               |

## Migration

- `20261222020000_update_trabzonspor_chelsea_sonuclari.sql` — iki maçın sonucu ve golleri. Uygulandı.
- `20261222020100_add_arsenal_liverpool_5_ocak_maclari.sql` — 5 Ocak'ta iki Premier Lig maçı eklendi. Uygulandı.
- Adım 3 için dosya yok (iş çıkmadı).

## Kalan iş

Yok. Skorsuz maç 0, pencerede placeholder saat 0.
