# Script Presentasi (10 Menit) — Pembelajaran Pemrograman 1
**Tema:** Membangun Website Portofolio dari Nol dengan HTML, CSS, dan JavaScript  
**Pembagian Peran:**
- **Presenter 1 (UI/UX):** Membahas konsep visual, tata letak (*layout*), warna, tipografi, dan pengalaman pengguna (*user experience*).
- **Presenter 2 (Programming):** Membahas struktur folder, kode HTML semantik, styling CSS, dan logika interaktif JavaScript.

---

## Ringkasan Pembagian Waktu (Total: 10 Menit)

| Waktu | Segmen | Fokus Pembahasan |
|---|---|---|
| **00:00 – 01:00** | 1. Pembukaan & Konsep Proyek | Tujuan belajar web dari nol & struktur folder |
| **01:00 – 03:00** | 2. Portal Utama (`index.html`) | Hub ala Linktree, tema Corporate-Minimalist & animasi skeleton |
| **03:00 – 06:00** | 3. Portofolio 1 (`portfolio-1/`) | Desain profil ala LinkedIn, grid 70/30, array JS & pop-up modal |
| **06:00 – 09:00** | 4. Portofolio 2 (`portfolio-2/`) | Desain Editorial, CSS tokens, grid responsif & galeri proyek |
| **09:00 – 10:00** | 5. Kesimpulan & Penutup | Pelajaran utama & penutup |

---

## 1. Pembukaan & Konsep Proyek (00:00 – 01:00)
*(Tampilkan struktur folder proyek di layar)*

- **[UI/UX]:**  
  "Selamat pagi/siang teman-teman dan Bapak/Ibu dosen. Hari ini kami akan mempresentasikan proyek pembelajaran **Pemrograman 1** kami, yaitu membangun dua website portofolio sekaligus beserta satu halaman portal utama dari nol. Fokus kami adalah membuktikan bahwa hanya dengan fondasi **HTML, CSS, dan JavaScript**, kita bisa membuat tampilan web yang rapi, modern, dan punya karakter desain yang berbeda."

- **[Programming]:**  
  "Dari sisi teknis, kami sengaja memisahkan proyek ini menjadi tiga bagian agar kodenya terstruktur dan mudah dirawat: ada satu file `index.html` utama sebagai pintu masuk, lalu sub-folder `portfolio-1/` dan `portfolio-2/` yang masing-masing punya file `index.html`, `style.css`, dan `script.js` sendiri. Tujuannya supaya kita terbiasa memisahkan struktur, tampilan, dan logika."

---

## 2. Halaman Portal Utama — Linktree Hub (01:00 – 03:00)
*(Buka `index.html` di browser, tunjukkan mode Light & Dark, lalu klik salah satu kartu untuk demo skeleton)*

- **[UI/UX]:**  
  "Saat website dibuka, pengunjung tidak langsung bingung mau lihat karya siapa, karena mereka disambut halaman **Portfolio Hub** ala Linktree. Untuk desainnya, kami memilih gaya **Corporate-Minimalist**—latar bersih, garis tepi tipis, dan hirarki teks yang jelas supaya fokus pengunjung langsung tertuju ke dua kartu profil. Kami juga menyediakan tombol **Dark Mode / Light Mode** di pojok kanan atas untuk kenyamanan mata."

- **[Programming]:**  
  "Halaman utama ini ditulis dalam satu file `index.html` menggunakan **HTML5 semantik** (`<header>`, `<main>`, `<section>`, `<footer>`) dan **Tailwind CSS via CDN** untuk layout grid 2 kolom yang otomatis turun jadi 1 kolom di HP.  
  Untuk temanya, kami pakai **CSS Variables (`:root`)** dan class `.dark-mode` yang statusnya disimpan di `localStorage`, jadi pilihan tema pengguna tetap diingat.  
  Yang menarik, saat kartu diklik, kami menambahkan **animasi Framer-style skeleton**: JavaScript menahan perpindahan halaman selama sekitar `420ms` sambil menampilkan efek *shimmer* (`transform: translateX`) sebelum mengarahkan langsung ke `./portfolio-1/index.html` atau `./portfolio-2/index.html`."

---

## 3. Portofolio 1 — Gaya Profil LinkedIn (03:00 – 06:00)
*(Klik kartu Raka Pratama, scroll dari Header Card ke Tentang, Unggulan, klik salah satu proyek untuk buka Modal, lalu tunjukkan tombol Salin Email)*

- **[UI/UX]:**  
  "Website pertama adalah portofolio **Junior Data Analyst** yang tata letaknya meniru halaman profil **LinkedIn** secara presisi. Kenapa LinkedIn? Karena rekruter sudah sangat familiar dengan polanya.  
  Kami memakai warna latar abu-abu hangat `#F4F2EE`, kartu putih dengan sudut membulat, serta biru khas LinkedIn `#0A66C2`. Di atas ada *cover banner* dan foto profil bulat yang menumpuk (*overlapping*), lengkap dengan kotak status `#OpenToWork`. Di bawahnya dibagi menjadi **layout 2 kolom**: 70% kolom utama untuk Tentang, 4 Proyek Unggulan, Pengalaman, dan Keahlian; lalu 30% sidebar kanan untuk Kontak, Bahasa, dan tautan ke profil rekan."

- **[Programming]:**  
  "Pada `portfolio-1/`, kami memisahkan kode menjadi 3 file:
  1. `index.html` untuk kerangka kartu dan grid `7fr : 3fr`.
  2. `style.css` untuk mengatur `z-index` foto profil agar berada di atas *cover banner*, garis pemisah antar daftar, serta animasi transisi modal.
  3. `script.js` tempat kami menyimpan **4 studi kasus proyek** dalam bentuk **Array of Objects**. Jadi daripada menulis HTML kartu proyek berulang-ulang, JavaScript melakukan `.map()` untuk merender grid 2x2 secara otomatis. Saat tombol *'Lihat Detail Studi Kasus'* diklik, modal akan terbuka dan datanya diisi dinamis sesuai ID proyek yang diklik. Ada juga fitur **Salin Email** menggunakan `navigator.clipboard.writeText()` yang memunculkan notifikasi *toast* di pojok kanan bawah."

---

## 4. Portofolio 2 — Gaya Editorial Minimalis (06:00 – 09:00)
*(Klik tautan "Lihat Profil" Maria Luné di sidebar atau kembali ke Hub lalu buka `portfolio-2/index.html`)*

- **[UI/UX]:**  
  "Berbeda 180 derajat dari Portofolio 1 yang sangat korporat, website kedua ini adalah portofolio **Web & Product Designer** dengan pendekatan **Editorial Minimalis**.  
  Palet warnanya memakai gading hangat (*warm ivory*), hijau *olive-sage*, dan aksen emas lembut. Tipografinya memadukan font *serif* klasik (`Cormorant Garamond`) untuk judul besar dan *sans-serif* (`Plus Jakarta Sans`) untuk teks bacaan. Ciri khas utamanya adalah bingkai foto berbentuk lengkungan (*arch frame*), pita kemampuan berwarna *olive-sage*, kartu proyek dengan gambar penuh, dan bagian proses desain 5 langkah (*Discover* sampai *Deliver*)."

- **[Programming]:**  
  "Di `portfolio-2/`, struktur CSS-nya kami buat lebih modular dengan memisahkan `tokens.css` (khusus variabel warna dan font) dan `base.css` (reset layout & aksesibilitas seperti `:focus-visible` dan `prefers-reduced-motion`).  
  Untuk grid proyek 3 kolom, kami memakai CSS Grid dengan `minmax(0, 1fr)` agar gambar tidak melebar keluar layar di ukuran kecil. Sama seperti Portofolio 1, daftar proyek di `portfolio-2/script.js` juga disimpan dalam *array* dan memiliki *pop-up modal* interaktif untuk menampilkan ringkasan serta *deliverables* proyek."

---

## 5. Kesimpulan & Penutup (09:00 – 10:00)

- **[UI/UX]:**  
  "Dari proyek ini, kami belajar bahwa desain web yang baik tidak selalu harus rumit—yang terpenting adalah **konsistensi warna, tipografi, dan tata letak** yang sesuai dengan target audiensnya, baik itu gaya korporat LinkedIn maupun gaya editorial."

- **[Programming]:**  
  "Dan dari sisi pemrograman, membangun proyek ini dari nol melatih kami memahami hubungan antara **HTML semantik** sebagai kerangka, **CSS Grid/Flexbox & Variables** untuk tampilan responsif, serta **JavaScript DOM & Array of Objects** untuk membuat halaman yang hidup dan interaktif.  
  Sekian presentasi dari kami, terima kasih atas perhatiannya. Jika ada pertanyaan, kami persilakan."
