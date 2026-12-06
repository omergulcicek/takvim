# Haftalık kontrol — 2026-12-07 (koşu 02:03 TR)

Dal: `claude/dazzling-babbage-n2896e` (platform atadı).

## Adım 1 — Sonuçlar
Sorgu: 9 skorsuz maç (hepsi 6 Aralık). Hepsi ESPN + BBC'de FT ve skor aynı; goller ESPN, BBC ile çapraz kontrol edildi. Güncellenen: 9
Osasuna 2-0 Elche, Beşiktaş 6-2 Samsunspor, Newcastle 0-1 Sunderland, Everton 2-2 Fulham, Athletic 1-1 Real Madrid, Trabzonspor 3-0 Çorum FK, Tottenham 1-1 Arsenal, Getafe 0-3 Valencia, Atlético 5-6 Betis. Atlanan: yok.
Kırmızı kartlar (ESPN + BBC'de oyuncu aynı): Tchouaméni, Boselli (BBC: ikinci sarı), Dedić, Josafat Mendes. "Kart doğrulanamadı" yok.
Sonrası sorgu: skorsuz maç 0.

## Adım 2 — Fikstür
Pencere 07–21 Aralık. ESPN kapsamı: La Liga 22, Premier Lig 20, Süper Lig 19, Serie A 22, UCL 18, UEL 18, UECL 36 maç tarandı; kapsam filtresiyle (4 kulüp, La Liga, Premier Lig, Serie A büyük-5 eşleşmeleri, UCL, UEL/UECL kulüpleri) karşılaştırıldı. Millî takımlar (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya): ESPN'de pencerede maç yok (yalnızca Peru-Panama, ABD-Jamaika, kapsam dışı).
Eklenen: Athletic Club - Real Betis (21 Ara 23:00, la-liga), Chelsea - Aston Villa (21 Ara 23:00, premier-lig) — ESPN + BBC.
Eklenmeyen: kapsam dışı takım maçları.

## Adım 3 — Saatler
Placeholder sorgusu: 2 satır.
- Trabzonspor - Kocaelispor: 20 Ara 12:00 → 21 Ara 20:00 (ESPN + BBC), güncellendi.
- Eyüpspor - Galatasaray 13 Ara 12:00: saat netleşmedi / **çift kayıt**; gerçek maç 12 Ara 19:00'da zaten kayıtlı, kaynaklarda 13 Ara'da maç yok. Silme yasak olduğundan dokunulmadı; manuel silinmeli. 72 saat uyarısı yok.

## Kaynaklar
site.api.espn.com erişildi; bbc.co.uk erişildi; fotmob.com API 401 (sayfada maç verisi yok); flashscore/tff yoklanmadı.

## Migration
- `20261206232500_update_haftasonu_sonuclari_6_aralik.sql` — 9 maçın skor ve olayları.
- `20261206232501_add_fikstur_21_aralik.sql` — 2 yeni maç.
- `20261206232502_update_saat_trabzonspor_kocaelispor.sql` — placeholder tarih/saat netleşti.

## Kalan iş
Skorsuz maç: 0. Pencerede placeholder: Eyüpspor - Galatasaray 13 Ara (mükerrer kayıt, manuel silinmeli).
