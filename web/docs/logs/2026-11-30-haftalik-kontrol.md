# Haftalık kontrol — 2026-11-30

Koşu 02:05 TR. `BUGUN` = 2026-11-30 (Europe/Istanbul; UTC'de hâlâ 29 Kasım). Pencere: 2026-11-30 → 2026-12-14. Dal: `claude/dazzling-babbage-s0ruvx` (platformun atadığı dal).

## Adım 1 — Sonuçlar

Sorgu çalıştı: **5 skorsuz maç** (hepsi 29 Kasım).

| Maç | ESPN | İkinci kaynak |
| --- | --- | --- |
| Everton - Liverpool | FT 1 - 1 | yok |
| Sunderland - Tottenham | FT 0 - 2 | yok |
| Deportivo A Coruña - Barcelona | FT 1 - 5 | yok |
| Arsenal - Manchester City | FT 2 - 2 | yok |
| Fenerbahçe - Erzurumspor FK | ESPN'de bulunamadı | yok |

- Güncellenen: 0.
- Atlanan: 5. Neden: skor/FT iki bağımsız kaynakta doğrulanamadı. Fotmob isteği ortam tarafından reddedildi, BBC WebFetch ile açılmadı, WebSearch bu maçları döndürmedi. Bilgi uydurulmadı.
- Not (yalnızca ESPN, yazılmadı): Sunderland'den Meunier 12' kırmızı kart; kart doğrulanamadı.

## Adım 2 — Fikstür

Sekiz millî takım dahil tüm kapsam tarandı: ESPN'de Süper Lig, Premier Lig, La Liga, UCL, Avrupa Ligi, Konferans Ligi, millî takım hazırlık (England - Ukraine 5 Aralık, Peru - Panama, ABD - Jamaika: Türkiye değil, eklenmez; resmî turnuva/eleme maçı pencerede yok). Pencerede kapsam içi ~60 maç kontrol edildi, hepsi Takvim'de var; saatler eşleşiyor.

- Eklenmeyen: **Hull City - Tottenham**. ESPN 14 Aralık 20:00 UTC (23:00 TR) diyor; başka kaynaklar 12 Aralık 16:00 TR diyor. Kaynaklar çelişiyor, tarih netleşmediği için eklenmedi.
- Uyarı: Takvim'de `Eyüpspor - Galatasaray` iki kez var (12 Ara 19:00 ve 13 Ara 12:00 placeholder). ESPN yalnızca 12 Aralık 19:00 TR'yi gösteriyor. Silme yasak olduğundan dokunulmadı; 13 Ara kaydı elle temizlenmeli.

## Adım 3 — Saatler

Sorgu çalıştı: **3 placeholder** (hepsi 13 Aralık 12:00, 72 saatten uzak, uyarı yok).

| Maç | Durum |
| --- | --- |
| Fenerbahçe - Trabzonspor | Saat netleşmedi. ESPN: 13 Ara 19:00 TR; ikinci kaynak yok |
| Gaziantep FK - Beşiktaş | Saat netleşmedi. ESPN: 14 Ara 20:00 TR (tarih de 13 Ara'dan farklı); ikinci kaynak yok |
| Eyüpspor - Galatasaray (yinelenen) | Yukarıdaki yinelenen kayıt |

## Kaynaklar

| Kaynak | Durum |
| --- | --- |
| site.api.espn.com | Erişildi |
| fotmob.com | Ortam tarafından reddedildi |
| bbc.com | WebFetch açılamadı |
| WebSearch | Erişildi, ilgili 2026 maçı bulunamadı / çelişkili |

## Migration

Yok. Hiçbir adım doğrulanmış değişiklik üretmedi.

## Kalan iş

- 5 skorsuz maç (yukarıda).
- Pencere içi placeholder: Fenerbahçe - Trabzonspor, Gaziantep FK - Beşiktaş, yinelenen Eyüpspor - Galatasaray.
- Hull City - Tottenham tarihi netleşince eklenecek.
