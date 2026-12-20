# Fikstür kontrolü — 2026-12-21

Dal: `claude/dazzling-babbage-u48y21` (platform atadı). Sonuç: **TAMAM**

## Adım 1 — Sonuçlar

Sorgu: 3 skorsuz maç.

| Maç | Tarih (TR) | Sonuç |
| --- | --- | --- |
| Beşiktaş - Ç. Rizespor | 20.12 19:00 | Güncellendi: 3 - 0 |
| Arsenal - Manchester United | 20.12 19:30 | Güncellendi: 3 - 2 |
| Deportivo A Coruña - Real Madrid | 20.12 23:00 | Güncellendi: 0 - 3 |

- Skor ikinci kaynakla (BBC) doğrulandı; gol dakikaları ESPN'den alındı.
- Kırmızı kart yok. Atlanan maç yok.
- Uygulama sonrası sorgu tekrarlandı: 0 skorsuz maç.

## Adım 2 — Fikstür

Pencere 21.12 → 04.01. ESPN'de kapsam içi 21 maç kontrol edildi (Süper Lig 1, La Liga 2, Premier Lig 18); hepsi Takvim'de zaten var. Pencerede eksik maç yok.

- Kontrol edilen ligler: tur.1, esp.1, eng.1, ita.1, UCL, Europa, Uluslar Ligi, hazırlık, Kral Kupası, FA Cup.
- Serie A: kapsam (iki taraf da Inter/Juventus/Milan/Napoli/Roma) dışı.
- Millî takımlar: İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya için pencerede maç yok (ESPN'de yalnızca Katar/Ürdün-Suudi Arabistan hazırlıkları, kapsam dışı).
- Kapsam dışı: Forest-Newcastle gibi büyük takımları içermeyen PL maçları.

## Adım 3 — Saatler

Sorgu çalıştırıldı: pencerede 12:00 placeholder sayısı 0. Netleşen/netleşmeyen/uyarı yok.

## Kaynaklar

- site.api.espn.com: erişildi
- espn.com: erişildi
- bbc.co.uk: erişildi
- fotmob.com: API 404 / TURNSTILE, kullanılamadı
- flashscore.com: erişildi, güncel veri yok
- fanatik.com.tr: 403 (ağ izni yok)
- sofascore, mackolik, footballwebpages: denenmedi

## Migration

- `20261221020500_update_20_aralik_sonuclari.sql` — 20 Aralık'ın üç maç sonucu (uygulandı).

## Kalan iş

- Skorsuz maç: yok.
- Pencere içi placeholder saat: yok.
