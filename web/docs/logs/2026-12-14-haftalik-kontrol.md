# Haftalık kontrol — 2026-12-14

Koşu 02:05 TR. Dal: `claude/dazzling-babbage-yq003t` (platform atadı).

## Adım 1 — Sonuçlar

Sorgu çalıştı: 11 skorsuz maç (hepsi 13 Aralık). ESPN ve FotMob'da skor/FT aynı; goller ve kartlar iki kaynakta eşleşti. 11'i de güncellendi, atlanan yok.

- Atlético Madrid 2 - 2 Valencia (Hugo Duro kırmızı kart, iki kaynakta aynı)
- Arsenal 4 - 1 Bournemouth
- Sunderland 2 - 2 Nottingham Forest
- Brighton 2 - 1 Everton
- Deportivo A Coruña 1 - 1 Athletic Club (Villares kendi kalesine)
- Fenerbahçe 3 - 1 Trabzonspor
- Coventry City 0 - 6 Aston Villa
- Real Sociedad 2 - 0 Getafe (Davinchi kırmızı kart, iki kaynakta aynı)
- Crystal Palace 2 - 1 Manchester United
- Napoli 1 - 1 Milan
- Real Madrid 5 - 0 Osasuna

Uygulama sonrası aynı sorgu: 0 satır.

## Adım 2 — Fikstür

Pencere 2026-12-14 → 2026-12-28. ESPN scoreboard (eng.1, esp.1, tur.1, ita.1, uefa.champions, uefa.europa, uefa.europa.conf) ile Takvim karşılaştırıldı. Kapsam içi ~45 maç kontrol edildi (PL 20, La Liga 11, Süper Lig 4 kulüp 6, Serie A Roma - Juventus, Konferans Ligi Trabzonspor). Pencerede eksik maç yok.

Millî takımlar: sekiz takım (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya) için ESPN fifa.friendly, fifa.world, uefa.nations kontrol edildi; pencerede maçları yok (yalnızca Suudi Arabistan - Katar, kapsam dışı ve iptal). Eklenen: yok.

## Adım 3 — Saatler

Sorgu çalıştı: penceredeki 12:00 placeholder sayısı 0. Netleşen/netleşmeyen/uyarı: yok.

## Kaynaklar

- site.api.espn.com: erişildi
- fotmob.com (`/api/data/matches`, maç sayfası): erişildi
- fotmob.com `/api/matchDetails`: 401/404 (maç sayfasından alındı)
- Diğer kaynaklar bu koşuda gerekmedi.

## Migration

- `20261214020500_update_haftasonu_sonuclari_20261213.sql` — 13 Aralık'taki 11 maçın skor ve olayları. `apply_migration` ile uygulandı.
- Adım 2 ve Adım 3 için iş çıkmadığından dosya oluşturulmadı.

## Kalan iş

- Skorsuz geçmiş maç: 0
- Pencere içi placeholder saat: 0
