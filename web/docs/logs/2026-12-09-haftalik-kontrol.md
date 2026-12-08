# Haftalık Kontrol — 2026-12-09

Koşu 02:03 TR (2026-12-08 23:03 UTC). `BUGUN` = 2026-12-09, pencere 2026-12-09 → 2026-12-23. Dal: `claude/dazzling-babbage-gfjgbc` (platformun atadığı dal).

## Adım 1 — Sonuçlar

Sorgu: `NOT (title ~ '[0-9] - [0-9]') AND title LIKE '% - %' AND start_date + interval '3 hours' < now()`, alt sınır yok. Satır sayısı: **8** (hepsi 2026-12-08, Şampiyonlar Ligi 6. hafta).

| Maç                                 | Başlangıç (TR)   | Sonuç   |
| ----------------------------------- | ---------------- | ------- |
| Villarreal - Sabah                  | 2026-12-08 20:45 | 4 - 2   |
| Aston Villa - Paris Saint-Germain   | 2026-12-08 23:00 | 1 - 1   |
| Barcelona - Manchester City         | 2026-12-08 23:00 | 2 - 1   |
| Bayern Münih - Slavia Prague        | 2026-12-08 23:00 | 3 - 5   |
| AEK Athens - Galatasaray            | 2026-12-08 23:00 | 3 - 3   |
| Roma - Sporting CP                  | 2026-12-08 23:00 | 0 - 0   |
| Napoli - Club Brugge                | 2026-12-08 23:00 | 2 - 1   |
| Manchester United - RB Leipzig      | 2026-12-08 23:00 | 1 - 1   |

- **Güncellenen: 8.** Skor ve bitiş (FT) ESPN ve Sky Sports'ta aynı. Gol dakikaları ESPN'den; Sky maç sayfalarıyla çapraz kontrol edildi, tek fark Pacho 88' (ESPN) / 89' (Sky), 1 dakika içinde; ESPN yazıldı.
- Kırmızı kartlar iki kaynakta (ESPN + Sky) oyuncu adıyla doğrulandı: Carlos Romero 87' (Villarreal), Júnior Almeida 90+5' (Sabah), Lazaros Rota 90+8' (AEK), Barış Alper Yılmaz 90+8' (Galatasaray).
- Not: AEK'in 66' ve 90+2' golcüsü ESPN'de "Zini", Sky'da "Zine"; dakikalar aynı, ESPN yazımı kullanıldı.
- **Atlanan: 0.** "Kart doğrulanamadı" satırı yok.
- Uygulama sonrası aynı sorgu **0 satır** döndü.

## Adım 2 — Fikstür

Pencere 2026-12-09 → 2026-12-23. ESPN'de eng.1, esp.1, ita.1, tur.1, uefa.champions, uefa.europa, uefa.europa.conf, uefa.nations, fifa.friendly, fifa.worldq.uefa günlük tarandı ve kapsam içi maçlar Takvim ile karşılaştırıldı. Kontrol edilen kapsam içi maç: **~70** (Süper Lig'de dört kulüp, La Liga 21, Premier Lig 20, Serie A'da yalnızca Napoli - Milan ve Roma - Juventus, Şampiyonlar Ligi 6, Avrupa/Konferans Ligi'nde Beşiktaş ve Trabzonspor 3).

- **Eklenen: 0.** Pencerede eksik maç yok.
- Millî takımlar: İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya — sekizinin de resmî maçı ve Türkiye hazırlığı arandı. Pencerede maç yok (ESPN'de yalnızca Peru - Panama ve ABD - Jamaika hazırlıkları var; kapsam dışı).
- Kapsam dışı olduğu için eklenmeyenler: Avrupa Ligi/Konferans Ligi'nde kategorisi olmayan kulüpler, Serie A'da iki tarafı da Inter/Juventus/Milan/Napoli/Roma olmayan maçlar, Süper Lig'de dört kulüp dışı maçlar.

## Adım 3 — Saatler

Sorgu: `start_date > now() AND start_date < now() + interval '14 days' AND HH24:MI = '12:00'`. Placeholder sayısı: **1**.

| Maç                      | Placeholder (TR) | Durum                      |
| ------------------------ | ---------------- | -------------------------- |
| Eyüpspor - Galatasaray   | 2026-12-13 12:00 | Mükerrer kayıt, güncellenmedi |

- Gerçek saat **2026-12-12 19:00 TR**: ESPN (16:00 UTC) ve Sky Sports (4:00pm UK) aynı. O saatte kayıt zaten var (`ef52a09b-c85b-4459-a59c-1735adef6750`, 2026-11-27'de eklenmiş).
- Placeholder kayıt (`d23c01c9-1b84-492a-9fba-279e182926a6`, 2026-08-03'te eklenmiş) eski mükerrerdir. 12-12 19:00'a taşınsaydı aynı başlık ve saatle ikinci bir kopya oluşurdu; silme yasak olduğu için **dokunulmadı**. **Elle temizlik gerekir** (d23c01c9 kaydının silinmesi).
- 72 saat içinde netleşmemiş placeholder yok (kayıt ~106 saat uzakta), uyarı yok.

## Kaynaklar

| Kaynak            | Durum                                                       |
| ----------------- | ----------------------------------------------------------- |
| site.api.espn.com | Erişildi: skor, olaylar, fikstür (çoklu tarih aralığı 400 verdi, günlük sorguya geçildi) |
| skysports.com     | Erişildi: sonuç ve maç sayfaları, takım fikstürü            |
| espn.com          | Erişildi: takım fikstürü (Galatasaray)                      |
| flashscore.com / .com.tr | Erişildi (sonuç listesi); takım fikstür sayfası 404  |
| fotmob.com        | API 401/404, sayfa 200 ama kullanılmadı                     |
| livescore.com, bbc.co.uk | 404                                                  |
| uefa.com          | Bağlantı kurulamadı                                         |

## Migration

- `20261208230601_update_sampiyonlar_ligi_6_hafta_sonuclari.sql` — Şampiyonlar Ligi 6. hafta 8 maçın skoru ve olayları (tek dosya). `apply_migration` ile uygulandı.
- Adım 2 ve Adım 3 iş çıkarmadığı için fikstür/saat migration'ı oluşturulmadı.

## Kalan iş

- Skorsuz maç: yok.
- Pencerede placeholder saat: 1 (Eyüpspor - Galatasaray 12-13 12:00, mükerrer; elle silinmeli).
