# Haftalık Kontrol — 2026-12-06

## Koşu 02:03 TR

Dal: `claude/dazzling-babbage-pqv0g1` (platformun atadığı dal). Pencere: 2026-12-06 → 2026-12-20.

## Adım 1 — Sonuçlar

Sorgu: `NOT (title ~ '[0-9] - [0-9]') AND title LIKE '% - %' AND start_date + interval '3 hours' < now()`. Satır sayısı: **5**.

| Maç                                | Başlangıç (TR)   | Sonuç                                        |
| ---------------------------------- | ---------------- | -------------------------------------------- |
| Chelsea - Liverpool                | 2026-12-05 15:30 | Güncellendi: 3 - 0 (ESPN + BBC)              |
| Manchester United - Coventry City  | 2026-12-05 18:00 | Güncellendi: 3 - 1 (ESPN + BBC)              |
| Başakşehir - Fenerbahçe            | 2026-12-05 19:00 | Güncellendi: 2 - 2 (ESPN + Livescore)        |
| Brentford - Manchester City        | 2026-12-05 23:00 | Güncellendi: 1 - 1 (ESPN + BBC)              |
| Barcelona - Celta Vigo             | 2026-12-05 23:00 | Güncellendi: 4 - 1 (ESPN + BBC)              |

- Gol dakikaları ESPN'den; BBC ile çapraz kontrol edilebilenler (Haaland 45', Greenwood 56', Swedberg 89', Rudoni 53') aynı.
- Kırmızı kart: Bradley Barcola 60' (Liverpool) — ESPN ve BBC'de aynı oyuncu/dakika, yazıldı.
- Atlanan: yok. Kart doğrulanamadı satırı: yok.
- Not: Škriniar kendi kalesine golü (Başakşehir bloğu) yalnızca ESPN'de; gol olayı olarak tek kaynak kabul edildi.
- Uygulama sonrası aynı sorgu 0 satır.

## Adım 2 — Fikstür

Kontrol: Süper Lig dört kulüp, Premier Lig, La Liga, Serie A (beşli filtre), Şampiyonlar Ligi, Avrupa/Konferans Ligi (dört Türk kulüp) ve sekiz millî takım (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya) için 14 günlük pencere. ESPN'de ~170 maç tarandı, 15 gün/6 lig.

- Eklenen: **38 maç**, 41 kategori bağı (14 Premier Lig, 21 La Liga, 3 Şampiyonlar Ligi + La Liga kulübü).
- Süper Lig, Serie A (Napoli-Milan, Roma-Juventus zaten vardı), Türk kulüplerinin UCL/Avrupa maçları: eksik yok.
- Millî takım: pencerede resmî veya hazırlık maçı yok (ESPN'de aralık ayında maç görünmedi); eklenen yok.
- Eklenmeyen: Avrupa Ligi 10 Aralık'ta Premier Lig/La Liga kulüplerinin maçları (Jagiellonia-Crystal Palace, Bournemouth-Plzen, Celta Vigo-Marseille, Real Sociedad-Torreense vb.) — kuralda Avrupa Ligi için lig kategorisi tanımlı değil, DB'de önceki örnek yok; atlandı. UCL'de kapsam dışı takımlar (Viking-Feyenoord, Lens-Bodø/Glimt, Stuttgart-Lille, Slovan-Shakhtar) eklenmedi.

## Adım 3 — Saatler

Sorgu: pencerede (BUGÜN → +14 gün, 2026-12-20 dahil) 12:00 TR placeholder. Sayı: **3**.

| Maç                         | Tarih            | Durum                                                                 |
| --------------------------- | ---------------- | --------------------------------------------------------------------- |
| Beşiktaş - Ç. Rizespor      | 2026-12-20 12:00 | Netleşti: 19:00 TR (ESPN 19:00, BBC 16:00 UTC). Güncellendi.         |
| Trabzonspor - Kocaelispor   | 2026-12-20 12:00 | **Saat netleşmedi** — ESPN ve BBC'de henüz maç görünmüyor.            |
| Eyüpspor - Galatasaray      | 2026-12-13 12:00 | **Mükerrer kayıt şüphesi**: aynı maç 2026-12-12 19:00 olarak zaten var (ESPN 12-12 19:00). Silme yasak, dokunulmadı; elle temizlenmeli. |

Uyarı (72 saat içi netleşmemiş): yok.

## Kaynaklar

| Kaynak                | Durum                                   |
| --------------------- | --------------------------------------- |
| site.api.espn.com     | Erişildi (sonuç, fikstür, kart)         |
| bbc.co.uk             | Erişildi (sonuç, kart, saat)            |
| livescore.com         | Erişildi (sonuç; gelecek tarih boş)     |
| flashscore.com / .tr  | Erişildi (ana sayfa; kullanılmadı)      |
| fotmob.com            | Ana sayfa 200, API 401/404              |
| sofascore.com         | 403                                     |
| fanatik.com.tr        | Alan adı çözümlenemedi / erişilemedi    |

## Migration

- `20261206020300_update_5_aralik_sonuclari.sql` — 5 Aralık sonuçları ve goller.
- `20261206020400_update_besiktas_rizespor_saat.sql` — Beşiktaş-Rizespor saati 19:00.
- `20261206020500_add_fikstur_6_20_aralik.sql` — 38 eksik Premier Lig/La Liga/UCL maçı.

Üçü de `apply_migration` ile uygulandı.

## Kalan iş

- Skorsuz maç: yok.
- Pencere içinde placeholder: Trabzonspor - Kocaelispor (12-20), Eyüpspor - Galatasaray 12-13 (mükerrer şüphesi).
- Avrupa Ligi'nde Premier Lig/La Liga kulüpleri için kategori kararı bekliyor.
