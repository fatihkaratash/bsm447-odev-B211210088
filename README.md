# Vikigündem

BSM447 Mobil Uygulama Geliştirme dönem ödevi. Türkçe Vikipedi'de dün en çok okunan makaleleri listeler.

| | |
|---|---|
| **Öğrenci no** | B211210088 |
| **Konu ve varyant** | K34 Vikipedi Gündemi · a) Türkçe Vikipedi |
| **Ek kural** | 8 · Son 5 arama |
| **Kalıcı veri yöntemi** | expo-sqlite (`saved` ve `searches` tabloları) |
| **APK** | [Vikigundem.apk](https://github.com/fatihkaratash/bsm447-odev-B211210088/releases/download/v1.0.0/Vikigundem.apk) · [Release sayfası](https://github.com/fatihkaratash/bsm447-odev-B211210088/releases/tag/v1.0.0) |
| **Ekran kaydı (≤ 1 dk)** | [ekran-kaydi.mp4](https://github.com/fatihkaratash/bsm447-odev-B211210088/releases/download/v1.0.0/ekran-kaydi.mp4) |

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](ekran/liste.png) | ![Detay](ekran/detay.png) | ![Kaydedilenler](ekran/kaydedilenler.png) |

## Ne yapıyor?

- **Liste:** `https://tr.wikipedia.org/api/rest_v1/feed/featured/{YYYY}/{AA}/{GG}` adresinden dünün en çok okunan makaleleri çekilir (`mostread.articles`). Her satırda sıra, görsel, başlık ve okunma sayısı vardır; ilk 3 makalenin sırası altın, gümüş ve bronz rozetle gösterilir. Okunma sayısı listedeki en yüksek değere oranlanıp yatay çubukla gösterilir, sayı "12,4 B" gibi kısaltılır.
- **Arama:** Başlığa göre süzer, büyük/küçük harfe duyarsızdır ("NECATI", "necati" ve "NECATİ" aynı sonucu verir).
- **Son 5 arama (ek kural 8):** Klavyede "Ara"ya basılan arama kaydedilir. Son 5 arama kutunun altında çip olarak görünür, dokununca o arama yapılır. Aramalar SQLite'ta saklandığı için uygulama kapatılıp açılınca da durur.
- **Detay:** Açıklama, özet ve "Vikipedi'de aç" düğmesi. "Kaydet / Kaydedilenlerden çıkar" düğmesi buradadır.
- **Kaydedilenler:** Kaydedilen makaleler küçük görselleriyle listelenir. SQLite'ta tutuldukları için uygulama kapatılıp açılınca yerinde durur.

## Notlar

- Dünün listesi boş gelirse bir önceki gün denenir (en çok 3 gün).
- Müstehcen başlıklı makaleler listeden çıkarılır. Bu yüzden sıra numaralarında atlama olabilir; numara API'nin verdiği `rank` değeridir.
- İnternet yoksa hata mesajı ve "Tekrar dene" düğmesi çıkar (istek telefonun önbelleğine değil her seferinde internete gider).
- Vikipedi, kendini tanıtmayan istekleri reddediyor (403). Bu yüzden veri ve görsel isteklerinde uygulamanın adı `User-Agent` olarak gönderilir; görseller bu başlığı gönderebilen `expo-image` ile gösterilir.

## Çalıştırma

```bash
npm install
npx expo start
```

Telefonda Expo Go ile QR kodu okutun. Node 22.13 veya üstü gerekir (Expo SDK 58).

## Yapı

```
App.js                  Navigasyon: Stack (Sekmeler + Detay), Bottom Tab (Gündem + Kaydedilenler)
src/api.js              Vikipedi isteği, tarih, süzgeç
src/db.js               expo-sqlite: kaydet, sil, son aramalar
src/format.js           Türkçe küçük harf, sayı kısaltma
src/screens/            ListScreen, DetailScreen, SavedScreen
```
