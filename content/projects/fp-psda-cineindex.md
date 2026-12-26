---
title: "CINEINDEX — Katalog & Analitik 8.793 Judul Netflix (Tim FP-PSDA)"
year: 2026
summary: "Proyek tim untuk Final Project Struktur Data & Algoritma: pembersihan 8.807 baris katalog Netflix dan pengambilan 8.499 poster TMDB (96,66% valid) sebagai fondasi mesin pencari."
method: "Python (Pandas, TMDB API Paralel), Merge/Quick/Counting Sort, KMP & Trie"
resultMetric: "8.793 baris bersih (0 null) & 8.499 poster valid (96,66%)"
featured: false
order: 6
repoUrl: "https://github.com/efanmenuliskode/FP-PSDA"
resultImage: ""
resultCaption: ""
---

## Masalah

Dataset publik katalog Netflix (`8.807` baris) memiliki pergeseran nilai antar kolom `duration` dan `rating`, format tanggal yang tidak seragam, serta tidak menyertakan gambar poster. Proyek tim **Final Project Pemrograman Struktur Data dan Algoritma (FP-PSDA)** ini membangun aplikasi katalog interaktif yang seluruh pencarian, pengurutan, dan rekomendasinya ditulis manual tanpa `Array.prototype.sort()` bawaan.

## Data

Sumber utama berasal dari dataset *Netflix Movies and TV Shows* (Kaggle) sebanyak 8.807 baris dan 12 kolom. Setelah pembersihan dan deduplikasi, dataset final terdiri atas **8.793 judul** (1925–2021) dengan 15 kolom bersih (`0 null`), ditambah pengayaan URL poster dari **TMDB API**.

## Metode

**Peran saya dalam tim** berfokus pada tahap penyiapan dan pengayaan data: menyusun pembersihan data di `notebook/data_cleaning.ipynb` untuk memperbaiki pergeseran kolom dan normalisasi tanggal, serta menulis skrip paralel `fetch_posters.py` untuk mengunduh dan memvalidasi metadata poster dari TMDB dengan mekanisme caching (`posters_cache.csv`). Rekan tim mengimplementasikan algoritma inti di TypeScript (Merge Sort, Quick Sort 3-Way, Counting Sort, Binary Search, KMP, Trie, Hash Table, Inverted Index, dan Min-Heap Jaccard) serta antarmuka React.

## Hasil

- Menghasilkan dataset tervalidasi `data_clean_posters.csv` berisi **8.793 judul bersih** dengan **8.499 poster TMDB valid (96,66%)** dan fallback tipografis untuk 294 judul sisanya.
- Dataset olahan langsung dikonversi pada tahap build menjadi indeks JSON ringkas sehingga seluruh fitur pencarian *real-time*, filter multi-faset (42 genre, 122 negara), dan halaman analitik berjalan di sisi klien.
