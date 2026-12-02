# Haftalık kontrol — 2026-12-03

BUGUN = 2026-12-03 (Europe/Istanbul; koşu 02:0x TR). Pencere: 2026-12-03 → 2026-12-17. Dal: `claude/dazzling-babbage-wo21wd` (platform atadı).

## Adım 1 — Sonuçlar

Sorgu çalıştı: 7 skorsuz maç (hepsi 2 Aralık, FT). İkişer kaynakta (ESPN + livescore) skor ve FT doğrulandı; gol dakikaları ESPN. Kırmızı kart yok. 7 maç güncellendi, atlanan yok.

- Real Sociedad 0 - 4 Real Madrid
- Barcelona 2 - 1 Atlético Madrid
- Chelsea 2 - 1 Crystal Palace
- Liverpool 2 - 1 Sunderland
- Manchester City 2 - 0 Leeds United
- Brentford 1 - 1 Arsenal
- Newcastle United 2 - 1 Manchester United

## Adım 2 — Fikstür

Kontrol: ESPN günlük skorbordları (esp.1, eng.1, tur.1, ita.1, UCL, Europa, Konferans, hazırlık) 03–17 Aralık, DB ile karşılaştırıldı; kapsam içi ~55 maç kontrol edildi. Millî takımlar: sekiz takım (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya) için pencerede resmî/hazırlık maçı bulunmadı (fifa.friendly yalnızca Panama–Peru, Jamaika–ABD; kapsam dışı).

- Eklenen: Red Star Belgrade - Trabzonspor, 17 Aralık 23:00 TR (Konferans Ligi 6. hafta); ESPN + livescore aynı.
- Eklenmeyen: Atlético Madrid'in büyük olmayan rakiplerle maçları (Betis, Valencia, PSV) ve diğer kapsam dışı kulüp maçları.

## Adım 3 — Saatler

Sorgu çalıştı: 1 placeholder. `Eyüpspor - Galatasaray` 13 Aralık 12:00. ESPN ve livescore maçı 12 Aralık 19:00 gösteriyor; bu saatte aynı maç zaten kayıtlı (`ef52a09b…`). Placeholder satırı mükerrer görünüyor; silme yasak olduğundan dokunulmadı, saat güncellenmedi (güncellemek ikinci bir kopya üretirdi). 72 saatten yakın placeholder yok, uyarı yok.

## Kaynaklar

- site.api.espn.com: erişildi (tarih aralığı parametresi 400 verdi, günlük çekildi)
- prod-public-api.livescore.com: erişildi
- fotmob.com: 401
- flashscore.com: erişim denenmedi (livescore yeterli oldu)

## Migration

- `20261203020100_update_haftaici_12_02_sonuclari.sql` — 2 Aralık'taki 7 maçın skor ve golleri.
- `20261203020200_add_konferans_ligi_trabzonspor_kizilyildiz.sql` — Red Star Belgrade - Trabzonspor eklendi.

## Kalan iş

- Skorsuz geçmiş maç: yok.
- Pencere içi placeholder: Eyüpspor - Galatasaray (13 Aralık 12:00) mükerrer satır; elle silinmesi önerilir.
