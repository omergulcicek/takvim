# 2027-01-02 Fikstür Kontrolü

Koşu: 02:03 TR (otomatik). Dal: `claude/dazzling-babbage-i06a4r` (platform atadı).

## Adım 1 — Sonuçlar
Sorgu (skorsuz, `start_date + 3 saat < now()`): **0 satır**. Güncellenen yok, atlanan yok.

## Adım 2 — Fikstür
Pencere 2027-01-02 → 2027-01-16. ESPN'den 12 lig/turnuva × 15 gün tarandı (Süper Lig, Premier Lig, La Liga, Serie A, Şampiyonlar Ligi, Avrupa Ligi, hazırlık, Dünya Kupası, UEFA elemeleri/Uluslar Ligi, Conmebol). Sekiz millî takım (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya) için resmî/hazırlık maç çıkmadı; yalnızca Ürdün/Suudi/Umman/BAE/Bosna hazırlıkları var, kapsam dışı.
Takvim'de var olan maçlar kontrol edildi; 7 maç eksikti ve eklendi (hepsi 2027-01-16, saat 12:00 placeholder; ikinci kaynak bulunamadığı için ESPN saatleri yazılmadı):
- Sunderland - Chelsea (premier-lig)
- Arsenal - Hull City (premier-lig)
- Crystal Palace - Liverpool (premier-lig)
- Nottingham Forest - Manchester City (premier-lig)
- Aston Villa - Manchester United (premier-lig)
- Real Madrid - Málaga (la-liga)
- Amed SFK - Fenerbahçe (fenerbahce)

Eklenmeyen: kapsam dışı takımların maçları (ör. Konyaspor - Çorum FK, Everton - Coventry, Fulham - Newcastle).

## Adım 3 — Saatler
Sorgu (gelecek, now+14 gün, 12:00 TR): **0 placeholder**. Uyarı yok. (Yeni eklenen 7 maç 16 Ocak 12:00 TR, `now()+14 gün` sınırının dışında kaldığı için sorguya girmedi; ESPN saatleri: Sunderland-Chelsea/Arsenal-Hull/Palace-Liverpool/Forest-City 18:00, Villa-United 20:30, Amed-Fenerbahçe 19:00, Real Madrid-Málaga 23:00 TR — tek kaynak, doğrulanamadı.)

## Kaynaklar
- site.api.espn.com: erişildi
- livescore.com: erişildi (16 Ocak maçı yok, doğrulama sağlamadı)
- fotmob.com: 200 ama API Turnstile engeli
- bbc.co.uk: 404; skysports.com/premierleague.com: yönlendirme; fanatik.com.tr: 403 (ağ kısıtı)

## Migration
- `20270102020500_add_fikstur_16_ocak.sql` — 16 Ocak'taki 7 eksik maç eklendi.

## Kalan iş
- Skorsuz maç: 0
- Pencere içi placeholder: 7 maç (16 Ocak, yukarıda); saatlerini sonraki koşu ikinci kaynakla netleştirsin.
