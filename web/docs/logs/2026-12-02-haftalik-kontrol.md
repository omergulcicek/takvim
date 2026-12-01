# Haftalık kontrol — 2026-12-02

Koşu 02:04 TR. `BUGUN` = 2026-12-02, pencere 2026-12-02 → 2026-12-16. Dal: `claude/dazzling-babbage-kb0h5x` (platform atadı).

## Adım 1 — Sonuçlar

Sorgu: 7 skorsuz maç (hepsi 29-30 Kasım). Hepsi güncellendi, atlanan yok.

| Maç | Skor | Not |
| --- | --- | --- |
| Everton - Liverpool | 1 - 1 | Frimpong kendi kalesine (Everton bloğunda) |
| Sunderland - Tottenham | 0 - 2 | Meunier 12' kırmızı kart (ESPN + BBC ile doğrulandı) |
| Deportivo A Coruña - Barcelona | 1 - 5 | |
| Fenerbahçe - Erzurumspor FK | 3 - 0 | |
| Arsenal - Manchester City | 2 - 2 | |
| Göztepe - Trabzonspor | 0 - 1 | |
| Beşiktaş - Galatasaray | 1 - 1 | |

Skor ve FT: ESPN + BBC, yedi maçta da aynı. Gol dakikaları ESPN. Düzeltme sonrası sorgu yeniden çalıştırıldı: 0 skorsuz maç.

## Adım 2 — Fikstür

Pencerede ESPN'den 12 lig/turnuvada (Premier Lig, La Liga, Süper Lig, Serie A, Şampiyonlar Ligi, Avrupa Ligi, Konferans Ligi, millî takım hazırlık vb.) 150 civarı maç listelendi; kapsam içi takımların maçları (yaklaşık 45) Takvim ile karşılaştırıldı.

- Eklenen: `Hull City - Tottenham` (14 Aralık 23:00, `premier-lig`), `Napoli - Milan` (13 Aralık 22:45, `serie-a`). Saatler ESPN + BBC'de aynı.
- Millî takımlar: sekiz takım (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya) kontrol edildi. Pencerede yalnızca İngiltere - Ukrayna hazırlık maçı var; hazırlık yalnızca Türkiye için eklendiğinden eklenmedi. Resmî turnuva/eleme maçı yok.
- Eklenmeyen: kapsam dışı takımların lig maçları (ör. Hull - Forest, Aston Villa - Everton, Lazio - Roma).
- **Yinelenen kayıt (uyarı):** `Eyüpspor - Galatasaray` iki kez var: 12 Aralık 19:00 (11-27'de eklenmiş, doğru) ve 13 Aralık 12:00 (Ağustos'tan kalma placeholder). Silme yasak olduğu için dokunulmadı; elle silinmesi gerekir.

## Adım 3 — Saatler

Sorgu: pencerede 3 placeholder.

- `Fenerbahçe - Trabzonspor` → 13 Aralık 19:00 (ESPN 19:00, BBC 16:00 UK).
- `Gaziantep FK - Beşiktaş` → 14 Aralık 20:00 (ESPN 20:00, BBC 17:00 UK); tarih de 13'ünden 14'üne taşındı.
- `Eyüpspor - Galatasaray` 13 Aralık 12:00: netleşmedi, çünkü yinelenen kayıt (bkz. Adım 2). 72 saat içinde değil, uyarı gerekmiyor.

## Kaynaklar

| Kaynak | Durum |
| --- | --- |
| site.api.espn.com | erişildi |
| bbc.co.uk | erişildi |
| fotmob.com | 404/308 (kullanılmadı) |
| flashscore, livescore | erişildi, ayrıştırılmadı |
| sofascore.com | denenmedi (bilinen 403) |

## Migration

- `20261202020500_update_haftalik_sonuclar_29_30_kasim.sql` — 7 maçın sonucu ve gol listesi.
- `20261202020600_add_fikstur_hull_tottenham_napoli_milan.sql` — 2 eksik maç.
- `20261202020700_update_super_lig_saat_netlesme_13_14_aralik.sql` — 2 placeholder saat netleşti.

Üçü de `apply_migration` ile uygulandı.

## Kalan iş

- Skorsuz maç: yok.
- Pencerede placeholder: `Eyüpspor - Galatasaray` 13 Aralık 12:00 (yinelenen kayıt, elle silinmeli).
