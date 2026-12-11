# Haftalık Kontrol — 2026-12-12

BUGUN = 2026-12-12 (Europe/Istanbul). Koşu 02:05 TR. Dal: `claude/dazzling-babbage-5n9brd` (platform atadı).

## Adım 1 — Sonuçlar

- Sorgu çalıştı: 1 skorsuz maç.
- `Elche - Sevilla` (11 Aralık 23:00 TR) → **güncellendi**: `Elche 0 - 0 Sevilla`, açıklama `NULL`.
  - ESPN (FT, 0-0) ve Flashscore (bitti, 0-0) aynı. ESPN olay listesinde yalnızca sarı kart var; gol ve kırmızı kart yok.
- Atlanan: yok.

## Adım 2 — Fikstür

- Pencere 12–26 Aralık. Kapsam: Süper Lig dört kulüp, La Liga, Premier Lig, Serie A (yalnızca Inter/Juventus/Milan/Napoli/Roma arası), UEFA turnuvaları (Şampiyonlar Ligi, Avrupa Ligi, Konferans Ligi) ve sekiz millî takım (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya; hazırlık yalnızca Türkiye).
- ESPN'den tur.1, esp.1, eng.1, ita.1, UEFA turnuvaları, hazırlık ve eleme takvimleri 15 gün için tarandı (157 maç, kapsam dışı ligler dahil); kapsam içi maçlar Takvim ile karşılaştırıldı.
- **Eklenen (7, Premier Lig, 26 Aralık):** Aston Villa - Leeds United 15:30, Everton - Sunderland 18:00, Fulham - Brighton 18:00, Ipswich - Brentford 18:00, Tottenham - Bournemouth 18:00, Hull City - Liverpool 20:30, Newcastle United - Manchester City 23:00 (TR). Saatler ESPN ve Flashscore'da aynı.
- Diğer kapsam içi maçlar zaten Takvim'de (La Liga, Süper Lig, Serie A Napoli - Milan ve Roma - Juventus, Konferans Ligi Kızılyıldız - Trabzonspor).
- Pencerede Şampiyonlar Ligi/Avrupa Ligi maçı yok. Sekiz millî takımın hiçbirinin pencerede maçı yok; sekizi de kontrol edildi.
- Eklenmeyenler: kapsam dışı takımlar (Championship, Serie A diğer maçlar, USA - Jamaika vb.).

## Adım 3 — Saatler

- Sorgu çalıştı: 12:00 placeholder sayısı **0**. Netleşen yok, netleşmeyen yok, uyarı yok.

## Kaynaklar

- site.api.espn.com: erişildi. espn.com: erişildi. flashscore.com: erişildi. skysports.com: erişildi.
- fotmob.com: `/api/matches` 404, `/matches` sayfası erişildi ama kullanılmadı. livescore.com: 404. sofascore.com: 403.

## Migration

- `20261212020500_update_la_liga_elche_sevilla_sonuc.sql` — Elche - Sevilla sonucu (0-0). Uygulandı.
- `20261212020600_add_premier_lig_26_aralik.sql` — 26 Aralık Premier Lig 7 maçı. Uygulandı, SELECT ile doğrulandı.
- Adım 3 için dosya yok (iş çıkmadı).

## Kalan iş

- Skorsuz geçmiş maç: yok.
- Pencere içinde placeholder saat: yok.
