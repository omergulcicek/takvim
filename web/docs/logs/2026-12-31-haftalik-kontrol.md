# Haftalık Kontrol — 2026-12-31

Koşu: 02:03 TR. Dal: `claude/dazzling-babbage-7a2gtl` (platform atamalı).

## Adım 1 — Sonuçlar
- Sorgu sonucu: **4** skorsuz maç (Everton - Manchester City, Nottingham Forest - Newcastle United, Fulham - Arsenal, Manchester United - Sunderland).
- Güncellenen: 4 (skor ESPN API + Flashscore + Sky Sports; Dan Burn kırmızı kartı ESPN + Sky Sports ile doğrulandı; gol dakikaları Sky Sports ile uyumlu).
- Atlanan: yok. Kart doğrulanamadı: yok.
- Not: DB'de "Nottingham Forest - Newcastle United" (Forest ev) yazıyordu; üç kaynak Newcastle United'ı ev sahibi gösterdiği için başlık `Newcastle United 2 - 2 Nottingham Forest` yapıldı.
- Sonrası: aynı sorgu 0 satır.

## Adım 2 — Fikstür
- Pencere 2026-12-31 → 2027-01-14. ESPN taraması: Premier Lig (20 maç), La Liga (20), Serie A (30), Süper Lig (0), UCL/UEL/Konferans (0), millî takım (Uluslar Ligi, eleme, Dünya Kupası: 0; hazırlık: 3 maç, Türkiye yok). Süper Lig Flashscore'a göre 15 Ocak'ta yeniden başlıyor (pencere dışı).
- Sekiz millî takım (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya) kontrol edildi: pencerede maç yok.
- Takvim'de pencerede 17 maç var; kapsam içi tüm maçlar mevcut. Eklenen: **yok** — pencerede eksik maç yok.
- **Uyarı (değiştirilmedi):** 5 maçta ev/deplasman sırası ESPN ve Flashscore'dan farklı: `Chelsea - Crystal Palace` (kaynak: Crystal Palace - Chelsea), `Tottenham - Fulham` (Fulham - Tottenham), `Manchester City - Leeds United` (Leeds United - Manchester City), `Levante - Real Madrid` (Real Madrid - Levante), `Milan - Roma` (Roma - Milan). Runbook fikstür düzeltmesini kapsamadığı için dokunulmadı; kontrol edilmeli.

## Adım 3 — Saatler
- Sorgu sonucu: **0** placeholder (12:00) saat. Netleşen/netleşmeyen/uyarı yok.

## Kaynaklar
- site.api.espn.com: erişildi. espn.com: erişildi. flashscore.com: erişildi (feed API global.flashscore.ninja 403). skysports.com: erişildi. fotmob.com: sayfa 200 ama ayrıştırılamadı, API 403/404. flashscore Süper Lig: erişildi.

## Migration
- `20261231020500_update_premier_lig_sonuclari.sql` — 4 Premier Lig maçının skor ve gol listesi (apply_migration ile uygulandı).

## Kalan iş
- Skorsuz maç: 0. Pencere içi placeholder saat: 0. Açık: yukarıdaki 5 ev/deplasman uyarısı.
