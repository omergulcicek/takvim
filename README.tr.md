# Takvim

[English](./README.md) | **Türkçe**

Dini günleri, yıl dönümlerini ve maçları kullandığın takvime ekleyen ücretsiz abonelik. Üyelik ve reklam yok.

**[takvim.omergulcicek.com](https://takvim.omergulcicek.com)**

[![Kategoriler seçiliyor, günleri ajandaya çıkartma olarak yerleşiyor](./web/public/readme-video.gif)](https://takvim.omergulcicek.com)

## Nasıl çalışır

1. Sitede istediğin takvimleri seç.
2. Apple Takvim, Google Takvim ya da Outlook düğmesine bas.
3. Yeni günler ve maç skorları kendiliğinden gelir.

Google Takvim'e bilgisayardan eklemen gerekir, telefonuna da gelir. Her takvimi ayrı renkte görmek istersen tek tek abone ol.

## Takvimler

| Takvim | İçinde ne var |
| --- | --- |
| Dini Günler | Kandiller, bayramlar ve mübarek geceler |
| Milli ve Kültürel Günler | Resmî günler, kültürel bayramlar ve farkındalık haftaları |
| Tarihî Olaylar | Savaşlar, fetihler, kuşatmalar ve anma günleri |
| Türk Edebiyatı | Yazar ve eser yıl dönümleri |
| İslam Tarihi | Önemli günler ve yıl dönümleri |
| Önemli Şahsiyetler | Âlimlerin, düşünürlerin ve devlet adamlarının doğum ve vefat yıl dönümleri |
| Beşiktaş, Fenerbahçe, Galatasaray, Trabzonspor | Süper Lig ve Avrupa maçları |
| Millî Takımlar | Türkiye, İspanya, Fransa, İngiltere, Portekiz, Almanya, Arjantin ve Brezilya |
| Şampiyonlar Ligi, Premier Lig, La Liga, Serie A | Takip edilen kulüplerin maçları |

## Kendi uygulamanda kullan

Her takvimin bir `.ics` adresi var. Anahtar ya da kayıt gerekmez.

| Adres | Ne verir |
| --- | --- |
| `/feeds/all.ics` | Bütün takvimler |
| `/feeds/dini-gunler.ics` | Tek takvim |
| `/feeds/subscribe.ics?k=dini-gunler,galatasaray` | Seçtiklerin |
| `/feeds/galatasaray.ics?alarm=30` | Maçtan 15, 30 ya da 60 dakika önce hatırlatma |

## Geri bildirim

Eksik bir gün ya da hata gördüysen [konu aç](https://github.com/omergulcicek/takvim/issues/new) ya da [siteden bana yaz](https://takvim.omergulcicek.com/#geri-bildirim).

Projeyi bilgisayarında çalıştırmak için [`web/README.md`](./web/README.md) dosyasına bak.
