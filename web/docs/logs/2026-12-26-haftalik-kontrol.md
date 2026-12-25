# Haftalık Kontrol — 2026-12-26

Koşu 02:05 TR. Dal: `claude/dazzling-babbage-lz199d` (platformun atadığı dal).

## Adım 1 — Sonuçlar

Sorgu (`NOT (title ~ '[0-9] - [0-9]') AND title LIKE '% - %' AND start_date + interval '3 hours' < now()`, alt sınır yok): **0 satır**. Güncellenen yok, atlanan yok.

## Adım 2 — Fikstür

Pencere 2026-12-26 → 2027-01-09. Kontrol: ESPN (eng.1, esp.1, ita.1, tur.1, UCL, UEL, fifa.friendly, uefa.nations, fifa.world) gün gün tarandı; DB'de pencerede 26 maç vardı. Sekiz millî takım (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya) kontrol edildi: pencerede maçları yok. Süper Lig: kış arası, maç yok. UCL/UEL: maç yok.

Eklenen (ESPN + FotMob'da saat aynı):

- Milan - Roma — 2027-01-09 20:00 TR (`serie-a`)
- Levante - Real Madrid — 2027-01-09 23:00 TR (`la-liga`)

Premier Lig: kapsamdaki tüm maçlar zaten mevcut. Kapsam dışı kulüp maçları (ör. Brentford - Ipswich) eklenmedi.

## Adım 3 — Saatler

Sorgu (pencerede `12:00` placeholder): **0 satır**. Netleşen yok, uyarı yok.

## Kaynaklar

| Kaynak            | Durum                                                            |
| ----------------- | ---------------------------------------------------------------- |
| site.api.espn.com | Erişildi (çok günlü aralık 400 verdi, gün gün sorgulandı)        |
| fotmob.com        | Takım fikstür sayfaları erişildi; API uç noktası Turnstile (403) |
| livescore.com, laliga.com | Erişildi (maç teyidi için kullanılmadı)                  |
| flashscore.com    | Erişildi (kullanılmadı)                                          |
| legaseriea.it     | 307 yönlendirme                                                  |

## Migration

`20261226020500_add_fikstur_la_liga_serie_a_ocak.sql` — 9 Ocak'taki Levante - Real Madrid ve Milan - Roma maçları eklendi; `apply_migration` ile uygulandı ve SELECT ile doğrulandı.

## Kalan iş

Skorsuz geçmiş maç yok; pencerede placeholder saat yok.
