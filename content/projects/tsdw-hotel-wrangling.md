---
title: "Data Wrangling & Validasi Pipeline Reservasi Hotel"
year: 2026
summary: "Pipeline pembersihan dan 12 pengecekan validasi otomatis pada 119.390 data reservasi hotel Portugal dengan kelengkapan data 100%."
method: "Python (Pandas, SciPy), Uji Chi-Square, Pipeline Validasi"
resultMetric: "12/12 uji validasi PASS; Completeness 96,61% menjadi 100%"
featured: true
order: 3
repoUrl: "https://github.com/AiRizzqi/final-project-tsdw-hotel"
resultImage: "/images/proyek/tsdw-hotel-leadtime.png"
resultCaption: "Perbandingan cancellation rate berdasarkan kategori lead time pada City Hotel dan Resort Hotel."
---

## Masalah

Data transaksi reservasi hotel mentah memuat 15 isu kualitas di 7 dimensi, termasuk nilai kosong tidak seragam (`NULL` string dan spasi tersembunyi), 180 reservasi tanpa tamu, outlier ADR hingga 5.400 EUR, serta 31.994 baris duplikat persis. Diperlukan pipeline yang terdokumentasi dan dapat diulang agar analisis pembatalan dan pendapatan tidak bias oleh keputusan pembersihan data.

## Data

Dataset *Hotel Booking Demand* (Antonio, Almeida, & Nunes, 2019) periode Juli 2015–Agustus 2017 dari dua hotel di Portugal: `H1.csv` Resort Hotel (40.060 baris) dan `H2.csv` City Hotel (79.330 baris), total 119.390 baris dan 32 kolom. Setelah menghapus 182 baris tidak valid (0,15%), dataset bersih berjumlah 119.208 baris dengan 42 kolom (termasuk 10 fitur turunan seperti `lead_time_category` dan `total_stay_nights`), serta versi deduplikasi berisi 87.228 baris sebagai pembanding.

## Metode

Proyek disusun menjadi modul `src/cleaning.py`, `src/transformation.py`, dan `src/validation.py` untuk mata kuliah Teknik Sampling dan Data Wrangling (ITS). Penanganan missing value pada kolom `country` diuji dengan chi-square (`p < 0,001`, cancellation rate 13,73% vs 37,14%), sehingga asumsi MCAR ditolak dan label `Unknown` dipilih daripada imputasi modus atau hapus baris. Analisis sensitivitas dilakukan dengan membandingkan dataset berduplikat dan versi deduplikasi, diikuti 12 pengecekan validasi otomatis serta 8 *negative test* perusakan data.

## Hasil

- Seluruh 12 uji validasi otomatis (`src/validation.py`) berstatus **PASS** dan 8 skenario kerusakan data terdeteksi **FAIL** sesuai target.
- Indikator kualitas data meningkat: completeness dari 96,61% menjadi 100%, validity dari 99,85% menjadi 100%, consistency dari 99,02% menjadi 100%, dan format teks bersih dari 53,91% menjadi 100%.
- Cancellation rate naik seiring `lead_time` (City Hotel 15,97% menjadi 64,07%; Resort Hotel 8,72% menjadi 41,59%). Sebanyak 97,19% reservasi `Non Refund` (yang dibatalkan 99,36%) berasal dari segmen `Groups` dan `Offline TA/TO` di Portugal dengan tingkat duplikasi 92,89%.
- Segmen `Online TA` menyumbang estimasi total pendapatan terbesar sebesar 13,71 juta EUR (52,75%), dan tamu berulang mengalami ketidaksesuaian tipe kamar lebih sering (27,22%) dibanding tamu baru (11,93%).
