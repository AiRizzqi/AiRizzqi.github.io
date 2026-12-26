---
title: "Sistem Penjadwalan Bebas Konflik dengan Algoritma Graph Greedy"
year: 2026
summary: "Aplikasi Streamlit untuk Mini Project EAS Matematika Diskrit (ITS) yang membandingkan pewarnaan graf Basic Greedy, Welsh-Powell, dan DSatur pada jadwal ujian Sains Data tanpa bentrok."
method: "Python, NetworkX, Graph Coloring (Basic Greedy, Welsh-Powell, DSatur), Streamlit"
resultMetric: "58/58 pytest PASS; pada jadwal padat (16 MK, 58 konflik) DSatur & Welsh-Powell hemat 3 slot (4 vs 7 slot)"
featured: false
order: 4
repoUrl: "https://github.com/AiRizzqi/mini-project-graph-greedy"
demoUrl: "https://graph-greedy.streamlit.app/"
resultImage: "/images/proyek/graph-greedy-comparison.png"
resultCaption: "Perbandingan jumlah slot waktu yang dibutuhkan Basic Greedy, Welsh-Powell, dan DSatur pada 4 skenario preset dengan 0 konflik."
---

## Masalah

Penyusunan jadwal ujian atau pemakaian ruang lab rentan mengalami bentrok saat jumlah mata kuliah meningkat dan beberapa kegiatan berbagi peserta yang sama. Proyek tim **Mini Project EAS Matematika Diskrit** (Bahrur Rizqi, Ihsan Dhafinsyah, Evan Rakadani) memodelkan bentrok tersebut sebagai *conflict graph* untuk mencari jumlah slot waktu minimum tanpa bentrok sekaligus mematuhi batas kapasitas ruangan.

## Data

Sistem menyediakan 4 dataset preset berbasis kurikulum 2023–2028 S1 Sains Data ITS: `eas_kecil` (6 MK, 8 konflik), `eas_sedang` (12 MK, 23 konflik), `eas_padat` (16 MK, 58 konflik), dan `rapat_lab` (10 sesi, 15 konflik), ditambah dukungan editor manual serta unggah/ekspor berkas CSV dan Excel (`.xlsx`).

## Metode

Tiga algoritma pewarnaan graf diimplementasikan di `src/algorithms.py` beserta pelacakan langkah demi langkah (`step-by-step trace`) dan validator konflik + kapasitas ruangan:
- **Basic Greedy** (`O(V + E)`): mewarnai node sesuai urutan input.
- **Welsh-Powell** (`O(V log V + E)`): mengurutkan node berdasarkan jumlah konflik (*degree*) tertinggi lebih dulu.
- **DSatur** (`O(V² + E)`): memilih node belum terwarnai dengan *saturation degree* (jumlah warna tetangga berbeda) tertinggi secara dinamis.

Visualisasi graf interaktif dibangun dengan layout deterministik (`nx.spring_layout(G, seed=42)`) pada Plotly dan mode drag-and-drop PyVis.

## Hasil

- Seluruh **58 kasus uji otomatis** pada `tests/test_algorithms.py` lulus (`pytest`: `58 passed`), memverifikasi `0` konflik antar-edge dan kepatuhan batas kapasitas ruangan `1–3` kegiatan per slot.
- Pada skenario `eas_padat` (16 MK, 58 konflik), **Welsh-Powell** dan **DSatur** menyusun jadwal hanya dalam **4 slot** (`0,189 ms` dan `0,339 ms`), menghemat **3 slot (42,9%)** dibanding **Basic Greedy** yang membutuhkan **7 slot** (`0,154 ms`).
- Pada `eas_sedang` (12 MK, 23 konflik) dan `rapat_lab` (10 sesi, 15 konflik), **DSatur** konsisten mencapai **3 slot**, sedangkan aplikasi publiknya dideploy di Streamlit Community Cloud.
