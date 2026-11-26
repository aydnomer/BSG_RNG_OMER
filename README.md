# CRNG – Collatz Based Random Number Generator

Bu projede **Collatz Sanısı (3n+1 Problemi)** tabanlı, seed (başlangıç değeri) kullanan bir sözde rastgele sayı üreteci (PRNG) geliştirilmiştir.

Proje, **Bilgi Sistemleri Güvenliği** dersi kapsamında; matematiksel kaos, deterministik algoritmalar ve bunların kriptografik güvenlik açısından neden yetersiz olduğunu incelemek amacıyla hazırlanmıştır.

## Algoritmanın Temeli

Algoritma, ünlü bir matematik problemi olan Collatz Sanısına dayanır. Kullanıcıdan alınan bir `seed` değeri şu kurallara göre işlenir:

1. Sayı çift ise: `n = n / 2`
2. Sayı tek ise: `n = 3n + 1`

Bu işlem sonucunda elde edilen sayı dizisi, rastgelelik simülasyonu için kullanılır.

## Seed (Anahtar) Kavramı

Seed değeri, üretilen sayı dizisinin başlangıç noktasıdır. Deterministik bir yapı olduğu için, aynı seed değeri her zaman **aynı sayı dizisini** üretir. Bu özellik, algoritmanın test edilebilir olmasını sağlarken, saldırganların seed değerini bilmesi durumunda gelecek sayıları tahmin edebileceği anlamına gelir.

## Kriptografik Değerlendirme ve Zayıflıklar

Bu algoritma **kriptografik olarak güvenli değildir (Not CSPRNG)**.
Bunun nedenleri:
* **1-4-2-1 Döngüsü:** Collatz dizileri eninde sonunda 1 sayısına ulaşır ve 4-2-1 döngüsüne girer. Bu durum entropiyi (rastgeleliği) yok eder.
* **Tahmin Edilebilirlik:** Formül basittir ve tersine mühendislik ile çözülebilir.

Bu çalışma, modern şifreleme sistemlerinde neden karmaşık ve öngörülemez (Non-deterministic) üreteçlere ihtiyaç duyulduğunu kanıtlar niteliktedir.

## Çalıştırma

[Node.js](https://nodejs.org) yüklüyse:

```bash
node rng.js
```

Seed `12345` ile 0-100 aralığında ilk 5 sayıyı yazdırır. Farklı bir dizi görmek için `rng.js` içindeki `seed` değerini değiştir.

## Dosyalar

| Dosya | İçerik |
|---|---|
| [`rng.js`](rng.js) | `CollatzRNG` sınıfı ve küçük bir test |
| [`docs/pseudocode.txt`](docs/pseudocode.txt) | Algoritmanın sözde kodu |
| [`docs/diagram.txt`](docs/diagram.txt) | Akış diyagramı |
| [`docs/statistics.txt`](docs/statistics.txt) | 10.000 sayı üretiminin test raporu |
