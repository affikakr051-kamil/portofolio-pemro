# Portofolio Pemro — Portal & Dual Portfolio Website

Repositori ini berisi **1 halaman utama (Portal Hub ala Linktree)** dan **2 website portofolio terpisah** yang dapat dibuka langsung secara lokal maupun di-deploy ke GitHub Pages / Netlify.

## Struktur Folder

```text
portofolio/
├── index.html          # Halaman utama (Portal Hub ala Linktree + animasi Framer skeleton)
├── portfolio-1/        # Portofolio 1: Junior Data Analyst (gaya profil LinkedIn)
│   ├── index.html
│   ├── style.css
│   └── script.js
└── portfolio-2/        # Portofolio 2: Web & Product Designer (gaya editorial)
    ├── index.html
    ├── tokens.css
    ├── base.css
    ├── style.css
    └── script.js
```

---

## Panduan Pengeditan Isi Konten

### 1. Mengubah Halaman Utama (Portal Hub — `index.html`)
Buka file `index.html` di folder utama:
- **Judul & Subjudul Portal:** Edit tag `<h1>` dan `<p>` di dalam `<main>`.
- **Kartu Profil 1 & 2:**
  - Ganti foto profil pada atribut `src="..."` di tag `<img>`.
  - Ubah nama (`<h2>`), spesialisasi (`<p>`), dan deskripsi singkat.
  - Pastikan atribut `href` tetap mengarah ke `./portfolio-1/index.html` dan `./portfolio-2/index.html` agar langsung membuka halaman (bukan listing direktori).
- **Tautan GitHub Footer:** Ganti `href="https://github.com"` pada `<footer>` dengan URL repositori Anda.

### 2. Mengubah Portofolio 1 (`portfolio-1/` — Gaya LinkedIn)
1. **Biodata, Foto, Pengalaman & Kontak (`portfolio-1/index.html`):**
   - **Cover Banner & Foto Profil:** Ganti URL `src="..."` pada `.li-cover-banner img` dan `.li-avatar-wrap img`.
   - **Nama, Headline, Lokasi:** Edit bagian Header Card (`<h1>Taufik Alwan</h1>`, headline, lokasi, dan kotak `#OpenToWork`).
   - **Tentang, Pengalaman, Lisensi & Sertifikasi, Keahlian:** Edit langsung teks di masing-masing `<section>`.
   - **Informasi Kontak & Rekan (`#contact-card` & Sidebar):** Ganti alamat email pada teks maupun atribut `data-email="..."` di tombol `#copy-email-btn`, serta tautan LinkedIn, GitHub, Kaggle, dan Tableau Public.
2. **4 Studi Kasus Proyek & Pop-Up Modal (`portfolio-1/script.js`):**
   - Edit array `const projects = [ ... ]` di bagian atas `portfolio-1/script.js`.
   - Setiap objek proyek memiliki properti:
     - `category`, `title`, `metric`, `summary`
     - `tools` (array nama tools, misal `["SQL", "Python", "Tableau"]`)
     - `problem` (Latar Belakang Masalah)
     - `methodology` (Metodologi Analisis)
     - `insights` (array poin Key Insights & Dampak Bisnis)
     - `githubUrl` & `dashboardUrl` (tautan pada modal)

### 3. Mengubah Portofolio 2 (`portfolio-2/` — Gaya Editorial)
1. **Profil, Tentang, Proses Desain & Kontak (`portfolio-2/index.html`):**
   - Edit nama (`Affika Kamilia Rosyida`), peran, deskripsi hero, daftar tools, 5 langkah proses desain, serta email & tautan sosial media di `<footer>`.
   - Ganti foto potret arch pada hero dan foto interior pada bagian *About Me* melalui atribut `src="..."`.
2. **Proyek Pilihan & Modal (`portfolio-2/script.js`):**
   - Edit array `const selectedProjects = [ ... ]` untuk mengubah judul, kategori, gambar, ringkasan, daftar *deliverables*, dan tautan *live showcase*.
3. **Warna & Tipografi (`portfolio-2/tokens.css`):**
   - Ubah variabel di `:root` (seperti `--bg-ivory`, `--bg-sage`, `--accent-gold`, `--font-display`) untuk menyesuaikan palet warna dan font secara global.

---

## Cara Menjalankan Secara Lokal
- Cukup klik dua kali `index.html` di browser, atau jalankan server lokal sederhana:
  ```bash
  npx serve .
  ```
- Untuk publikasi gratis, aktifkan **GitHub Pages** pada branch `main` (root `/`).
