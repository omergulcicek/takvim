# Haftalık kontrol — 2026-12-18

Koşu: 02:03 TR (zamanlayıcı). Pencere: 2026-12-18 → 2027-01-01. Dal: `claude/dazzling-babbage-oc5slw` (platform ataması).

## Adım 1 — Sonuçlar

Sorgu çalıştı: 1 skorsuz maç.

| Maç | Tarih (TR) | Durum |
| --- | --- | --- |
| Red Star Belgrade - Trabzonspor (Konferans Ligi 6. hafta) | 2026-12-17 23:00 | Güncellendi → `Red Star Belgrade 2 - 1 Trabzonspor` |

- Skor 2-1 ve bitiş (FT): ESPN, BBC, Sky Sports'ta aynı.
- Goller: Tim Jabol-Folcarelli 43' (Trabzonspor), Bamba Dieng 64', Tomás Händel 85' (Kızılyıldız). ESPN ve Sky Sports'ta aynı.
- **Kart doğrulanamadı:** ESPN 90'+1'de Trabzonspor için kırmızı kart gösteriyor ama oyuncu adı vermiyor; Sky Sports'ta kırmızı kart kaydı yok. İkinci kaynakla doğrulanamadığı için kart satırı yazılmadı.
- Atlanan: yok.

## Adım 2 — Fikstür

Kontrol edilen: ESPN'de 18 Aralık – 1 Ocak arası Süper Lig, La Liga, Premier Lig, Serie A, Şampiyonlar/Avrupa/Konferans Ligi ve millî takım (hazırlık, Uluslar Ligi, Dünya Kupası ve eleme) kapsamı; kapsam içi 61 maç Takvim ile karşılaştırıldı. Millî takım kapsamı sekiz takım (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya) için kontrol edildi; pencerede bu takımların maçı yok.

- Eklenen: `Leeds United - Everton`, 2027-01-01 23:00 TR, `premier-lig`. ESPN ve BBC'de 20:00 UK saati aynı.
- Eklenmeyen: Serie A'da Roma - Juventus dışındaki maçlar (iki taraf da Inter/Juventus/Milan/Napoli/Roma olmalı); kapsam dışı takımlar. Pencerede Şampiyonlar Ligi ve kapsam içi millî takım maçı yok.

## Adım 3 — Saatler

Sorgu çalıştı: penceredeki gelecek maçlarda 12:00 placeholder sayısı **0**. Netleşen yok, uyarı yok.

## Kaynaklar

| Kaynak | Durum |
| --- | --- |
| site.api.espn.com, espn.com | erişildi |
| bbc.co.uk | erişildi |
| skysports.com | erişildi |
| flashscore.com.tr | erişildi (skor statik HTML'de yok) |
| fotmob.com | 403 / 404 |
| flashscore.com, livescore.com | 404 |
| sofascore.com | 403 |
| fanatik.com.tr | 403 (ağ ayarı) |

## Migration

- `20261218020500_update_konferans_ligi_6_hafta_sonuclari.sql` — Kızılyıldız 2 - 1 Trabzonspor sonucu ve golleri. Uygulandı.
- `20261218020600_add_fikstur_penceresi_20261218.sql` — Leeds United - Everton eklendi. Uygulandı.
- Adım 3 için saat migration'ı yok (iş çıkmadı).

## Kalan iş

- Skorsuz maç: yok.
- Pencere içi placeholder saat: yok.
- Açık not: Kızılyıldız - Trabzonspor'daki Trabzonspor kırmızı kartının oyuncu adı doğrulanamadı.
