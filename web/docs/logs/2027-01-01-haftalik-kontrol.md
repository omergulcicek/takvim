# Haftalık Kontrol — 2027-01-01

## Koşu 02:03 TR

Dal: `claude/dazzling-babbage-25j7ed` (platformun atadığı dal). `main` merge edildi (zaten güncel).

## Adım 1 — Sonuçlar

Sorgu: `NOT (title ~ '[0-9] - [0-9]') AND title LIKE '% - %' AND start_date + interval '3 hours' < now()`, alt sınır yok. Satır sayısı: **2**

| Maç                      | Başlangıç (TR)   | Sonuç                           |
| ------------------------ | ---------------- | ------------------------------- |
| Aston Villa - Liverpool  | 2026-12-30 23:15 | Güncellendi: 2 - 5              |
| Ipswich - Chelsea        | 2026-12-30 23:15 | Güncellendi: 0 - 4              |

- Skorlar ESPN, FotMob ve LiveScore'da aynı. Gol dakikaları ESPN ve FotMob'da aynı.
- Tyrone Mings 40' kırmızı kartı ESPN ve FotMob'da aynı oyuncu; yazıldı.
- Atlanan: yok. Uygulama sonrası aynı sorgu 0 satır.

## Adım 2 — Fikstür

Pencere 2027-01-01 → 2027-01-15. Kontrol edilen: Premier Lig (kapsamdaki 7 kulüp: Arsenal, Chelsea, Liverpool, Manchester City, Manchester United, Tottenham, Newcastle) 12 maç, La Liga (Barcelona, Real Madrid) 4 maç, Serie A (iki taraf da kapsamda) 2 maç, Süper Lig (4 büyük kulüp) 1 maç, Şampiyonlar Ligi/Avrupa Ligi 0 maç. Millî takımlar (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya): pencerede maç yok (ESPN fifa.friendly/fifa.world/uefa.nations boş).

- Eklenen: **Gaziantep FK - Galatasaray**, 2027-01-15 20:00 TR (ESPN + FotMob, ev sahibi Gaziantep). Kategori: `galatasaray`.
- **Sorun:** Takvim'de aynı maç 2027-01-17 12:00 placeholder olarak zaten vardı. Pencere dışı sanılıp kontrol edilmedi; bu yüzden yinelenen kayıt oluştu. Silme yasak olduğu için dokunulmadı. **Elle silinmeli:** 2027-01-17 12:00 tarihli `Gaziantep FK - Galatasaray`.
- Eklenmeyen: Konyaspor - Galatasaray (4 Ocak, Süper Kupa): runbook kapsamında tanımlı değil, Takvim'de örneği yok; ESPN'de yok. Atlandı.
- Diğer PL/La Liga/Serie A maçlarının hepsi Takvim'de mevcuttu.

## Adım 3 — Saatler

Sorgu (12:00 TR, 14 gün içinde): **0 placeholder**. Uyarı yok. Netleşen / netleşmeyen yok.

## Kaynaklar

| Kaynak            | Durum    |
| ----------------- | -------- |
| site.api.espn.com | Erişildi (tarih aralığı parametresi 400 verdi, gün gün sorgulandı) |
| fotmob.com        | Erişildi (lig/takım/maç sayfaları; /api/ uçları 403/404) |
| livescore.com     | Erişildi |
| flashscore.com.tr | Erişildi (ana sayfa) |
| bbc.co.uk         | 404      |

## Migration

- `20270101000000_update_premier_lig_sonuclari_30_aralik.sql` — Aston Villa 2 - 5 Liverpool ve Ipswich 0 - 4 Chelsea sonuçları ve goller. Uygulandı.
- `20270101000100_add_super_lig_gaziantep_galatasaray.sql` — Gaziantep FK - Galatasaray eklendi. Uygulandı.
- Adım 3 için dosya yok (iş çıkmadı).

## Kalan iş

- Skorsuz maç: yok.
- Pencere içi placeholder saat: yok.
- Yinelenen `Gaziantep FK - Galatasaray` (17 Ocak 12:00) elle silinmeli.
