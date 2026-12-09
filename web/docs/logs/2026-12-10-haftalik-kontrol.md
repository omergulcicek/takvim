# Haftalık Kontrol — 2026-12-10

Koşu: 02:03 TR. Dal: `claude/dazzling-babbage-in0xqa` (platform atadı). Migration oluşturulmadı.

## Adım 1 — Sonuçlar

Sorgu çalıştırıldı, **7 satır**:

| Maç                             | Başlangıç (TR)   |
| ------------------------------- | ---------------- |
| Real Betis - Como               | 2026-12-09 20:45 |
| Rayo Vallecano - Athletic Club  | 2026-12-09 22:00 |
| Borussia Dortmund - Inter       | 2026-12-09 23:00 |
| PSV Eindhoven - Atlético Madrid | 2026-12-09 23:00 |
| Liverpool - FC Porto            | 2026-12-09 23:00 |
| LASK - Fenerbahçe               | 2026-12-09 23:00 |
| Arsenal - Real Madrid           | 2026-12-09 23:00 |

Güncellenen: yok. Atlanan: yedisi de — iki bağımsız kaynakta FT ve skor doğrulanamadı (ESPN API 403, FotMob 404, Flashscore TR sayfasında 9 Aralık sonucu yok, web aramasında yalnızca canlı/0-0 kayıtları ve eski sezon sonuçları çıktı). Bilgi uydurulmadı.

## Adım 2 — Fikstür

Pencere 2026-12-10 → 2026-12-24. Takvim'de pencerede 46 maç var (sorgu yalnızca 12-21 sonuna kadar kayıt döndürdü). Kaynaklardan eksik maç çıkarılamadı: ESPN 403, FotMob 404, Flashscore TR'de güvenilir tarihli liste yok; sekiz millî takım (İspanya, Fransa, İngiltere, Portekiz, Almanya, Türkiye, Arjantin, Brezilya) için de kaynak doğrulaması yapılamadı. Eklenen: yok. **Doğrulanmadığı için "eksik maç yok" denemez.**

Not: `Eyüpspor - Galatasaray` Takvim'de iki kayıt halinde (2026-12-12 19:00 ve 2026-12-13 12:00 placeholder) — olası mükerrer; silme yasak olduğundan dokunulmadı.

## Adım 3 — Saatler

Sorgu çalıştırıldı, **1 placeholder**: Eyüpspor - Galatasaray, 2026-12-13 12:00 (72 saatten uzak). Saat iki kaynakta doğrulanamadı (arama tek bir sporx başlığında 21:00 gösterdi, doğrulanmadı). Saat netleşmedi, 12:00 kaldı. 72 saat uyarısı yok.

## Kaynaklar

| Kaynak               | Durum                                   |
| -------------------- | --------------------------------------- |
| site.api.espn.com    | 403                                     |
| fotmob.com           | 404 (API yolu)                          |
| flashscore.com.tr    | Erişildi, 9 Aralık sonucu/fikstürü yok  |
| Web araması          | Erişildi, doğrulanabilir sonuç bulunamadı |

## Migration

Yok.

## Kalan iş

- 7 skorsuz maç (yukarıdaki liste).
- Pencerede placeholder: Eyüpspor - Galatasaray 2026-12-13 12:00; olası mükerrer kayıt incelenmeli.
- Fikstür penceresi kaynaklardan doğrulanamadı.

## Düzeltme (kullanıcı talimatı)

Kullanıcı 12 Aralık 19:00 kaydının doğru olduğunu bildirdi; mükerrer 13 Aralık 12:00 kaydı (ve 1 kategori bağlantısı) silindi. Migration: `20261210023000_update_eyupspor_galatasaray_mukerrer.sql` (SQL `execute_sql` ile uygulandı, dosya kayıt amaçlı). Bu nedenle Adım 3'teki placeholder artık kalmadı; "Kalan iş"teki placeholder ve mükerrer maddesi kapandı.
