# Haftalık Kontrol — 2026-12-04

Koşu: 02:03 TR. `BUGUN` = 2026-12-04, pencere 2026-12-04 → 2026-12-18. Dal: `claude/dazzling-babbage-s4ibnj` (platformun atadığı dal).

## Adım 1 — Sonuçlar

Sorgu: `NOT (title ~ '[0-9] - [0-9]') AND title LIKE '% - %' AND start_date + interval '3 hours' < now()`, alt sınır yok. Satır sayısı: **1**

| Maç                | Başlangıç (TR)   |
| ------------------ | ---------------- |
| Tottenham - Fulham | 2026-12-03 23:00 |

- Güncellendi: **Tottenham 1 - 1 Fulham**. FT ve skor ESPN ile Livescore'da aynı. Gol dakikaları (Bergvall 60', Muniz 21') ESPN'den; kırmızı kart yok (ESPN yalnızca sarı kart listeliyor). Livescore sayfasında yalnızca Bergvall adı görüldü; dakikalar tek kaynaktan alınabildiği için sorun sayılmadı.
- Atlanan: yok.
- Uygulama sonrası aynı sorgu: 0 satır.

## Adım 2 — Fikstür

Pencere ESPN'den gün gün tarandı: Süper Lig, Premier Lig, La Liga, Serie A, Şampiyonlar Ligi, Avrupa Ligi, millî takım hazırlık (fifa.friendly) ve Uluslar Ligi. Kapsam içi yaklaşık 50 maç Takvim ile karşılaştırıldı. Millî takımlar: İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya için kontrol yapıldı; pencerede bu sekiz takımın maçı yok (ESPN'de yalnızca Panama-Peru ve ABD-Jamaika hazırlıkları var, kapsam dışı).

Eklenen: **yok.**

Eklenmeyen (neden):

- **Kasımpaşa - Fenerbahçe** (Süper Lig): ESPN 2026-12-18 20:00 TR veriyor. Sporx'in iki sayfası çelişiyor (18 Aralık 20:00 ve 20 Aralık 21:00), tarih bile netleşmedi. Bilgi uydurulmaz kuralı gereği eklenmedi. Sonraki koşuda yeniden kontrol edilecek.
- Avrupa Ligi, Sunderland - Milan ve Juventus - Hapoel Be'er Sheva: Milan ve Juventus için kulüp kategorisi yok, Avrupa Ligi kategorisi yok. Kapsam dışı.
- Diğer kapsam dışı takım maçları (örn. Fulham - Everton, Roma - Lazio, Real Betis - Atlético) eklenmedi.

Uyarı (veri kalitesi, silme yapılmadı): `Eyüpspor - Galatasaray` Takvim'de iki kez var: 2026-12-12 19:00 (doğru, ESPN ile aynı) ve 2026-12-13 12:00 (placeholder, mükerrer). Mükerrer satırın elle silinmesi gerekiyor.

## Adım 3 — Saatler

Sorgu çalıştırıldı. Placeholder sayısı: **1**

| Maç                    | Saat             | Sonuç                                                                                                  |
| ---------------------- | ---------------- | ------------------------------------------------------------------------------------------------------ |
| Eyüpspor - Galatasaray | 2026-12-13 12:00 | Saat netleşmedi: ESPN maçı 12-12 19:00'da gösteriyor, bu satır mükerrer. Güncellenmedi, 72 saatten uzak. |

Uyarı (72 saat içinde): yok.

## Kaynaklar

| Kaynak            | Durum                                          |
| ----------------- | ---------------------------------------------- |
| site.api.espn.com | Erişildi (aralıklı tarih 400; günlük sorgu çalıştı) |
| livescore.com     | Erişildi (Premier Lig sayfası; Süper Lig fikstürü 404) |
| fotmob.com        | 401 / 404                                      |
| flashscore.com    | Erişildi (takım sayfası 404)                   |
| bbc.co.uk         | Erişilemedi                                    |
| sporx.com (arama) | Erişildi, Kasımpaşa - Fenerbahçe için çelişkili |

## Migration

- `20261204020500_update_premier_lig_tottenham_fulham_sonuc.sql` — Tottenham - Fulham sonucu ve goller. `apply_migration` ile uygulandı.
- Fikstür ve saat migration'ı yok (iş çıkmadı).

## Kalan iş

- Skorsuz maç: yok.
- Pencerede eksik maç: Kasımpaşa - Fenerbahçe (tarih/saat çelişkili).
- Pencere içi placeholder saat: Eyüpspor - Galatasaray 2026-12-13 12:00 (mükerrer satır, elle silinmeli).
