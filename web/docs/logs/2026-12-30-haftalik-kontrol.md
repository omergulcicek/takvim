# Haftalık kontrol — 2026-12-30

Koşu: 02:05 TR (otomatik). Dal: `claude/dazzling-babbage-lpvvc5` (platformun atadığı dal). Proje: `ieqzwanwsikryweutnvk`.

## Adım 1 — Sonuçlar

Sorgu çalıştırıldı: 1 skorsuz maç.

| Maç | Kickoff (TR) | Durum |
| --- | --- | --- |
| Tottenham - Brighton | 2026-12-29 22:30 | Güncellendi → `Tottenham 1 - 1 Brighton` |

- Skor ESPN, LiveScore ve Flashscore'da 1-1 (bitti). Goller: Marmoush 4', Kostoulas 33' (ESPN ve LiveScore dakikaları aynı). Kırmızı kart yok.
- Atlanan: yok. Not: Everton - Manchester City (23:15 TR) henüz sorgu eşiğinde değil (başlangıç + 3 saat > şimdi); sonraki koşuda kontrol edilir. ESPN'de 0-0 bitti görünüyor.

## Adım 2 — Fikstür

Pencere 2026-12-30 → 2027-01-13. ESPN'den eng.1, esp.1, ita.1, tur.1, uefa.champions, uefa.europa, uefa.nations, fifa.friendly, fifa.worldq.uefa, fifa.worldq.conmebol, fifa.world günlük tarandı (toplam 80 maç; kapsam içi karşılaştırma Takvim'deki 24 maçla yapıldı). Millî takım kapsamı sekiz takım için kontrol edildi (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya): pencerede maçları yok (fifa.friendly'de yalnızca Suudi Arabistan, Ürdün, Umman, BAE, Bosna-Hersek var, kapsam dışı). Süper Lig ve UEFA kupaları: ESPN'de pencerede maç yok (kış arası).

Pencerede eksik maç yok; Premier Lig (Big 6 + Newcastle), La Liga (Real Madrid, Barcelona) ve Serie A (Inter, Juventus, Milan, Napoli, Roma çiftleri) için tüm maçlar Takvim'de var.

Gözlem (değiştirilmedi, tek kaynak): ESPN, 30 Aralık Newcastle United - Nottingham Forest olarak ev sahibini Newcastle gösteriyor; Takvim'de `Nottingham Forest - Newcastle United`. İkinci kaynakla doğrulanamadığı için dokunulmadı.

## Adım 3 — Saatler

Sorgu çalıştırıldı: pencerede 12:00 placeholder saatli gelecek maç sayısı 0. Netleşen/netleşmeyen yok, uyarı yok.

## Kaynaklar

- site.api.espn.com: erişildi
- livescore.com: erişildi
- flashscore.com: erişildi
- fotmob.com: 403
- bbc.co.uk: 404
- skysports.com: 301 (yönlendirme, kullanılmadı)
- premierleague.com: 404

## Migration

- `20261230020500_update_premier_lig_tottenham_brighton_sonucu.sql` — Tottenham - Brighton sonucu ve gol dakikaları yazıldı (uygulandı, doğrulandı).
- Adım 2 ve 3 için iş çıkmadığından dosya oluşturulmadı.

## Kalan iş

- Skorsuz maç: Everton - Manchester City (kickoff + 3 saat henüz dolmadı; sonraki koşuda).
- Pencere içinde placeholder saat: yok.
