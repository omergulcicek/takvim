# Haftalık Kontrol — 2026-11-29

Koşu: 02:05 TR. Dal: `claude/dazzling-babbage-hy3hdq` (platformun atadığı dal).

## Adım 1 — Sonuçlar

Sorgu: `NOT (title ~ '[0-9] - [0-9]') AND title LIKE '% - %' AND start_date + interval '3 hours' < now()`. Satır sayısı: **2**

| Maç                           | Başlangıç (TR)   |
| ----------------------------- | ---------------- |
| Manchester United - Brentford | 2026-11-28 18:00 |
| Real Madrid - Alavés          | 2026-11-28 23:00 |

Güncellenen:

- Manchester United 0 - 4 Brentford — skor ESPN ve Sky Sports'ta aynı. Goller yalnızca ESPN'den (Wilson 19', 32'; Ajer 82'; Schade 90+1'). Kırmızı kart yok.
- Real Madrid 1 - 2 Alavés — skor ESPN ve Sky Sports'ta aynı. Goller yalnızca ESPN'den (Mbappé 69'; T. Martínez 22'; Á. Pérez 61').
  - **Kart doğrulanamadı:** ESPN'de Bellingham 88' kırmızı kart görünüyor; ikinci kaynakta teyit edilemedi, kart satırı yazılmadı.

Atlanan: yok. Uygulama sonrası aynı sorgu 0 satır döndü.

## Adım 2 — Fikstür

Pencere 2026-11-29 → 2026-12-13. ESPN'den kontrol edilen: Premier Lig 35, La Liga 27, Süper Lig 22, Şampiyonlar Ligi 18, Avrupa Ligi 18, hazırlık 3 maç. Millî takımlar (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya) için resmî turnuva/eleme maçı yok; Uluslar Ligi ve Dünya Kupası eleme sorguları 0 maç döndü. Hazırlıklarda yalnızca Türkiye eklenir; Türkiye hazırlığı yok (İngiltere - Ukrayna hazırlığı kapsam dışı).

Eklenen (3):

- Arsenal - Bournemouth — 13 Aralık 17:00 (`premier-lig`)
- Crystal Palace - Manchester United — 13 Aralık 22:00, bitiş 23:55 (`premier-lig`)
- Real Madrid - Osasuna — 13 Aralık 23:00 (`la-liga`)

Not: üç maçın saati yalnızca ESPN'den; Sky Sports fikstür sayfaları Aralık 2026'yı göstermedi, ikinci kaynak bulunamadı.

Eklenmeyenler: kapsam dışı takımların lig maçları (ör. Brighton - Newcastle, Atlético - Betis, Deportivo - Athletic). PSV - Atlético (ŞL) ve Villarreal - Sabah (ŞL) kapsamı belirsiz olduğu için eklenmedi.

## Adım 3 — Saatler

Runbook sorgusu (`now()` → `now() + 14 gün`, 12:00 TR): **0 satır** (sorgu penceresi 13 Aralık ~02:00'de bitiyor).
Takvim penceresi (13 Aralık dahil) için ek kontrol: 3 placeholder.

| Maç                      | Durum                                                                                   |
| ------------------------ | --------------------------------------------------------------------------------------- |
| Fenerbahçe - Trabzonspor | Saat netleşmedi: ESPN 19:00, sporx 21:00 — kaynaklar çelişiyor, 12:00 kaldı             |
| Gaziantep FK - Beşiktaş  | Saat netleşmedi: ESPN'de maç listelenmedi                                               |
| Eyüpspor - Galatasaray   | 13 Aralık 12:00 kaydı, 12 Aralık 19:00'daki kaydın kopyası. Silme yasak; **elle silinmeli** |

Uyarı (72 saat içi): yok.

## Kaynaklar

| Kaynak               | Durum                                                                     |
| -------------------- | ------------------------------------------------------------------------- |
| site.api.espn.com    | Erişildi                                                                  |
| skysports.com        | Erişildi: sonuç sayfaları; fikstür sayfaları Aralık 2026 göstermedi       |
| fotmob.com           | Erişildi ama maç listesi boş                                              |
| bbc.co.uk            | Erişilemedi (WebFetch engelli)                                            |
| sporx.com            | Web aramasında tek sonuç (resmî değil)                                    |

## Migration

- `20261129021000_update_premier_lig_la_liga_28_kasim_sonuclari.sql` — iki maçın sonucu ve golleri. Uygulandı.
- `20261129021100_add_fikstur_12_13_aralik.sql` — 3 yeni fikstür. Uygulandı.
- Saat migration'ı: yok (netleşen saat yok).

## Kalan iş

- Skorsuz maç: yok.
- Pencere içinde placeholder: Fenerbahçe - Trabzonspor, Gaziantep FK - Beşiktaş (13 Aralık 12:00); Eyüpspor - Galatasaray kopya kaydı.
- Real Madrid - Alavés Bellingham kırmızı kartı doğrulanmayı bekliyor.
