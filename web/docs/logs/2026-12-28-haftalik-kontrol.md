# Haftalık Kontrol — 2026-12-28

## Koşu 02:03 TR

Dal: `claude/dazzling-babbage-aeypmb` (platform atadı).

### Adım 1 — Sonuçlar

Sorgu: `NOT (title ~ '[0-9] - [0-9]') AND title LIKE '% - %' AND start_date + interval '3 hours' < now()`, alt sınır yok. Satır sayısı: **3**

| Maç                                   | Başlangıç (TR)   | Sonuç                                |
| ------------------------------------- | ---------------- | ------------------------------------ |
| Coventry City - Chelsea               | 2026-12-27 17:00 | Güncellendi: 1 - 3                   |
| Manchester United - Nottingham Forest | 2026-12-27 19:30 | Güncellendi: 2 - 0                   |
| Crystal Palace - Arsenal              | 2026-12-27 22:00 | Güncellendi: 1 - 1                   |

Skor ve goller ESPN ile LiveScore'da aynı (FT). Kırmızı kart yok. Atlanan yok.

### Adım 2 — Fikstür

Pencere 2026-12-28 → 2027-01-11. ESPN'den Premier Lig (30 maç), La Liga (20), Serie A (30), Süper Lig (0), Şampiyonlar/Avrupa Ligi (0), millî takım (Türkiye, İspanya, Fransa, İngiltere, Portekiz, Almanya, Arjantin, Brezilya dahil sekiz takım için Dünya Kupası elemesi, Uluslar Ligi, hazırlık: 0 maç) tarandı; Takvim'deki 24 maçla karşılaştırıldı. **Eklenen maç yok** (kapsamdaki tüm maçlar Takvim'de var).

Doğrulanamayan fark: Takvim'de `Nottingham Forest - Newcastle United` (2026-12-30 22:30 TR), ESPN'de `Newcastle United - Nottingham Forest` (aynı saat). Ev sahibi sırası ikinci kaynakta doğrulanamadığı için dokunulmadı.

### Adım 3 — Saatler

Sorgu çalıştırıldı: placeholder (12:00) sayısı **0**. Uyarı yok.

### Kaynaklar

| Kaynak                    | Durum                                  |
| ------------------------- | -------------------------------------- |
| site.api.espn.com         | Erişildi                               |
| livescore.com             | Erişildi (maç sayfası, goller)         |
| fotmob.com                | 403                                    |
| bbc.co.uk / skysports.com | 404 / sonuç sayfası alınamadı          |

### Migration

- `20261228020000_update_premier_lig_27_aralik_sonuclari.sql` — 27 Aralık Premier Lig üç maçının skor ve golleri. `apply_migration` ile uygulandı.

### Kalan iş

- Skorsuz maç: 0 (uygulama sonrası sorgu 0 satır).
- Pencerede placeholder saat: 0.
- Forest - Newcastle ev sahibi sırası farkı (yukarıda).
