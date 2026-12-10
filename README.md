# Portofolio Sains Data — Bahrur Rizqi

Situs portofolio statis menggunakan **Astro** dan **CSS murni** (tanpa framework UI, tanpa JavaScript di sisi klien, serta font lokal via `@fontsource`). Seluruh konten berada di folder `content/`.

## Menjalankan di Lokal

```bash
npm install
npm run dev
```

Untuk memeriksa hasil build statis:

```bash
npm run build
npm run preview
```

## Cara Menambah Proyek Baru

Cukup buat **satu file Markdown baru** di dalam folder `content/projects/`, misalnya `content/projects/prediksi-banjir.md`:

```markdown
---
title: "Prediksi Debit Banjir Harian dengan XGBoost"
year: 2026
summary: "Model regresi berbasis data curah hujan 5 tahun yang mencapai RMSE 12,4 m³/s."
method: "XGBoost + TimeSeriesSplit"
resultMetric: "RMSE 12,4 m³/s (turun 18% dari baseline)"
featured: true
order: 1
repoUrl: "https://github.com/AiRizzqi/nama-repo"
resultImage: "/images/proyek/prediksi-banjir.png"
resultCaption: "Perbandingan debit aktual vs prediksi pada data uji 60 hari."
---

## Masalah

Jelaskan permasalahan nyata yang diselesaikan.

## Data

Sebutkan sumber data, jumlah baris/kolom, periode, dan pembersihan data.

## Metode

Jelaskan baseline, model yang diuji, dan skema validasi.

## Hasil

Sebutkan angka metrik evaluasi dan temuan utama.
```

### Catatan Field Frontmatter
- `featured: true` menampilkan proyek di Beranda (maksimal 3 proyek teratas berdasarkan `order` terkecil lalu `year` terbaru).
- `resultImage`: taruh gambar atau grafik hasil ke `public/images/proyek/`, lalu isi path-nya (mis. `"/images/proyek/grafik.png"`). Jika dikosongkan (`""`), halaman detail menampilkan ruang placeholder yang siap diisi.

## Cara Mengganti Profil & Menambah Foto

1. Taruh foto profil asli ke `public/images/profil.jpg`.
2. Buka `content/profile.json`, isi `"photo": "/images/profil.jpg"`, dan lengkapi field `"bio"`.

## Deploy ke GitHub Pages

1. Push repositori ini ke GitHub pada branch `main`.
2. Buka **Settings → Pages** di repositori GitHub Anda, lalu ubah **Source** menjadi **GitHub Actions**.
3. Workflow di `.github/workflows/deploy.yml` otomatis membangun situs ke folder `dist/` dan menyesuaikan `ASTRO_BASE` baik untuk repositori root (`AiRizzqi.github.io`) maupun sub-repositori (`AiRizzqi.github.io/<nama-repo>`).
