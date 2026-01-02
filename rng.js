// CRNG - Collatz Based Random Number Generator
// Bu algoritma Collatz sanısını (3n+1) kullanarak sözde rastgele sayı üretir.

class CollatzRNG {
    constructor(seed) {
        if (!seed || seed <= 0) {
            throw new Error("Seed pozitif bir tam sayı olmalıdır.");
        }
        this.state = seed;
    }

    // Bir sonraki rastgele sayıyı üret
    next() {
        // Collatz Algoritması: Çift ise 2'ye böl, Tek ise 3n+1 yap
        if (this.state % 2 === 0) {
            this.state = this.state / 2;
        } else {
            this.state = (3 * this.state) + 1;
        }

        // Collatz döngüsü (4-2-1) kilitlenmesini engellemek için basit bir maskeleme
        // Eğer sayı 1'e dönerse, seed'i manipüle edip döngüden çıkarıyoruz (Simülasyon amaçlı)
        if (this.state === 1) {
            this.state = Math.floor(Math.random() * 1000) + 2; // Bu kısım gerçek bir RNG'de olmaz, zayıflığı gösterir.
        }

        return this.state;
    }

    // Belirli bir aralıkta sayı üret (Örn: 0-100 arası)
    nextInRange(min, max) {
        let raw = this.next();
        return (raw % (max - min)) + min;
    }
}

// Test Kısmı
const seed = 12345; // Başlangıç değeri
const rng = new CollatzRNG(seed);

console.log(`Seed Değeri: ${seed}`);
console.log("Üretilen İlk 5 Sayı:");
for (let i = 0; i < 5; i++) {
    console.log(rng.nextInRange(0, 100)); // 0 ile 100 arasında sayılar üretir
}