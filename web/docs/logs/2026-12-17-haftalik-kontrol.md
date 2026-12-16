# Haftalık kontrol — 2026-12-17

Koşu: 02:04 TR (tetik 2026-12-16 23:03 UTC). `BUGUN` = 2026-12-17, pencere 2026-12-17 → 2026-12-31. Dal: `claude/dazzling-babbage-b6ryul` (platform atadı).

## Adım 1 — Sonuçlar

Sorgu: `NOT (title ~ '[0-9] - [0-9]') AND title LIKE '% - %' AND start_date + interval '3 hours' < now()`, alt sınır yok.

- Sonuç: **0 satır**. Geçmişte skorsuz maç yok; güncellenen yok, atlanan yok.

## Adım 2 — Fikstür

- Kaynak: site.api.espn.com, 17–31 Aralık için gün gün, ligler: tur.1, esp.1, eng.1, ita.1, uefa.champions, uefa.europa, uefa.europa.conf, uefa.nations, fifa.friendly, fifa.world, fifa.worldq.uefa, conmebol.america.
- Kontrol edilen: Süper Lig 9, La Liga 10, Premier Lig 30, Serie A (Inter/Juventus/Milan/Napoli/Roma çiftleri) 1 eşleşme, Avrupa kupaları (Red Star Belgrade - Trabzonspor) 1 maç. Takvim'deki pencere kayıtlarıyla başlık ve tarih bazında karşılaştırıldı.
- Millî takımlar: İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya — sekizi için de kontrol edildi; pencerede resmî veya Türkiye hazırlık maçı yok (tek hazırlık kaydı Katar - Suudi Arabistan, kapsam dışı ve iptal).
- Sonuç: **pencerede eksik maç yok**, eklenen yok.
- Eklenmeyenler (kapsam dışı): Getafe - Ajax, Brighton - Panathinaikos (Konferans Ligi; ilgili kategori kuralı yok), Serie A'da iki tarafı da kapsamda olmayan maçlar, kapsam dışı Süper Lig takımlarının maçları.

## Adım 3 — Saatler

Sorgu: pencerede, gelecekte, `12:00` (Europe/Istanbul) placeholder saatli maçlar.

- Placeholder sayısı: **0**. Netleşen yok, netleşmeyen yok, 72 saat uyarısı yok.

## Kaynaklar

- site.api.espn.com: erişildi (aralık parametresi 400 verdi, tek gün sorgusu çalıştı).
- fotmob.com: ana sayfa 200, API TURNSTILE engeli; livescore.com: 200 (veri çekilmedi). Karşılaştırma için Takvim'in mevcut kayıtları ve ESPN yeterli oldu; ekleme olmadığı için ikinci kaynak doğrulaması gerekmedi.

## Migration

- Yok. Üç adım da iş çıkarmadı, dosya oluşturulmadı.

## Kalan iş

- Hâlâ skorsuz maç: yok.
- Pencere içinde placeholder saat: yok.
