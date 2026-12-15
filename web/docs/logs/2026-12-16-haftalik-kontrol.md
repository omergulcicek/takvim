# Haftalık kontrol — 2026-12-16 (BUGUN, Europe/Istanbul)

Koşu 02:03 TR. Dal: `claude/dazzling-babbage-vl818t` (platform atadı). Pencere: 2026-12-16 → 2026-12-30.

## Adım 1 — Sonuçlar
Sorgu çalıştırıldı: skorsuz geçmiş maç sayısı **0**. Güncellenen yok, atlanan yok.

## Adım 2 — Fikstür
Sorgu ve kaynak taraması çalıştırıldı. Kontrol edilen: ESPN'de tur.1, eng.1, esp.1, ita.1, uefa.champions, uefa.europa, uefa.europa.conf, fifa.friendly, uefa.nations, fifa.world, conmebol.america (16–30 Aralık, günlük). Takvim'de 37 maç vardı.
- Eklenen (7, Premier Lig, 30 Aralık): Coventry City - Brentford, Crystal Palace - Bournemouth, Fulham - Arsenal, Manchester United - Sunderland, Newcastle United - Nottingham Forest (22:30 TR); Aston Villa - Liverpool, Ipswich - Chelsea (23:15 TR). Saatler ESPN ve Sky Sports'ta uyuşuyor.
- Diğer tüm kapsam içi maçlar zaten Takvim'de (Süper Lig, La Liga, Premier Lig, Serie A Roma-Juventus, Trabzonspor-Kızılyıldız).
- Millî takımlar (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya — sekizi de kontrol edildi): pencerede maç yok (tek hazırlık Katar-Suudi Arabistan, kapsam dışı).
- Eklenmeyen: kapsam dışı takımların maçları (ör. Napoli-Atalanta, Inter-Lecce, Milan-Como, diğer Süper Lig kulüpleri).

## Adım 3 — Saatler
Sorgu çalıştırıldı: pencerede 12:00 placeholder sayısı **0**. Netleşen yok, uyarı yok.

## Kaynaklar
- site.api.espn.com: erişildi (çoklu gün aralığı 400 verdi; tek tek gün sorgulandı)
- skysports.com: erişildi; livescore.com: erişildi; premierleague.com: erişildi
- fotmob.com: 403/404; bbc.co.uk: 404; flashscore.com: 200 (kullanılmadı)

## Migration
`20261216020500_add_premier_lig_30_aralik.sql` — 30 Aralık Premier Lig 7 maçı eklendi (apply_migration ile `add_premier_lig_30_aralik` adıyla uygulandı, doğrulandı).

## Kalan iş
Skorsuz maç yok; pencere içinde placeholder saat yok.
