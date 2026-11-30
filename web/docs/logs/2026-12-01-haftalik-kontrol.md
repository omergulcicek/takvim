# Haftalık kontrol — 2026-12-01 (Koşu 02:04 TR)

Sonuç: KISMİ. Dal: `claude/dazzling-babbage-3m7oph`. Migration yazılmadı, veri değişmedi.

## Adım 1 — Sonuçlar
Sorgu çalıştı: 7 skorsuz maç.
- Everton - Liverpool (29 Kas 15:00) — ESPN: 1-1 FT
- Sunderland - Tottenham (29 Kas 17:05) — ESPN: 0-2 FT
- Deportivo A Coruña - Barcelona (29 Kas 18:15) — ESPN: 1-5 FT
- Fenerbahçe - Erzurumspor FK (29 Kas 19:00) — ESPN: 3-0 FT
- Arsenal - Manchester City (29 Kas 19:30) — ESPN: 2-2 FT
- Göztepe - Trabzonspor (30 Kas 19:00) — ESPN: 0-1 FT
- Beşiktaş - Galatasaray (30 Kas 21:00) — ESPN: 1-1 FT

Güncellenen: 0. Atlanan: 7. Neden: kural en az iki kaynakta aynı skor ve FT ister; yalnızca ESPN okunabildi. İkinci kaynak (fotmob API) sorgusu koşu ortamında izin sınıflandırıcısı tarafından reddedildi, aynı yol tekrar denenmedi. Gol dakikaları ve oyuncular hiç doğrulanmadı. Bilgi uydurulmadı.

## Adım 2 — Fikstür
Pencere 2026-12-01 → 2026-12-15. Takvim'de pencerede 41 maç var (sorgu çalıştı). Kaynaklarla karşılaştırma yapılmadı: yalnızca ESPN erişilebildi ve sekiz millî takım dahil kapsam taraması tamamlanmadı. Eklenen: 0. "Pencerede eksik maç yok" denemez; kontrol tamamlanmadı.

## Adım 3 — Saatler
Sorgu çalıştı: 3 placeholder (12:00), hepsi 13 Aralık, 72 saatten uzak, uyarı yok.
- Eyüpspor - Galatasaray
- Fenerbahçe - Trabzonspor
- Gaziantep FK - Beşiktaş

Netleşen: 0 (saat iki kaynakta doğrulanamadı, saat netleşmedi).
Not: Eyüpspor - Galatasaray için 12 Aralık 19:00 ve 13 Aralık 12:00 olmak üzere iki kayıt var; olası mükerrer, doğrulanmadığı için dokunulmadı.

## Kaynaklar
- site.api.espn.com: erişildi
- fotmob.com: izin reddi (sınıflandırıcı), kullanılamadı; ana sayfa/diğer yol 404/308
- livescore.com: 200 döndü, ayrıştırılmadı
- flashscore.com: 200 döndü, ayrıştırılmadı
- sofascore.com: 403
- bbc.com: proxy 403

## Migration
Yok.

## Kalan iş
- 7 skorsuz maç (yukarıdaki liste; ESPN skorları ikinci kaynakla doğrulanmalı).
- Adım 2 pencere taraması baştan.
- 13 Aralık için 3 placeholder saat.
