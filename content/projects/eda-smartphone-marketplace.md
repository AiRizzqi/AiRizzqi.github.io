---
title: "EDA Faktor Penjualan Smartphone di Marketplace"
year: 2026
summary: "Analisis data marketplace smartphone (Jan–Mei 2020) di Minitab yang menunjukkan jumlah tayangan harian lebih menentukan penjualan daripada rating atau harga."
method: "Minitab, Korelasi Pearson (CI 95%), Boxplot & Probability Plot"
resultMetric: "Daily View–Daily Sold r = 0,538; Official Store rata-rata 2,91 unit/hari"
featured: false
order: 7
repoUrl: "https://github.com/AiRizzqi/eda-smartphone-marketplace"
resultImage: "/images/proyek/smartphone-matrix-plot.png"
resultCaption: "Matrix plot dan korelasi Pearson (CI 95%) antarvariabel harga, stok, tayangan harian, penjualan, dan ulasan."
---

## Masalah

Pedagang di marketplace sering mengasumsikan bahwa menurunkan harga atau mengejar rating tinggi otomatis mendongkrak penjualan. Analisis ini menguji faktor apa—harga, rating, jumlah tayangan harian, atau status badge toko—yang benar-benar berasosiasi dengan volume penjualan dan GMV harian smartphone.

## Data

Dataset berasal dari hasil crawling harian marketplace periode Januari–Mei 2020 dengan 361 tipe produk smartphone dan variabel `price`, `stock`, `daily_gmv`, `daily_sold`, `daily_view`, `rating`, `total_review`, serta `total_sold`. Segmen produk terbanyak dipimpin Realme 6 (2.161 entri), Samsung Galaxy A10s (1.062 entri), dan Xiaomi Redmi Note 8 (1.025 entri).

## Metode

Eksplorasi dilakukan di Minitab dan Excel menggunakan histogram dan boxplot untuk mendeteksi kecondongan distribusi serta outlier, *probability plot* untuk sebaran rating terhadap total terjual, perbandingan rata-rata lintas kelompok `merchant_badge` (`OS`, `PM`, `RM`), dan matriks korelasi Pearson dengan selang kepercayaan 95%.

## Hasil

- Distribusi harga sangat condong ke kanan (*right-skewed*) dengan rata-rata Rp3.890.569 dan median Rp2.599.999; mayoritas produk berada di bawah Rp6.500.000 dengan outlier ponsel flagship hingga Rp50.000.000.
- Korelasi Pearson menunjukkan `daily_view` adalah pendorong terkuat bagi `daily_sold` (`r = 0,538`) dan `daily_gmv` (`r = 0,677`). Sebaliknya, korelasi `price` (`r = -0,045`) dan `rating` (`r = -0,001`) terhadap `daily_sold` hampir nol.
- Penjual berstatus Official Store (`OS`) mencatat rata-rata penjualan 2,91 unit/hari (rata-rata GMV harian 7,15 juta), jauh di atas `PM` (0,59 unit/hari) dan `RM` (0,07 unit/hari).
