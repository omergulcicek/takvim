# Fikstür kontrolü — 2026-12-27

Koşu 02:03 TR. Dal: `claude/dazzling-babbage-ik9muw` (platform atadı). `main` ile merge: güncel.

## Adım 1 — Sonuçlar

Sorgu: skorsuz, geçmiş maçlar → **3 satır**.

| Maç | Skor | Not |
| --- | --- | --- |
| Tottenham - Bournemouth (26 Ara 18:00) | 1 - 0 | ESPN + livescore + BBC |
| Hull City - Liverpool (26 Ara 20:30) | 1 - 1 | ESPN + livescore |
| Newcastle United - Manchester City (26 Ara 23:00) | 1 - 2 | ESPN + livescore |

Üçü de güncellendi. Gol dakikaları ESPN'den (tek kaynak, çelişki yok). Kırmızı kart yok. Atlanan yok.

## Adım 2 — Fikstür (27 Ara → 10 Oca)

Kontrol: Premier Lig, La Liga, Serie A, Süper Lig, Şampiyonlar Ligi, Avrupa Ligi, ve sekiz millî takım (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya) için ESPN günlük tarama; Takvim'deki 25 maç ile karşılaştırıldı.

Eklenen (ESPN + BBC'de saat aynı):
- Inter - Juventus — 10 Oca 22:45 TR (`serie-a`)
- Osasuna - Barcelona — 10 Oca 23:00 TR (`la-liga`)

Eklenmeyen: kapsam dışı Premier Lig/La Liga/Serie A maçları (büyük kulüp içermeyen). Süper Lig, UCL/UEL ve kapsamdaki millî takım maçı pencerede bulunmadı (ESPN boş; Süper Lig için ikinci kaynak doğrulaması yapılamadı).

**Dikkat — ev/deplasman sırası farkı (düzeltilmedi, ESPN + BBC'ye göre Takvim'de ters):**
Newcastle United - Nottingham Forest (30 Ara; Takvim: Forest - Newcastle), Crystal Palace - Chelsea (6 Oca), Fulham - Tottenham (6 Oca), Leeds United - Manchester City (6 Oca), Roma - Milan (9 Oca), Real Madrid - Levante (9 Oca). Saatler doğru. Bu runbook kapsamı dışı olduğundan değiştirilmedi; onay gerekir.

## Adım 3 — Saatler

Sorgu: pencere içinde 12:00 placeholder → **0 satır**. Netleşmeyen ve uyarı yok.

## Kaynaklar

ESPN API (erişildi), livescore (erişildi), BBC (erişildi), footballwebpages (403), fotmob (403, Turnstile), WebFetch aracı ESPN/fotmob için 403 verdi, curl ile erişildi.

## Migration

- `20261227020000_update_premier_lig_26_aralik_sonuclari.sql` — 3 Premier Lig sonucu.
- `20261227020100_add_inter_juventus_osasuna_barcelona.sql` — 2 yeni maç.

Her ikisi `apply_migration` ile uygulandı, SELECT ile doğrulandı.

## Kalan iş

- Skorsuz maç: yok. Pencerede placeholder saat: yok.
- Yukarıdaki 6 maçın ev/deplasman sırası kararı.
