---
title: "Klasifikasi Bioakustik Open-Set Suara Burung (Schematics NPC 2026)"
year: 2026
summary: "Proyek tim NPC Masih Mikir untuk Schematics NPC 2026 Data Science ITS: klasifikasi 3 spesies burung plus kelas Unknown memakai fitur PCEN 384 dimensi dan konsensus LightGBM + RBF-SVC."
method: "Python, Mel-Spectrogram + PCEN, 4-Fold Group CV, LightGBM + RBF-SVC, Kalibrasi LOSO"
resultMetric: "Macro-F1 OOF 0,8766; Open-Set AUROC 0,9067; Public LB 0,68053"
featured: true
order: 1
repoUrl: "https://github.com/AiRizzqi/Schematic_ITS"
resultImage: "/images/proyek/schematics-npc-ablation.png"
resultCaption: "Perbandingan Macro-F1 closed-set (OOF 3 kelas) dan Open-Set Unknown AUROC (rata-rata simulasi LOSO) di 6 konfigurasi model."
---

## Masalah

Pada skenario *open-set recognition*, model hanya dilatih pada suara 3 spesies burung dikenal, namun saat pengujian harus mampu menolak suara spesies asing yang tidak pernah dilihat sebagai kelas `Unknown`. Selain ketimpangan kelas ekstrem (`83` klip Cendrawasih vs `1.124` Bondol Jawa), setiap `source_group` rekaman pada data latih hanya memuat satu spesies sehingga validasi acak berisiko membocorkan derau latar (*background noise leakage*).

## Data

Dataset kompetisi **Schematics NPC 2026 Data Science (ITS)** terdiri atas **1.826 klip audio latih** (`.flac`, 48 kHz stereo, 15 `source_group`: 1.124 Bondol Jawa, 619 Kutilang, 83 Cendrawasih) dan **814 klip data uji** yang mencakup kelas asing `Unknown`.

## Metode

- **Ekstraksi Fitur Bioakustik (384 dimensi):** Resampling ke 22,05 kHz mono, 64 pita Mel-Spectrogram, normalisasi energi dinamis **PCEN** (*Per-Channel Energy Normalization*), statistik temporal (320 fitur), serta spektrum kejadian pada 15% frame berenergi tertinggi di pita 1–9 kHz (64 fitur).
- **Validasi & Model Terdekoplasi (`D1_Consensus`):** Evaluasi memakai *4-Fold Group-Balanced CV* deterministik per `source_group`. Label spesies dikenal diprediksi dengan **LightGBM**, sedangkan skor penolakan `Unknown` dihitung melalui probabilitas konsensus antara LightGBM dan **RBF-SVC** berbasis jarak, dengan ambang penolakan τ = 0,9076 (`q* = 0,10`) yang dikalibrasi via simulasi *Leave-One-Species-Out* (LOSO).

## Hasil

- Konfigurasi final `D1_Consensus` meraih **Closed-Set Macro-F1 OOF 0,8766** (akurasi agregat 94,25%; F1 Cendrawasih naik dari 0,6552 menjadi 0,7308 dibanding baseline Regresi Logistik) dan **Open-Set Unknown AUROC rata-rata 0,9067**.
- Pada 814 klip uji, model menghasilkan skor **Kaggle Public Leaderboard 0,68053** dengan kestabilan numerik 99,39% (809/814 prediksi identik di bawah uji perturbasi `10⁻⁷`).
- Keterbatasan dicatat secara eksplisit dalam laporan tim: 4 dari 15 kelompok rekaman memiliki akurasi OOF di bawah 67% akibat interferensi lokasi dan minimnya sampel Cendrawasih (83 klip).
