---
title: "Analisis Eksploratori Performa, Spesifikasi, dan Harga Supercar"
year: 2026
summary: "EDA pada 1.007 entri supercar (719 unik) untuk memetakan korelasi tenaga mesin, akselerasi 0–60 MPH, dan distribusi harga logaritmik."
method: "Python (Pandas, NumPy, Matplotlib, Seaborn), Deteksi Outlier IQR"
resultMetric: "Horsepower–Torque r = 0,94; Horsepower–Price r = 0,72"
featured: false
order: 4
repoUrl: "https://github.com/AiRizzqi/EDA-Supercar"
resultImage: "/images/proyek/eda-supercar-heatmap.png"
resultCaption: "Matriks korelasi Pearson antarvariabel numerik supercar setelah pembersihan data (n = 719)."
---

## Masalah

Data spesifikasi supercar dari publik sering mencampur format teks dan angka (seperti `1,000+`, `< 1.9`, dan label `Electric` di kolom kapasitas mesin) serta perbedaan satuan harga. Proyek tugas akhir Visualisasi Data Eksploratori (ITS) ini memetakan pola hubungan antara tenaga mesin, kapasitas mesin, jenis penggerak, akselerasi, dan harga jual tanpa membuat asumsi kausal.

## Data

Dataset awal terdiri dari 1.007 baris dan 8 kolom (`Car Make`, `Car Model`, `Year`, `Engine Size (L)`, `Horsepower`, `Torque (lb-ft)`, `0-60 MPH Time (seconds)`, dan `Price (in USD)`). Sebanyak 288 baris duplikat penuh dihapus sehingga tersisa 719 baris unik, terdiri atas 665 mobil `Combustion`, 37 `Electric`, 6 `Hybrid`, dan 11 `Unknown`.

## Metode

Kolom angka dibersihkan dari tanda baca dan teks non-numerik, sementara kolom `Engine Size (L)` dipisah menjadi kategori penggerak (`Engine Category`) dan ukuran mesin numerik (`Engine Size Numeric`). Pemeriksaan outlier dilakukan dengan metode IQR—nilai ekstrem hypercar dipertahankan karena merepresentasikan segmen kendaraan sebenarnya, dan variabel harga divisualisasikan pada skala logaritmik agar sebaran puluhan ribu hingga jutaan dolar terbaca dalam satu grafik.

## Hasil

- Korelasi Pearson terkuat muncul antara `Horsepower` dan `Torque` (`r = 0,94`), `Horsepower` dan `Price` (`r = 0,720`), serta korelasi negatif antara `Horsepower` dan waktu `0-60 MPH` (`r = -0,711`).
- Ukuran mesin (`Engine Size Numeric`) berkorelasi negatif sedang dengan waktu akselerasi `0-60 MPH` (`r = -0,413`).
- Mobil kategori `Electric` mencatat rata-rata akselerasi `0-60 MPH` tercepat sebesar 2,20 detik (median 1,9 detik), lebih cepat dibanding `Hybrid` (3,45 detik) maupun `Combustion` (3,65 detik).
- Merek dengan rata-rata harga tertinggi di dataset adalah Bugatti (3,39 juta USD), Koenigsegg (2,90 juta USD), dan Pagani (2,81 juta USD).
