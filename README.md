# Portofolio Sains Data — Bahrur Rizqi

Situs portofolio statis menggunakan **Astro** dan **CSS murni** (tanpa framework UI, tanpa JavaScript di sisi klien, serta font lokal via `@fontsource`). Seluruh konten proyek dan profil disimpan di folder `content/` agar mudah diperbarui kapan saja.

- **Alamat situs (GitHub Pages):** `https://airizzqi.github.io/`
- **Kontrak desain & token visual:** [`DESIGN.md`](./DESIGN.md)

## Struktur Folder

```text
├── .github/workflows/deploy.yml   # Build & deploy otomatis ke GitHub Pages
├── content/
│   ├── profile.json               # Nama, afiliasi, bio, foto, dan tautan kontak
│   ├── certificates.json          # Daftar sertifikat untuk galeri geser horizontal
│   └── projects/*.md              # 1 file Markdown = 1 proyek
├── public/images/
│   ├── Image.jpeg                 # Foto profil
│   ├── proyek/                    # Grafik atau gambar hasil proyek
│   └── sertifikat/                # Gambar sertifikat (.webp / .png / .jpg)
├── src/
│   ├── content.config.ts          # Skema validasi koleksi proyek
│   ├── layouts/BaseLayout.astro   # Navigasi, container 65ch, footer
│   ├── styles/global.css          # Token warna (light & dark mode sistem)
│   └── pages/                     # Beranda, Proyek, Detail Proyek, Kontak
├── DESIGN.md                      # Panduan sistem desain antarhalaman
└── astro.config.mjs
```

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
demoUrl: "https://..." # opsional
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
- `resultImage`: taruh gambar atau grafik hasil ke `public/images/proyek/`, lalu isi path-nya (mis. `"/images/proyek/grafik.png"`). Jika dikosongkan (`""`), blok gambar tidak ditampilkan di halaman detail.

## Cara Menambah Sertifikat

1. Simpan gambar sertifikat (disarankan `.webp` atau `.jpg`) ke `public/images/sertifikat/`.
2. Tambahkan satu entri objek baru (`title`, `issuer`, `date`, `image`, `alt`, `caption`) ke [`content/certificates.json`](./content/certificates.json).

## Cara Mengganti Profil & Foto

1. Taruh foto profil ke `public/images/` (saat ini memakai `/images/Image.jpeg`).
2. Perbarui `photo`, `bio`, atau tautan kontak di [`content/profile.json`](./content/profile.json).

## Deploy ke GitHub Pages

1. Push perubahan ke branch `main`.
2. Pastikan **Settings → Pages → Build and deployment → Source** disetel ke **GitHub Actions**.
3. Workflow di [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) otomatis menjalankan `npm run build` ke folder `dist/` dan menyesuaikan `ASTRO_BASE` baik untuk repositori root (`AiRizzqi.github.io`) maupun sub-repositori (`AiRizzqi.github.io/<nama-repo>`).
