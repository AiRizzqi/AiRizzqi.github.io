---
title: "VisionQC — Inspeksi Cacat Kemasan Berbasis Computer Vision (Tim COMPFEST)"
year: 2026
summary: "Proyek tim untuk kompetisi COMPFEST: sistem deteksi cacat kemasan (YOLO11n + PaDiM) di CPU dengan akurasi evaluasi 83,86%; saya membangun layanan backend FastAPI dan container Docker."
method: "FastAPI, Docker Compose, YOLO11n + PaDiM (ONNX), Conformal Prediction"
resultMetric: "Accuracy 83,86%, Recall 83,97% (n = 601 citra uji)"
featured: true
order: 2
repoUrl: "https://github.com/Dapins05/Compfest-Claudeholic"
resultImage: "/images/proyek/visionqc-detection-comparison.png"
resultCaption: "Perbandingan metrik deteksi cacat (Recall, Precision, F1, F2 dengan CI 95% BCa) sebelum dan sesudah fine-tuning pada 6 kelas cacat."
---

## Masalah

Inspeksi visual manual pada lini pengemasan pangan rentan terlewat saat volume tinggi, sementara model visi pra-latih standar gagal mendeteksi cacat spesifik kemasan (recall awal `0,0000` pada dataset gabungan). Proyek tim untuk kompetisi **COMPFEST** ini membangun sistem inspeksi citra satu-klik yang mengembalikan keputusan `PASS` atau `REJECT` beserta alasan dan kotak anotasi di CPU tanpa GPU.

## Data

Dataset evaluasi dan pelatihan menggabungkan MVTec AD, VisA, serta PKU-GoodsAD untuk 6 kelas cacat (`pecah`, `gores`, `noda`, `kotor`, `deformasi`, `terbuka`). Set pengujian akhir (`pipeline_evaluation.json`) mencakup **601 citra** (262 cacat dan 339 normal: 155 dari kelompok MVTec + VisA dan 446 dari PKU-GoodsAD).

## Metode

Sistem dibagi menjadi antarmuka Next.js, layanan API **FastAPI** (`Backend/`), dan modul AI ONNX (`AI_model/`). **Peran saya dalam tim** adalah merancang dan mengimplementasikan layanan backend API (`main.py`, router `/api/v1/inspect`, `/healthz`, `/samples`, `/model-info`), validasi citra unggahan dan *exception handler* global, unit test (`pytest`), contoh citra uji, serta orkestrasi container `Backend/Dockerfile` dan `docker-compose.yml`.

## Hasil

- Evaluasi pipeline keseluruhan (`n = 601`) mencatat **Accuracy 83,86%**, **Recall 83,97%**, dan **Specificity 83,78%** (kelompok MVTec + VisA mencapai Accuracy **96,13%**; PKU-GoodsAD **79,60%**).
- Seluruh test suite backend FastAPI dan integrasi API berjalan otomatis dengan kontrak skema Pydantic yang tersinkron ke tipe TypeScript di frontend.
- Inferensi berjalan di CPU menggunakan bobot ONNX dengan ambang keputusan statis dan lapisan privasi (pembuangan metadata serta pemburaman wajah otomatis).
