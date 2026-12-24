# Haftalık kontrol — 2026-12-25

Dal: `claude/dazzling-babbage-sui34z` (platform atadı). Sonuç: TAMAM.

## Adım 1 — Sonuçlar

Sorgu çalıştırıldı: 0 skorsuz geçmiş maç. Güncellenen yok, atlanan yok.

## Adım 2 — Fikstür

Pencere 2026-12-25 → 2027-01-08. ESPN taraması (Süper Lig, Premier Lig, La Liga, Serie A, Şampiyonlar Ligi, Avrupa Ligi, Konferans Ligi, Uluslar Ligi, Dünya Kupası ve elemeleri, hazırlık). Kapsamdaki 27 Premier Lig / La Liga maçı Takvim'de zaten var; pencerede eksik maç yok. Millî takımlar (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya, sekizi de): pencerede maç yok (yalnızca Katar/Suudi Arabistan/Ürdün hazırlıkları, kapsam dışı). Süper Lig: kış arası, maç yok. Serie A: kapsamdaki iki taraflı maç yok. Şampiyonlar/Avrupa Ligi: maç yok. Eklenen: yok.

## Adım 3 — Saatler

Placeholder sorgusu: 1 maç (Manchester United - Newcastle United, 2027-01-07 12:00). ESPN ve FotMob'da 20:00 UTC; 23:00 TR olarak güncellendi. Netleşmeyen yok, 72 saat uyarısı yok. Uygulama sonrası aynı sorgu 0 satır.

## Kaynaklar

| Kaynak | Durum |
| --- | --- |
| site.api.espn.com | Erişildi |
| fotmob.com | Erişildi |
| flashscore.com | 200 (kullanılmadı) |

## Migration

`20261225020000_update_saat_man_united_newcastle.sql` — Man United - Newcastle saati 23:00 yapıldı. `apply_migration` ile uygulandı.

## Kalan iş

Skorsuz maç yok; pencere içinde placeholder saat yok.
