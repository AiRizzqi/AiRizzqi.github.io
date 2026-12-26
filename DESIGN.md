---
version: alpha
name: Bahrur Rizqi — Portofolio Sains Data
description: Portofolio personal mahasiswa Sains Data ITS angkatan 2025 dengan tata letak satu kolom bergaya catatan riset statistik.
colors:
  ground: "#FAFAFA"
  surface: "#F1F2F4"
  ink: "#181A1F"
  muted: "#525866"
  accent: "#0B4F8C"
  highlight: "#8A5A00"
  darkGround: "#161719"
  darkSurface: "#1F2124"
  darkInk: "#ECEEF2"
  darkMuted: "#A0A6B2"
  darkAccent: "#6BA8E5"
  darkHighlight: "#D9A441"
typography:
  display:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "2rem"
    fontWeight: "600"
    letterSpacing: "-0.02em"
  body:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "1rem"
    lineHeight: "1.65"
  mono:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
rounded:
  sm: "4px"
  md: "6px"
spacing:
  sm: "0.75rem"
  md: "1.5rem"
  lg: "3rem"
---

## Overview

Portofolio personal milik Bahrur Rizqi, mahasiswa Sains Data Institut Teknologi Sepuluh Nopember (ITS) angkatan 2025, untuk pembaca rekruter teknis, dosen pembimbing, dan rekan tim lomba. Estetika diambil dari catatan riset statistik dan working paper: kolom bacaan tunggal selebar maksimal `65ch`, rata kiri, kontras kertas dan tinta netral, serta penataan angka dengan `tabular-nums`.

## Colors

- **Ground (`#FAFAFA` / dark `#161719`):** Kertas putih netral dingin / arang netral tanpa rona krem atau biru-abu-abu.
- **Surface (`#F1F2F4` / dark `#1F2124`):** Latar halus untuk bingkai gambar/grafik hasil dan blok kode.
- **Ink (`#181A1F` / dark `#ECEEF2`):** Teks utama dengan rasio kontras di atas 12:1 pada kedua mode.
- **Muted (`#525866` / dark `#A0A6B2`):** Tahun, keterangan gambar, dan tautan sekunder (kontras WCAG AA di atas 5:1).
- **Accent (`#0B4F8C` / dark `#6BA8E5`):** Aksen 1 untuk tautan aktif, penanda halaman di navigasi, dan garis fokus keyboard.
- **Highlight (`#8A5A00` / dark `#D9A441`):** Aksen 2 (dipakai sangat hemat) untuk menandai ringkasan metrik/hasil terukur pada halaman proyek.

## Typography

- **Judul (`h1`, `h2`, `h3`):** `Literata` (lokal via `@fontsource/literata`, fallback `Georgia, serif`). Skala tegas dengan jarak baris rapat (`1.2`–`1.3`).
- **Teks isi & navigasi:** `IBM Plex Sans` (lokal via `@fontsource/ibm-plex-sans`, fallback `system-ui, sans-serif`) dengan `font-variant-numeric: tabular-nums` pada daftar tahun dan angka metrik.
- **Kode & nama metrik teknis di dalam teks proyek:** `IBM Plex Mono` hanya untuk potongan kode atau nama kolom dataset, bukan untuk label dekoratif UI.

## Layout

- Satu kolom rata kiri dengan lebar maksimal `65ch` untuk teks utama, navigasi, dan daftar proyek.
- Area grafik/gambar hasil (`figure`) di halaman detail proyek boleh melebar hingga `74ch` di layar lebar agar plot evaluasi model terbaca jelas.
- Navigasi teks biasa di kiri atas (`Beranda`, `Proyek`, `Kontak`) tanpa hamburger menu di desktop, tetap rapi pada layar ponsel tanpa menu dropdown berbasis JS.

## Elevation & Depth

- Datar: tanpa bayangan tebal (`box-shadow`), tanpa gradien, dan tanpa `backdrop-blur`. Pemisahan hierarki hanya memakai ruang kosong (`margin`), garis tipis `1px solid`, dan perbedaan nada permukaan (`--surface`).

## Shapes

- Sudut tegas hingga kecil: `0px` pada garis pemisah daftar, `4px` pada bingkai grafik/kode, kartu sertifikat geser horizontal, dan tombol fokus, `50%` (atau `6px`) untuk bingkai foto profil persegi.

## Do's and Don'ts

- Gunakan token dan header/footer yang sama di seluruh halaman.
- Jangan memakai label ALL-CAPS di atas judul, kata beraksen warna tunggal di headline, penomoran dekoratif `01/02/03`, tanda panah `→` di setiap tautan, kartu grid 3 kolom seragam, emoji sebagai ikon, maupun animasi masuk per bagian.
- Jangan memakai kata klise ("passionate", "cutting-edge", "seamless", "leverage", "journey").
