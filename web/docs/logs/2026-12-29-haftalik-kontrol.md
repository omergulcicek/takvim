# Haftalık kontrol — 2026-12-29

Koşu: 2026-12-29 02:03 TR. Dal: `claude/dazzling-babbage-6858b8` (platform atadı).

## Adım 1 — Sonuçlar

Sorgu çalıştırıldı: skorsuz ve başlangıcından 3 saatten fazla geçmiş maç = **0 satır**. Güncellenen yok, atlanan yok.

## Adım 2 — Fikstür

Pencere 2026-12-29 → 2027-01-12. Takvim'de başlığında " - " geçen **24 maç** var. ESPN scoreboard günlük tarandı (eng.1, esp.1, ita.1, tur.1, uefa.champions, uefa.europa), karşılaştırma:

- Premier Lig (kapsam kulüpleri: Arsenal, Chelsea, Liverpool, Man City, Man United, Tottenham, Newcastle): ESPN'deki 15 kapsam içi maçın tamamı Takvim'de var, kickoff saatleri (UTC+3) eşleşiyor.
- La Liga (Barcelona, Real Madrid): 4 maç, hepsi var.
- Serie A (iki taraf da Inter/Juventus/Milan/Napoli/Roma): Milan - Roma, Inter - Juventus; ikisi de var.
- Süper Lig, Şampiyonlar Ligi, Avrupa Ligi: pencerede maç dönmedi (kış arası / tur aralığı).
- Millî takımlar (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya): sekiz takım için pencerede resmî maç/Türkiye hazırlığı bulunamadı; ESPN fifa.friendly ve uluslararası liglerde pencerede kayıt dönmedi.

Eklenen maç yok: **pencerede eksik maç yok**.
Not: fikstür doğrulaması tek kaynakla (ESPN) yapıldı; ikinci kaynak (fotmob API) 404 verdi.

## Adım 3 — Saatler

Placeholder sorgusu çalıştırıldı: penceredeki gelecek maçlarda 12:00 saatli **0 satır**. Uyarı yok.

## Kaynaklar

| Kaynak | Durum |
| --- | --- |
| site.api.espn.com | Erişildi (günlük `dates=` ile; aralık parametresi 400 verdi) |
| fotmob.com/api | 404 |
| espn.com | Erişildi (kullanılmadı) |

## Migration

Yok — üç adım da iş çıkarmadı, dosya oluşturulmadı.

## Kalan iş

Skorsuz maç yok; pencerede placeholder saat yok.
