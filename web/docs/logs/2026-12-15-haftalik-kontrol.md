# Haftalık kontrol — 2026-12-15

Koşu 02:05 TR. BUGUN = 2026-12-15, pencere 2026-12-15 → 2026-12-29. Dal: `claude/dazzling-babbage-633agb` (platformun atadığı dal).

## Adım 1 — Sonuçlar

Sorgu çalıştı: 3 skorsuz maç.

| Maç | Sonuç | Durum |
| --- | ----- | ----- |
| Gaziantep FK - Beşiktaş (14 Ara 20:00) | 1 - 3 | Güncellendi |
| Hull City - Tottenham (14 Ara 23:00) | 2 - 0 | Güncellendi |
| Espanyol - Celta Vigo (14 Ara 23:00) | 1 - 1 | Güncellendi |

- Skor ve bitiş ESPN, Livescore ve BBC'de aynı.
- Oh Hyeon-Gyu'nun ilk golü: ESPN 74', Livescore ve BBC 73'. 73' yazıldı (1 dk fark, sınır içinde).
- Aleix Febas kırmızı kartı (90+4', ikinci sarı): ESPN, Livescore ve BBC'de oyuncu adı aynı; yazıldı.
- Hull City: Kinský'nin kendi kalesine golü (10') Hull bloğunda; McBurnie 21' penaltı.
- Atlanan: yok. Doğrulanamayan kart: yok.

## Adım 2 — Fikstür

Pencere (15–29 Aralık) için ESPN günlük skorbordları tarandı: tur.1 (9 maç), eng.1 (23), esp.1 (10), ita.1 (10), uefa.champions (0), uefa.europa (0), uefa.nations (0), fifa.friendly (1, Katar - Suudi Arabistan, kapsam dışı), fifa.world (0), fifa.worldq.uefa (0), fifa.worldq.conmebol (0). Takvim'deki pencere maçlarıyla karşılaştırıldı.

- Millî takımlar: sekiz takımın tamamı (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya) kontrol edildi. Pencerede maçları yok.
- Süper Lig: dört kulüp (GS, FB, BJK, TS) maçlarının hepsi zaten Takvim'de.
- La Liga 10/10, Serie A (yalnızca Roma - Juventus kapsamda) zaten var.
- Premier Lig: 20 maç zaten var, **3 maç eksikti, eklendi** (29 Aralık):
  - Hull City - Leeds United 22:30
  - Tottenham - Brighton 22:30
  - Everton - Manchester City 23:15
  - Saatler ESPN ve Livescore'da aynı; `premier-lig` kategorisi, açıklama NULL.
- Eklenmeyen: yok.

## Adım 3 — Saatler

Sorgu çalıştı: pencerede 12:00 placeholder sayısı **0**. Netleştirilecek maç yok, 72 saat uyarısı yok.

## Kaynaklar

- site.api.espn.com: erişildi
- livescore.com (prod-public-api): erişildi
- bbc.co.uk: erişildi
- fotmob.com: 404/401 (API)
- flashscore.com.tr: yönlendirme, kullanılmadı
- sofascore.com: denenmedi (bilinen 403)

## Migration

- `20261215020600_update_14_aralik_sonuclari.sql` — 14 Aralık'ta biten üç maçın skoru ve gol listesi.
- `20261215020610_add_premier_lig_29_aralik.sql` — 29 Aralık Premier Lig üç maçı eklendi.
- Adım 3 için dosya yok (iş çıkmadı).
- Her ikisi `apply_migration` ile uygulandı ve SELECT ile doğrulandı.

## Kalan iş

- Skorsuz geçmiş maç: 0
- Pencere içinde placeholder saat: 0
