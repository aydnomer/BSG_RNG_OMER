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
