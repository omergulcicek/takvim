# Fikstür Kontrolü — 2026-12-19

## Koşu 02:03 TR

Dal: `claude/dazzling-babbage-usqkun` (platform atadı). Pencere: 2026-12-19 → 2027-01-02.

### Adım 1 — Sonuçlar
- Sorgu sonucu: 1 skorsuz maç (Kasımpaşa - Fenerbahçe, 18 Aralık 20:00 TR).
- Güncellendi: `Kasımpaşa 0 - 0 Fenerbahçe` (FT; ESPN ve LiveScore aynı skor). Gol yok, kırmızı kart yok (ESPN yalnızca sarı kart listeledi) → açıklama NULL.
- Atlanan: yok.

### Adım 2 — Fikstür
- Kontrol: ESPN (tur.1, eng.1, esp.1, ita.1, UCL, UEL, fifa.friendly) günlük tarama, 19 Ara – 2 Oca. Sekiz millî takım (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya) kontrol edildi; pencerede resmî veya Türkiye hazırlık maçı yok (yalnızca Katar/Suudi Arabistan/Ürdün hazırlıkları, kapsam dışı).
- Eksik: 2 Ocak 2027 tarihli 11 maç (Premier Lig 7, La Liga 4) eklendi; saatler ESPN ve LiveScore'da aynı.
- Fenerbahçe pencerede maç yok (kaynakta görünmüyor). Serie A: Como-Milan, Napoli-Atalanta vb. iki taraf da kapsamda olmadığı için eklenmedi; Roma-Juventus zaten vardı. Avrupa kupası maçı yok.
- Diğer maçlar Takvim'de mevcut.

### Adım 3 — Saatler
- Sorgu sonucu: 0 placeholder (12:00) pencere içinde. Uyarı yok.

### Kaynaklar
- site.api.espn.com: erişildi. livescore (prod-public-api): erişildi. fotmob.com: sayfa erişildi (skor Kasımpaşa 0-0 görüldü), `/api/*` 404/403. espn.com, flashscore.com.tr: erişildi (kullanılmadı).

### Migration
- `20261219020000_update_super_lig_kasimpasa_fenerbahce_sonucu.sql` — Kasımpaşa-Fenerbahçe sonucu (uygulandı).
- `20261219020100_add_2_ocak_premier_lig_la_liga.sql` — 2 Ocak 11 maç eklendi (uygulandı, SELECT ile doğrulandı).

### Kalan iş
- Skorsuz geçmiş maç: yok. Pencere içi placeholder saat: yok.
