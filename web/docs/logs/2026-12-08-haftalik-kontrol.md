# Haftalık Kontrol — 2026-12-08

Koşu 02:03 TR. `BUGUN` = 2026-12-08, pencere 2026-12-08 → 2026-12-22. Dal: `claude/dazzling-babbage-e5q7on` (platform atadı).

## Adım 1 — Sonuçlar

Sorgu: `NOT (title ~ '[0-9] - [0-9]') AND title LIKE '% - %' AND start_date + interval '3 hours' < now()`, alt sınır yok. Satır sayısı: **1**

| Maç              | Başlangıç (TR)   |
| ---------------- | ---------------- |
| Sevilla - Málaga | 2026-12-07 23:00 |

- Güncellenen: Sevilla 6 - 1 Málaga. Skor ESPN, BBC ve FotMob'da aynı (FT). Goller ESPN ve FotMob'da eşleşti; Fofana golü ESPN 50', FotMob 49' (1 dakika farkı, ESPN yazıldı). Kike Salas 13' kendi kalesine golü Málaga bloğuna yazıldı. Kırmızı kart yok.
- Atlanan: yok.
- Uygulama sonrası aynı sorgu 0 satır döndü.

## Adım 2 — Fikstür

Pencere için ESPN'den 10 lig/turnuva sorgulandı (La Liga, Premier Lig, Süper Lig, Serie A, Şampiyonlar Ligi, Avrupa Ligi, Konferans Ligi, millî takım hazırlık, Uluslar Ligi, UEFA Dünya Kupası elemeleri). Kapsam içi yaklaşık 70 maç Takvim ile karşılaştırıldı; ek olarak veritabanında pencerede 64 maç vardı.

- Millî takımlar: sekiz takım (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya) için resmî turnuva/eleme ve Türkiye hazırlığı arandı. Pencerede millî takım maçı yok; ESPN'deki iki hazırlık (Panama-Peru, Jamaika-ABD) kapsam dışı.
- Serie A: yalnızca Napoli-Milan ve Roma-Juventus iki tarafı da kapsamda; ikisi de Takvim'de var.
- Eklenen: yok. **Pencerede eksik maç yok.**

## Adım 3 — Saatler

Sorgu `12:00` placeholder için çalıştırıldı. Placeholder sayısı: **1**

| Maç                      | Tarih (TR)       | Sonuç                                                                                                                                                                                                                  |
| ------------------------ | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Eyüpspor - Galatasaray   | 2026-12-13 12:00 | Saat netleşmedi. Aynı maç Takvim'de 2026-12-12 19:00'da zaten kayıtlı (ESPN: 12 Aralık 19:00 TR). 13 Aralık 12:00 kaydı büyük olasılıkla yinelenen eski kayıt; silme yasak olduğu için dokunulmadı, insan kararı gerekir. |

- 72 saat içinde placeholder yok, uyarı yok.

## Kaynaklar

| Kaynak                 | Durum                                          |
| ---------------------- | ---------------------------------------------- |
| site.api.espn.com      | Erişildi (tek günlük `dates=` sorguları; aralık 400 veriyor) |
| fotmob.com             | Erişildi (lig ve maç sayfası; `/api/data/matches` 401) |
| bbc.co.uk              | Erişildi, skor 6 - 1                           |
| livescore.com, flashscore.com, flashscore.com.tr, laliga.com | Erişildi, bu koşuda kullanılmadı / maç sayfası 404 |
| skysports.com          | Maç sayfası 404                                |

## Migration

- `20261208020800_update_la_liga_sevilla_malaga_sonucu.sql` — Sevilla - Málaga sonucu ve goller. `apply_migration` ile uygulandı.
- Adım 2 ve Adım 3 için dosya yok (iş çıkmadı).

## Kalan iş

- Skorsuz maç: yok.
- Pencere içi placeholder: Eyüpspor - Galatasaray (13 Aralık 12:00) yinelenen kayıt şüphesi; elle silinmesi/kontrolü gerekir.
