# Haftalık Kontrol — 2026-12-05

Koşu: 02:06 TR. `BUGUN` = 2026-12-05, pencere 2026-12-05 → 2026-12-19. Dal: `claude/dazzling-babbage-y9ab58` (platform atadı).

## Adım 1 — Sonuçlar

Sorgu: `NOT (title ~ '[0-9] - [0-9]') AND title LIKE '% - %' AND start_date + interval '3 hours' < now()`, alt sınır yok. Satır sayısı: **1**

| Maç                       | Başlangıç (TR)   |
| ------------------------- | ---------------- |
| Galatasaray - Ç. Rizespor | 2026-12-04 20:00 |

- Güncellendi: **Galatasaray 3 - 2 Ç. Rizespor**. Skor ve FT ESPN ile Sky Sports'ta aynı. Goller ve dakikalar ESPN'den (Barış Alper Yılmaz 10', 27' pen., Deniz Gül 65'; Emrecan Bulut 63', Gennaro Borrelli 74'). Kırmızı kart yok.
- Atlanan: yok.
- Uygulama sonrası aynı sorgu: 0 satır.

## Adım 2 — Fikstür

Kontrol edilen: ESPN'de pencere (15 gün) × Süper Lig, Premier Lig, La Liga, Serie A, Şampiyonlar Ligi, Avrupa Ligi, Konferans Ligi, hazırlık, Uluslar Ligi, Dünya Kupası ve eleme turnuvaları (~190 maç). Takvim'deki pencere maçlarıyla karşılaştırıldı.

Millî takımlar: İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya — sekizi de kontrol edildi; pencerede bu takımların resmî maçı veya Türkiye hazırlık maçı yok (ESPN'de yalnızca Peru - Panama ve ABD - Jamaika hazırlıkları var, kapsam dışı).

Eklenen (4), tarih ve saat ESPN + Sky Sports'ta aynı:

- Manchester City - Hull City — 19 Aralık 18:00 (`premier-lig`)
- Liverpool - Tottenham — 19 Aralık 20:30 (`premier-lig`)
- Roma - Juventus — 19 Aralık 22:45 (`serie-a`, iki taraf da takip edilen kulüp)
- Barcelona - Real Sociedad — 19 Aralık 23:00 (`la-liga`)

Eklenmeyen: takip edilen kulübü olmayan maçlar (örn. Aston Villa - Crystal Palace, PSV - Atlético, Hapoel - Juventus Avrupa Ligi) kapsam dışı.

## Adım 3 — Saatler

Sorgu (12:00 placeholder, 14 gün içinde): **1 satır**.

- `Eyüpspor - Galatasaray` 2026-12-13 12:00 — **netleşmedi / çözülemedi.** Aynı maç Takvim'de zaten 12 Aralık 19:00 olarak var (ESPN ve Sky Sports 12 Aralık 19:00 diyor). 13 Aralık 12:00 kaydı eski placeholder kopyası. Güncellenirse aynı başlık ve saatte yinelenen kayıt olur, silme yasak olduğu için dokunulmadı. **El ile temizlik gerekiyor** (id `d23c01c9-1b84-492a-9fba-279e182926a6`).
- Tarihi kayan placeholder'lar (14 gün dışındaydı, gerçek tarih pencere içine girdi), ESPN + Sky Sports aynı: `Galatasaray - Alanyaspor` 20 Aralık 12:00 → 19 Aralık 19:00; `Kasımpaşa - Fenerbahçe` 20 Aralık 12:00 → 18 Aralık 20:00.
- 72 saat içinde netleşmemiş placeholder: yok (uyarı yok).

## Kaynaklar

| Kaynak                 | Durum                                                                          |
| ---------------------- | ------------------------------------------------------------------------------ |
| site.api.espn.com      | Erişildi (günlük scoreboard; tarih aralığı parametresi 400 verdi, gün gün tarandı) |
| skysports.com          | Erişildi (takım fikstür ve sonuç sayfaları)                                    |
| fotmob.com             | Erişildi ama maç verisi JS ile geliyor, kullanılamadı; `api/matches` 404/401   |
| flashscore.com.tr      | Erişildi, ilgili maç verisi yok                                                |
| livescore.com, bbc.co.uk | 404                                                                          |
| fanatik.com.tr         | Bağlantı kurulamadı                                                            |

## Migration

- `20261205020500_update_galatasaray_rizespor_sonuc.sql` — Galatasaray 3 - 2 Ç. Rizespor sonucu ve goller. Uygulandı.
- `20261205020600_add_fikstur_penceresi_20261205.sql` — 19 Aralık'ta 4 eksik maç eklendi. Uygulandı.
- `20261205020700_update_super_lig_tarih_saat_netlesme.sql` — Galatasaray - Alanyaspor ve Kasımpaşa - Fenerbahçe tarih/saat netleşti. Uygulandı.

## Kalan iş

- Skorsuz maç: 0.
- Pencere içinde placeholder: 1 — `Eyüpspor - Galatasaray` 13 Aralık 12:00 (yinelenen kayıt, el ile silinmeli).
