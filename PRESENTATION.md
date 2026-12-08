# Script Presentasi (10 Menit) — Pembelajaran Pemrograman 1
**Tema:** Membangun Website Portofolio dari Nol dengan HTML, CSS, dan JavaScript  
**Alur Presentasi (Berurutan, Tidak Bergantian per Bagian):**
1. **Menit 00:00 – 05:00:** **Presenter 1 (UI/UX)** membawakan seluruh pembahasan desain dari awal hingga selesai.
2. **Menit 05:00 – 10:00:** **Presenter 2 (Programming)** membawakan seluruh pembahasan kodingan dari awal hingga penutup.

---

## BAGIAN 1: PRESENTASI UI/UX (Menit 00:00 – 05:00)
*Dibawakan penuh oleh **Presenter 1 (UI/UX)** sampai tuntas.*

### 1.1 Pembukaan & Tujuan Desain (00:00 – 00:45)
*(Layar: Buka `index.html` Portal Hub)*

> "Selamat pagi/siang teman-teman dan Bapak/Ibu dosen. Hari ini kami akan mempresentasikan proyek pembelajaran **Pemrograman 1** kami: membangun dua website portofolio beserta satu halaman portal utama dari nol hanya dengan **HTML, CSS, dan JavaScript**.  
>  
> Di bagian pertama ini, saya akan membahas seluruh aspek **UI/UX** dari ketiga halaman tersebut—mulai dari halaman Portal Hub, Portofolio 1, hingga Portofolio 2—sebelum nanti dilanjutkan oleh rekan saya di bagian pemrograman."

### 1.2 UI/UX Portal Utama — Linktree Hub (00:45 – 02:00)
*(Layar: Tunjukkan tampilan Light Mode & Dark Mode di `index.html`, lalu arahkan kursor ke kartu)*

> "Saat website pertama kali dibuka, pengunjung disambut oleh halaman **Portal Hub** ala Linktree. Secara UX, tujuannya agar pengunjung langsung bisa memilih portofolio siapa yang ingin dilihat tanpa tersesat.  
>  
> Untuk gaya visualnya, kami memilih konsep **Corporate-Minimalist**: latar belakang bersih, garis tepi tipis (*hairline border*), dan tipografi **Inter** yang tegas supaya fokus langsung tertuju ke dua kartu profil. Kami juga menambahkan tombol **Light Mode dan Dark Mode** di pojok kanan atas untuk kenyamanan mata. Saat kartu diklik, ada transisi *skeleton loading* singkat sebelum masuk ke halaman portofolio tujuan, sehingga perpindahan terasa halus dan tidak kaku."

### 1.3 UI/UX Portofolio 1 — Gaya Profil LinkedIn (02:00 – 03:30)
*(Layar: Klik kartu Taufik Alwan, scroll dari Header Card ke Tentang, Unggulan, buka 1 Modal proyek, lalu tunjukkan sidebar kanan)*

> "Masuk ke **Portofolio 1** untuk profil **Junior Data Analyst**. Di sini kami meniru tata letak halaman profil **LinkedIn** secara presisi. Alasannya sederhana: rekruter dan HR sudah sangat terbiasa dengan pola LinkedIn, sehingga mereka bisa langsung menemukan informasi penting dalam hitungan detik.  
>  
> Palet warnanya memakai abu-abu hangat `#F4F2EE`, kartu putih `#FFFFFF`, dan aksen biru khas LinkedIn `#0A66C2`. Di bagian atas ada *cover banner* dan foto profil bulat yang menumpuk (*overlapping*), tombol kapsul, serta kotak status `#OpenToWork`.  
>  
> Di bawahnya, kami pakai **layout 2 kolom (70% utama, 30% sidebar)**: sisi kiri berisi Tentang, 4 Proyek Unggulan dalam grid 2x2 yang bisa diklik untuk membuka **Pop-Up Modal** studi kasus, Pengalaman, Sertifikasi, dan Keahlian. Sisi kanan berisi Kontak cepat, Bahasa, dan kartu rekomendasi untuk berpindah ke Portofolio 2."

### 1.4 UI/UX Portofolio 2 — Gaya Editorial Minimalis (03:30 – 05:00)
*(Layar: Klik "Lihat Profil" Affika Kamilia Rosyida di sidebar, scroll dari Hero ke Selected Projects, About, dan Process)*

> "Terakhir dari sisi UI/UX adalah **Portofolio 2** untuk profil **Web & Product Designer**. Desainnya kami buat kontras 180 derajat dari Portofolio 1: menggunakan gaya **Editorial Minimalis**.  
>  
> Palet warnanya memakai gading hangat (*warm ivory*), hijau *olive-sage*, dan aksen emas lembut. Tipografinya memadukan font *serif* klasik (`Cormorant Garamond`) untuk judul besar dan *sans-serif* (`Plus Jakarta Sans`) untuk teks bacaan agar terasa seperti majalah desain. Ciri khasnya ada pada bingkai foto lengkung (*arch frame*), pita kemampuan *olive-sage*, 3 kartu proyek berfoto penuh, dan alur kerja 5 langkah dari *Discover* sampai *Deliver*.  
>  
> Sekian pembahasan UI/UX dari saya. Selanjutnya, penjelasan teknis dan kodingannya akan dibawakan oleh rekan saya."

---

## BAGIAN 2: PRESENTASI PROGRAMMING (Menit 05:00 – 10:00)
*Dibawakan penuh oleh **Presenter 2 (Programming)** sampai selesai.*

### 2.1 Struktur Folder & Arsitektur Proyek (05:00 – 05:45)
*(Layar: Tampilkan struktur folder di editor / VS Code)*

> "Terima kasih. Sekarang kita masuk ke bagian **Programming**.  
>  
> Agar proyek mudah dikelola, kami memisahkan struktur folder menjadi tiga bagian: `index.html` di folder utama sebagai Portal Hub, lalu folder `portfolio-1/` dan `portfolio-2/` yang masing-masing berdiri sendiri dengan file `index.html`, `style.css`, dan `script.js`. Pemisahan ini membuat kita bisa menerapkan tema yang sangat berbeda di setiap portofolio tanpa saling bentrok."

### 2.2 Kodingan Portal Utama — `index.html` (05:45 – 07:00)
*(Layar: Tunjukkan bagian `<style>` tokens, `.dark-mode`, dan `<script>` skeleton di `index.html`)*

> "Halaman Portal Hub kami bangun dalam **satu file tunggal `index.html`** memakai **HTML5 semantik** (`<header>`, `<main>`, `<section>`, `<footer>`) dan **Tailwind CSS via CDN** untuk membuat grid 2 kolom di desktop yang otomatis menjadi 1 kolom di mobile.  
>  
> Untuk fitur **Light & Dark Mode**, seluruh warna disimpan dalam **CSS Variables (`:root`)** dan ditimpa oleh class `html.dark-mode`. Pilihan pengguna disimpan di `localStorage`, jadi saat halaman di-refresh, temanya tidak berubah.  
>  
> Untuk **animasi Framer-style skeleton**, JavaScript mencegat event `click` pada kartu portofolio, mengaktifkan overlay skeleton dengan animasi `transform: translateX()` selama `420ms`, lalu mengarahkan browser ke `./portfolio-1/index.html` atau `./portfolio-2/index.html`."

### 2.3 Kodingan Portofolio 1 — `portfolio-1/` (07:00 – 08:30)
*(Layar: Tunjukkan `portfolio-1/style.css` bagian banner/avatar, dan `portfolio-1/script.js` bagian array `projects` & modal)*

> "Di `portfolio-1/`, kami memisahkan struktur, gaya, dan logika ke 3 file:
> 1. Di `index.html`, layout 2 kolom dibuat dengan CSS Grid `lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)]` agar proporsi 70/30 terjaga di desktop dan menumpuk rapi di HP.
> 2. Di `style.css`, kami menggunakan `position: relative` dan `z-index: 10` pada `.li-avatar-wrap` dengan `margin-top: -76px` supaya foto profil bulat menumpuk rapi di atas *cover banner* tanpa tertutup gambar latar.
> 3. Di `script.js`, data **4 studi kasus proyek** disimpan dalam **Array of Objects**. JavaScript merender kartu-kartu proyek menggunakan `.map()`, lalu saat tombol diklik, fungsi `openProjectModal()` mengisi isi modal secara dinamis berdasarkan `id` proyek. Kami juga memakai `navigator.clipboard.writeText()` untuk fitur **Salin Email** disertai notifikasi *toast*."

### 2.4 Kodingan Portofolio 2 — `portfolio-2/` (08:30 – 09:30)
*(Layar: Tunjukkan `portfolio-2/tokens.css`, `base.css`, dan `script.js`)*

> "Pada `portfolio-2/`, struktur CSS-nya kami pecah lebih modular: `tokens.css` khusus untuk variabel warna, font, dan radius lengkung (`border-radius: 9999px 9999px 0 0` untuk bingkai *arch*), sementara `base.css` menangani reset CSS, `overflow-x: clip` agar tidak ada scroll samping, serta dukungan aksesibilitas `:focus-visible` dan `prefers-reduced-motion`.  
>  
> Sama seperti Portofolio 1, `portfolio-2/script.js` juga menggunakan *array of objects* untuk merender 3 kartu proyek unggulan dan menghubungkannya ke *pop-up modal* detail proyek."

### 2.5 Kesimpulan & Penutup (09:30 – 10:00)

> "Sebagai penutup, dari pembelajaran Pemrograman 1 ini kami memahami bahwa hanya dengan **HTML semantik, CSS Variables/Grid, dan Vanilla JavaScript (DOM & Array of Objects)**, kita sudah bisa membangun website yang responsif, interaktif, dan memiliki identitas desain yang kuat.  
>  
> Sekian presentasi dari kelompok kami. Terima kasih atas perhatiannya, jika ada pertanyaan kami persilakan."
