---
title: "Desain Riset Dampak ENSO terhadap Produksi Padi 38 Provinsi"
year: 2026
summary: "Katalog 22 dataset resmi dan rancangan pipeline analitik (CCF, regresi first-difference, K-Means) untuk memetakan kerentanan pangan 38 provinsi Indonesia."
method: "Kajian Literatur, Desain Pipeline Statistik (CCF, Lag OLS, K-Means)"
resultMetric: "22 sumber data terkurasi + pipeline 20 hari untuk kompetisi SIC"
featured: false
order: 9
repoUrl: "https://github.com/AiRizzqi/enso_padi_38_provinsi_indonesia"
resultImage: ""
resultCaption: ""
---

## Masalah

Anomali iklim ENSO (El Niño dan La Niña) memengaruhi produksi padi Indonesia secara tidak merata antarwilayah. Repositori ini disusun sebagai panduan riset dan rancangan alur analisis untuk Kompetisi Infografis Statistik (SIC) guna menghindari jebakan interpretasi umum—seperti mengabaikan tren teknologi, confounding irigasi teknis, serta dampak banjir saat La Niña.

## Data

Dokumen mengkurasi 22 sumber data dari NOAA, BMKG, CHIRPS, BPS, Badan Pangan Nasional, dan FAOSTAT. Kombinasi inti yang dirancang untuk pipeline 20 hari mencakup indeks ONI/Niño 3.4 bulanan NOAA (1950–2024), luas panen dan produksi padi BPS per provinsi (1993–2024, 38 provinsi), serta Indeks Ketahanan Pangan (IKP) 2023 sebagai baseline kerentanan wilayah.

## Metode

Pipeline dirancang bertahap: (1) sinkronisasi ONI Agustus terhadap produksi padi dan klasifikasi tahun El Niño/La Niña (`±0,5°C`), (2) *Cross-Correlation Function* (CCF) lag 0–12 bulan dan regresi *first-difference* (`ΔProduksi` vs `ΔONI`) untuk mengisolasi efek iklim dari tren varietas unggul, serta (3) klastering K-Means 4 kelompok pada 38 provinsi berdasarkan sensitivitas produksi dan skor IKP.

## Hasil

Repositori ini berupa dokumen desain riset dan katalog metodologi (belum berisi skrip eksekusi). Sintesis literatur yang dirujuk mencatat perubahan sekitar 1,4 juta ton produksi gabah nasional per 1°C anomali Niño 3.4 Agustus (Naylor et al.), efek lag tanam-panen 5–8 bulan (`R² = 0,49–0,58`), serta fenomena kerentanan ganda pada provinsi dengan IKP rendah (mis. Papua 42,27) dibanding sentra beririgasi teknis di Jawa.
