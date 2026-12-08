/* ==========================================================================
   script.js — Multi-Portfolio Hub (Linktree Style) + Portfolio Views
   - Tambahkan profil baru cukup dengan menambah objek di array `portfolios`
   - Mendukung URL hash (#raka-pratama, #nadia-kusuma) & switcher di Navbar
   ========================================================================== */

const portfolios = [
  {
    id: "taufik-alwan",
    shortName: "Taufik",
    name: "Taufik Alawan",
    role: "Junior Data Analyst",
    location: "Bandung, Indonesia",
    education: "S1 Data Science",
    focus: "BI & Product Analytics",
    availability: "Hybrid",
    heroHeadline: `Data <span class="ink-blue">Portfolio</span>`,
    heroSubtitle:
      "Mengolah data mentah menjadi insight bisnis yang terukur, visualisasi interaktif, dan rekomendasi strategis berbasis SQL, Python, dan BI.",
    heroImage:
      "https://images.unsplash.com/photo-1695429994385-fab50c7744b3?auto=format&fit=crop&w=1000&q=80",
    profileImage:
      "https://scontent-cgk2-2.cdninstagram.com/v/t51.82787-19/580510713_18349029622203049_8012829522313356135_n.jpg?_nc_cat=110&_nc_map=urlgen_bucketless&ig_cache_key=GPnjmSKpwppgWDBBAGcjQCv-STNvbmNDAQAB0j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=ZjB3QhSb4GoQ7kNvwFiplhB&_nc_oc=AdojYBbDAb5jep_rYOroE0rehT60e8iu6DvO-vQRiZNdVpVJb2Pvl_P3EN9DhHRRZPY&_nc_zt=24&_nc_ht=scontent-cgk2-2.cdninstagram.com&_nc_gid=KE1bD3lbFSxzUxpu9zt50w&_nc_ss=7bbaf&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQWcIwrxYB2YmhCLJAVUEKSGhSwzG4THTdhNzboWyJ7JCQ&oe=6B1DED5E",
    focusNote: "SQL, Python, Tableau, Power BI",
    heroKpis: [
      { label: "Query & ETL", value: "SQL", sub: "PostgreSQL & BigQuery" },
      { label: "Analisis", value: "Python", sub: "Pandas & SciPy" },
      { label: "Visualisasi", value: "BI Tools", sub: "Tableau & Power BI" }
    ],
    bio: "Lulusan Statistika & Bisnis yang berfokus pada analisis data eksploratif, pemodelan SQL, otomasi pelaporan Python, dan perancangan dashboard BI. Terbiasa menjembatani data teknis menjadi keputusan operasional yang mudah dipahami pemangku kepentingan.",
    strengths: [
      { title: "Data Cleaning & ETL", desc: "Menangani missing values, duplikasi, dan normalisasi skema relasional via SQL & Pandas." },
      { title: "Exploratory & Statistical Analysis", desc: "Uji hipotesis A/B testing, analisis kohort, segmentasi RFM, dan korelasi metrik." },
      { title: "Executive BI Storytelling", desc: "Mendesain dashboard Tableau & Power BI yang ringkas untuk keputusan manajemen." }
    ],
    skills: [
      { code: "SQL", name: "SQL & Databases", pct: 90, badgeClass: "bg-blue-600/15 text-blue-400", barClass: "bg-blue-600", desc: "PostgreSQL, BigQuery, CTEs, Window Functions, Query Optimization, & Joins." },
      { code: "PY", name: "Python Analytics", pct: 85, badgeClass: "bg-amber-500/15 text-amber-300", barClass: "bg-amber-400", desc: "Pandas, NumPy, Matplotlib, Seaborn, SciPy, & Scikit-learn." },
      { code: "BI", name: "Tableau & Power BI", pct: 88, badgeClass: "bg-blue-600/15 text-blue-400", barClass: "bg-blue-600", desc: "Data Modeling, DAX Measures, Calculated Fields, Interactive KPIs, & Looker Studio." },
      { code: "XLS", name: "Microsoft Excel", pct: 92, badgeClass: "bg-emerald-500/15 text-emerald-400", barClass: "bg-emerald-500", desc: "Power Query, Pivot Tables, XLOOKUP, Dynamic Arrays, & Automated Reporting." }
    ],
    projects: [
      {
        id: "ecommerce-rfm-churn",
        category: "E-Commerce, Retention Analytics",
        title: "Segmentasi Pelanggan RFM & Prediksi Churn",
        metric: "Studi Kasus Dataset Publik",
        summary: "Analisis transaksi e-commerce menggunakan SQL dan Python untuk mengidentifikasi pelanggan berisiko churn dan merancang strategi retensi berbasis segmen.",
        tools: ["SQL", "Python", "Pandas", "Tableau"],
        chartSvg: `<svg viewBox="0 0 280 84" class="w-full h-20" aria-hidden="true"><rect x="8" y="42" width="28" height="36" rx="4" fill="rgba(229,223,211,0.25)" /><rect x="46" y="28" width="28" height="50" rx="4" fill="rgba(229,223,211,0.4)" /><rect x="84" y="14" width="28" height="64" rx="4" fill="#2563EB" /><rect x="122" y="34" width="28" height="44" rx="4" fill="rgba(37,99,235,0.55)" /><rect x="160" y="50" width="28" height="28" rx="4" fill="rgba(229,223,211,0.22)" /><rect x="198" y="22" width="28" height="56" rx="4" fill="#60A5FA" /><rect x="236" y="10" width="28" height="68" rx="4" fill="#2563EB" /></svg>`,
        problem: "Tim marketing membutuhkan cara untuk membedakan pelanggan loyal dan pelanggan yang mulai jarang bertransaksi agar promosi diskon lebih tepat sasaran.",
        methodology: "Mengekstrak data transaksi menggunakan PostgreSQL (CTE & Window Functions), membersihkan anomali retur di Python (Pandas), lalu menghitung skor Recency, Frequency, dan Monetary (RFM) serta K-Means Clustering.",
        insights: [
          "Memetakan pelanggan ke dalam 5 segmen utama: Champions, Loyal, Potential, At-Risk, dan Hibernating.",
          "Mengidentifikasi jeda antar-pembelian sebagai indikator awal risiko penurunan retensi.",
          "Menyusun rekomendasi kampanye terpersonalisasi per segmen di dashboard Tableau."
        ],
        githubUrl: "https://github.com/rakapratama-analytics/ecommerce-rfm-segmentation",
        dashboardUrl: "https://public.tableau.com"
      },
      {
        id: "supply-chain-inventory",
        category: "Supply Chain, Operations BI",
        title: "Optimasi Stok & Lead Time Gudang Regional",
        metric: "Dashboard Power BI & DAX",
        summary: "Dashboard Power BI dan pemodelan reorder point untuk memantau risiko stockout SKU prioritas sekaligus menyeimbangkan stok antar gudang.",
        tools: ["Power BI", "DAX", "Excel", "SQL"],
        chartSvg: `<svg viewBox="0 0 280 84" class="w-full h-20" aria-hidden="true"><path d="M10 62 L55 48 L100 54 L145 32 L190 36 L235 18 L270 12 L270 78 L10 78 Z" fill="rgba(37,99,235,0.25)" /><polyline fill="none" stroke="#60A5FA" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="10,62 55,48 100,54 145,32 190,36 235,18 270,12" /><circle cx="145" cy="32" r="3.5" fill="#E5DFD3" /><circle cx="270" cy="12" r="4" fill="#2563EB" stroke="#fff" stroke-width="1.5" /></svg>`,
        problem: "Gudang regional perlu visibilitas lebih baik terhadap SKU yang sering kehabisan stok saat musim puncak dan SKU yang menumpuk terlalu lama.",
        methodology: "Menggabungkan data persediaan dan log pengiriman di Power Query & SQL, lalu merancang klasifikasi ABC-XYZ dan kalkulasi Safety Stock dinamis di Power BI menggunakan DAX Measures.",
        insights: [
          "Memisahkan SKU berdasarkan kontribusi nilai (ABC) dan stabilitas permintaan (XYZ).",
          "Menyoroti variabilitas lead time pemasok sebagai pemicu utama keterlambatan pemenuhan.",
          "Menyediakan tampilan peringatan dini stok menipis untuk tim operasional."
        ],
        githubUrl: "https://github.com/rakapratama-analytics/supply-chain-inventory-bi",
        dashboardUrl: "https://app.powerbi.com"
      },
      {
        id: "saas-funnel-ab-test",
        category: "Product Analytics, Growth",
        title: "Analisis Funnel & Uji A/B Onboarding SaaS",
        metric: "Eksperimen Statistik Python",
        summary: "Evaluasi drop-off pada alur registrasi aplikasi SaaS dan pengujian statistik A/B testing untuk meningkatkan aktivasi pengguna baru.",
        tools: ["Python", "SciPy", "BigQuery", "Looker"],
        chartSvg: `<svg viewBox="0 0 280 84" class="w-full h-20" aria-hidden="true"><rect x="16" y="14" width="248" height="12" rx="3" fill="#2563EB" /><rect x="36" y="32" width="208" height="12" rx="3" fill="rgba(37,99,235,0.72)" /><rect x="64" y="50" width="152" height="12" rx="3" fill="rgba(229,223,211,0.55)" /><rect x="92" y="68" width="96" height="12" rx="3" fill="#E5DFD3" /></svg>`,
        problem: "Banyak pengguna trial belum menyelesaikan pengaturan awal workspace dalam 24 jam pertama setelah mendaftar.",
        methodology: "Melakukan event-tracking funnel query di BigQuery, dilanjutkan uji proporsi dua sampel (Z-test, alpha 0.05) di Python (SciPy) untuk membandingkan alur onboarding lama dan baru.",
        insights: [
          "Mengidentifikasi langkah verifikasi tim sebagai titik drop-off terbesar di alur registrasi.",
          "Mengukur signifikansi statistik antara kelompok kontrol dan varian checklist interaktif.",
          "Merangkum metrik aktivasi hari pertama dan retensi lanjutan di Looker Studio."
        ],
        githubUrl: "https://github.com/rakapratama-analytics/saas-onboarding-ab-test",
        dashboardUrl: "https://lookerstudio.google.com"
      },
      {
        id: "retail-sales-forecasting",
        category: "Retail Finance, Forecasting",
        title: "Forecasting Penjualan Ritel & Analisis Margin",
        metric: "Time-Series & Margin Study",
        summary: "Model peramalan permintaan bulanan berbasis time-series dan analisis profitabilitas per kategori produk untuk mendukung perencanaan anggaran.",
        tools: ["Python", "Excel", "Tableau", "SQL"],
        chartSvg: `<svg viewBox="0 0 280 84" class="w-full h-20" aria-hidden="true"><line x1="10" y1="68" x2="270" y2="68" stroke="rgba(255,255,255,0.12)" stroke-width="1" /><polyline fill="none" stroke="#E5DFD3" stroke-width="2" points="10,60 50,52 90,56 130,38 170,42 210,26" /><polyline fill="none" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="5 4" points="210,26 240,18 270,12" /><circle cx="210" cy="26" r="3.5" fill="#E5DFD3" /><circle cx="270" cy="12" r="4" fill="#2563EB" /></svg>`,
        problem: "Tim perencanaan membutuhkan proyeksi penjualan yang mempertimbangkan pola musiman serta kontribusi margin bersih tiap kategori produk.",
        methodology: "Melakukan dekomposisi musiman dan pemodelan SARIMA / Exponential Smoothing di Python pada data historis POS, lalu memvisualisasikan simulasi margin di Tableau & Excel.",
        insights: [
          "Membandingkan akurasi model baseline dan SARIMA menggunakan metrik evaluasi MAPE.",
          "Menemukan kategori produk dengan kontribusi margin tertinggi dibanding volume penjualan.",
          "Menyusun simulasi skenario bundling produk untuk perencanaan kuartalan."
        ],
        githubUrl: "https://github.com/rakapratama-analytics/retail-sales-forecasting",
        dashboardUrl: "https://public.tableau.com"
      }
    ],
    experiences: [
      {
        title: "Data Analyst Intern",
        period: "2025 – Sekarang",
        org: "PT Niaga Digital Nusantara, Jakarta",
        desc: "Mengotomatiskan laporan penjualan mingguan menggunakan SQL & Python serta membangun dashboard retensi pelanggan di Power BI.",
        dotClass: "bg-blue-600"
      },
      {
        title: "Freelance BI & Spreadsheet Specialist",
        period: "2024 – 2025",
        org: "Proyek UMKM & E-Commerce",
        desc: "Membantu klien ritel menyusun sistem pelacakan stok, margin produk, dan analisis performa kampanye berbasis Excel Power Query dan Looker Studio.",
        dotClass: "bg-[#e5dfd3]"
      }
    ],
    certifications: [
      { title: "Google Data Analytics Professional Certificate", detail: "Coursera — SQL, R/Python, Tableau, Data Cleaning", year: "2025", highlight: true },
      { title: "Microsoft Certified: Power BI Data Analyst Associate (Prep)", detail: "Data Modeling, DAX, & Row-Level Security", year: "2025", highlight: true },
      { title: "Belajar Analisis Data dengan Python", detail: "Dicoding Indonesia — Pandas, Matplotlib, Streamlit", year: "2024", highlight: false }
    ],
    email: "raka.pratama@analytics-demo.example",
    linkedinLabel: "linkedin.com/in/rakapratama-data",
    linkedinUrl: "https://linkedin.com",
    githubLabel: "github.com/rakapratama-analytics",
    githubUrl: "https://github.com"
  },
  {
    id: "nadia-kusuma",
    shortName: "Nadia",
    name: "Nadia Kusuma",
    role: "Junior Data Analyst & BI",
    location: "Bandung, Indonesia",
    education: "S1 Sistem Informasi",
    focus: "Marketing & Financial BI",
    availability: "Full-time / Remote",
    heroHeadline: `Business <span class="ink-blue">Intelligence</span>`,
    heroSubtitle:
      "Mengubah data pemasaran, performa kampanye digital, dan laporan keuangan menjadi dashboard eksekutif yang ringkas dan mudah ditindaklanjuti.",
    heroImage:
      "https://images.unsplash.com/photo-1607743386760-88ac62b89b8a?auto=format&fit=crop&w=1000&q=80",
    profileImage:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80",
    focusNote: "BigQuery, Power BI, Looker Studio",
    heroKpis: [
      { label: "Data Warehouse", value: "BigQuery", sub: "SQL & Views" },
      { label: "Pelaporan", value: "Power BI", sub: "DAX & Modeling" },
      { label: "Otomasi", value: "Python", sub: "Pandas & Plotly" }
    ],
    bio: "Lulusan Sistem Informasi dengan ketertarikan kuat pada Marketing Analytics, Customer Journey Attribution, dan Otomasi Dashboard Keuangan. Terbiasa mengolah data multi-channel menjadi laporan KPI mingguan yang akurat.",
    strengths: [
      { title: "Marketing Attribution & ROI", desc: "Menghitung CAC, LTV, dan ROAS lintas kanal iklan digital menggunakan SQL & Python." },
      { title: "Automated BI Pipelines", desc: "Menghubungkan Google Sheets, BigQuery, dan Power BI agar laporan ter-update otomatis." },
      { title: "Stakeholder Communication", desc: "Menyusun executive summary berbasis data untuk tim marketing, produk, dan finance." }
    ],
    skills: [
      { code: "SQL", name: "BigQuery & SQL", pct: 89, badgeClass: "bg-blue-600/15 text-blue-400", barClass: "bg-blue-600", desc: "BigQuery, MySQL, Cohort Queries, Funnel Aggregation, & Scheduled Views." },
      { code: "BI", name: "Power BI & Looker", pct: 93, badgeClass: "bg-blue-600/15 text-blue-400", barClass: "bg-blue-600", desc: "Power BI Service, DAX Time Intelligence, Looker Studio, & Drill-through Reports." },
      { code: "PY", name: "Python & Visualization", pct: 82, badgeClass: "bg-amber-500/15 text-amber-300", barClass: "bg-amber-400", desc: "Pandas, Seaborn, Plotly, & Automated Anomaly Detection Scripts." },
      { code: "XLS", name: "Excel & Financial Model", pct: 90, badgeClass: "bg-emerald-500/15 text-emerald-400", barClass: "bg-emerald-500", desc: "Power Query, Budget vs Actual Variance, Pivot Dashboards, & Macros." }
    ],
    projects: [
      {
        id: "omnichannel-roas",
        category: "Marketing Analytics, Paid Media",
        title: "Optimasi Budget Iklan & Multi-Touch Attribution",
        metric: "Attribution Modeling",
        summary: "Evaluasi efektivitas anggaran iklan di beberapa kanal digital untuk membandingkan model atribusi dan alokasi budget.",
        tools: ["BigQuery", "Looker", "Python", "Excel"],
        chartSvg: `<svg viewBox="0 0 280 84" class="w-full h-20" aria-hidden="true"><rect x="14" y="38" width="32" height="40" rx="4" fill="rgba(229,223,211,0.3)" /><rect x="64" y="18" width="32" height="60" rx="4" fill="#2563EB" /><rect x="114" y="28" width="32" height="50" rx="4" fill="#60A5FA" /><rect x="164" y="46" width="32" height="32" rx="4" fill="rgba(229,223,211,0.22)" /><rect x="214" y="12" width="32" height="66" rx="4" fill="#2563EB" /></svg>`,
        problem: "Pembagian budget iklan masih mengandalkan model last-click sehingga kontribusi kanal awareness awal tidak terlihat jelas.",
        methodology: "Mengintegrasikan log klik kampanye dengan transaksi CRM di BigQuery, lalu membandingkan model Last-Click dan Time-Decay Attribution di Python.",
        insights: [
          "Menunjukkan peran kanal sosial media sebagai titik sentuh awal sebelum konversi.",
          "Menyusun metrik CAC dan ROAS per kampanye secara berdampingan.",
          "Merancang dashboard Looker Studio harian untuk pemantauan tim media."
        ],
        githubUrl: "https://github.com/nadiakusuma-bi/omnichannel-roas-attribution",
        dashboardUrl: "https://lookerstudio.google.com"
      },
      {
        id: "fintech-credit-risk",
        category: "Fintech, Risk & Portfolio",
        title: "Dashboard Monitoring Risiko Kredit & NPL",
        metric: "Star-Schema Power BI",
        summary: "Pemantauan kesehatan portofolio pinjaman mikro dan deteksi dini keterlambatan pembayaran berdasarkan profil demografis dan tenor.",
        tools: ["SQL", "Power BI", "DAX", "Python"],
        chartSvg: `<svg viewBox="0 0 280 84" class="w-full h-20" aria-hidden="true"><path d="M10 20 L65 28 L120 42 L175 48 L230 62 L270 68 L270 78 L10 78 Z" fill="rgba(37,99,235,0.22)" /><polyline fill="none" stroke="#60A5FA" stroke-width="2.5" points="10,20 65,28 120,42 175,48 230,62 270,68" /><circle cx="270" cy="68" r="4" fill="#2563EB" /></svg>`,
        problem: "Tim manajemen risiko membutuhkan visibilitas harian terhadap segmen peminjam yang berpotensi melewati batas jatuh tempo.",
        methodology: "Membangun star-schema data model di Power BI dari catatan cicilan, dilengkapi kalkulasi vintage cohort dan skor risiko di Python.",
        insights: [
          "Memetakan profil risiko berdasarkan tenor pinjaman dan kategori usaha.",
          "Mengelompokkan keterlambatan pembayaran ke dalam bucket DPD untuk prioritas tindak lanjut.",
          "Menyediakan ringkasan portofolio otomatis di Power BI."
        ],
        githubUrl: "https://github.com/nadiakusuma-bi/fintech-npl-monitoring",
        dashboardUrl: "https://app.powerbi.com"
      },
      {
        id: "hr-attrition-analytics",
        category: "People Analytics, HR BI",
        title: "Analisis Turnover Karyawan & Faktor Retensi",
        metric: "People Analytics Study",
        summary: "Studi faktor penyebab pengunduran diri karyawan lintas departemen untuk membantu tim HR merancang program retensi yang tepat sasaran.",
        tools: ["Python", "Tableau", "SQL", "Excel"],
        chartSvg: `<svg viewBox="0 0 280 84" class="w-full h-20" aria-hidden="true"><rect x="16" y="14" width="210" height="12" rx="3" fill="#2563EB" /><rect x="16" y="32" width="165" height="12" rx="3" fill="rgba(37,99,235,0.7)" /><rect x="16" y="50" width="125" height="12" rx="3" fill="rgba(229,223,211,0.55)" /><rect x="16" y="68" width="85" height="12" rx="3" fill="#E5DFD3" /></svg>`,
        problem: "Tingkat turnover tahunan di divisi operasional perlu dipahami faktor pemicunya agar program retensi lebih efektif.",
        methodology: "Menganalisis variabel masa kerja, lembur, jarak tempuh, dan skor survei dengan Logistic Regression di Python serta visualisasi di Tableau.",
        insights: [
          "Menyoroti korelasi antara beban jam lembur berlebih dan kecenderungan pengunduran diri.",
          "Memetakan tingkat retensi berdasarkan masa kerja 90 hari pertama.",
          "Menyusun HR Scorecard untuk tinjauan bulanan kepala departemen."
        ],
        githubUrl: "https://github.com/nadiakusuma-bi/hr-attrition-analysis",
        dashboardUrl: "https://public.tableau.com"
      },
      {
        id: "finance-budget-variance",
        category: "Corporate Finance, FP&A",
        title: "Otomasi Laporan Budget vs Actual & Cashflow",
        metric: "Power Query & BI Pipeline",
        summary: "Sistem konsolidasi laporan keuangan bulanan antar cabang menggunakan Power Query dan Power BI untuk memantau selisih anggaran.",
        tools: ["Excel", "Power BI", "SQL", "DAX"],
        chartSvg: `<svg viewBox="0 0 280 84" class="w-full h-20" aria-hidden="true"><polyline fill="none" stroke="#E5DFD3" stroke-width="2" points="10,56 55,44 100,48 145,30 190,34 235,20 270,16" /><polyline fill="none" stroke="#2563EB" stroke-width="2.5" points="10,60 55,50 100,42 145,36 190,26 235,22 270,12" /></svg>`,
        problem: "Konsolidasi file spreadsheet dari beberapa cabang secara manual memakan waktu dan rentan kesalahan rumus.",
        methodology: "Membangun pipeline ETL otomatis di Excel Power Query yang terhubung ke tabel SQL pusat, lalu mempublikasikan laporan Variance Analysis di Power BI.",
        insights: [
          "Menyeragamkan format akun keuangan seluruh cabang dalam satu skema tabel.",
          "Menampilkan selisih anggaran vs realisasi per pos biaya secara interaktif.",
          "Mengurangi langkah salin-tempel manual dalam proses pelaporan bulanan."
        ],
        githubUrl: "https://github.com/nadiakusuma-bi/finance-budget-variance-bi",
        dashboardUrl: "https://app.powerbi.com"
      }
    ],
    experiences: [
      {
        title: "Business Intelligence Intern",
        period: "2025 – Sekarang",
        org: "PT Kreasi Finansial Indonesia, Bandung",
        desc: "Merancang dashboard KPI pemasaran dan risiko kredit di Power BI serta menulis query SQL harian untuk tim pertumbuhan bisnis.",
        dotClass: "bg-blue-600"
      },
      {
        title: "Data & Reporting Assistant",
        period: "2024 – 2025",
        org: "Laboratorium Sistem Informasi, Bandung",
        desc: "Mengelola dataset survei akademik dan membimbing mahasiswa dalam penggunaan SQL, Excel Power Query, dan visualisasi data.",
        dotClass: "bg-[#e5dfd3]"
      }
    ],
    certifications: [
      { title: "Microsoft Power BI Data Analyst (PL-300 Prep)", detail: "Data Modeling, DAX, & Executive Dashboards", year: "2025", highlight: true },
      { title: "Google Data Analytics Professional Certificate", detail: "Coursera — SQL, Spreadsheets, Tableau", year: "2024", highlight: true },
      { title: "SQL for Data Science & Analytics", detail: "DQLab Indonesia — BigQuery & Relational Modeling", year: "2024", highlight: false }
    ],
    email: "nadia.kusuma@analytics-demo.example",
    linkedinLabel: "linkedin.com/in/nadiakusuma-bi",
    linkedinUrl: "https://linkedin.com",
    githubLabel: "github.com/nadiakusuma-bi",
    githubUrl: "https://github.com"
  }
];

/* ==========================================================================
   State & DOM References
   ========================================================================== */
let activePortfolio = null;

const portfolioHubEl = document.getElementById("portfolio-hub");
const portfolioViewEl = document.getElementById("portfolio-view");
const hubLinksContainer = document.getElementById("hub-links-container");
const navActiveOwner = document.getElementById("nav-active-owner");
const navSectionLinks = document.getElementById("nav-section-links");
const navPortfolioSwitcher = document.getElementById("nav-portfolio-switcher");
const mobilePortfolioSwitcher = document.getElementById("mobile-portfolio-switcher");
const mobileSectionLinks = document.getElementById("mobile-section-links");
const navBackHubBtn = document.getElementById("nav-back-hub");
const hubHomeBtn = document.getElementById("hub-home-btn");

/* ==========================================================================
   1. Render Linktree-Style Hub & Navbar Switcher
   ========================================================================== */
function renderHub() {
  if (!hubLinksContainer) return;

  hubLinksContainer.innerHTML = portfolios
    .map(
      (person, idx) => `
      <button
        type="button"
        data-select-portfolio="${person.id}"
        class="hub-link-card surface-card w-full text-left rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 group"
      >
        <div class="flex items-center gap-4 min-w-0">
          <div class="h-14 w-14 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-xl border-2 border-[#e5dfd3] bg-zinc-300">
            <img src="${person.profileImage}" alt="${person.name}" class="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105" />
          </div>
          <div class="min-w-0">
            <div class="flex items-center gap-2 text-xs">
              <span class="font-mono ink-blue">Portofolio 0${idx + 1}</span>
              <span class="ink-muted truncate">${person.location}</span>
            </div>
            <h2 class="text-lg sm:text-xl font-bold ink-primary group-hover:text-blue-500 transition-colors truncate">
              ${person.name}
            </h2>
            <p class="text-xs sm:text-sm ink-muted truncate">${person.role}</p>
          </div>
        </div>

        <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl surface-subtle-box ink-secondary group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white transition-colors">
          <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </span>
      </button>
    `
    )
    .join("");

  hubLinksContainer.querySelectorAll("[data-select-portfolio]").forEach((btn) => {
    btn.addEventListener("click", () => selectPortfolio(btn.dataset.selectPortfolio));
  });
}

function renderSwitchers() {
  const buildButtons = (isMobile = false) =>
    portfolios
      .map((person) => {
        const isActive = activePortfolio && activePortfolio.id === person.id;
        const base = isMobile
          ? "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border"
          : "px-3 py-1 rounded-md text-xs font-semibold transition-colors";
        const activeStyle = isActive
          ? "bg-blue-600 text-white border-blue-500 shadow-sm"
          : "ink-secondary hover:text-blue-500 border-transparent";
        return `<button type="button" data-switch-portfolio="${person.id}" class="${base} ${activeStyle}">${person.shortName}</button>`;
      })
      .join("");

  if (navPortfolioSwitcher) {
    navPortfolioSwitcher.innerHTML = buildButtons(false);
    navPortfolioSwitcher.querySelectorAll("[data-switch-portfolio]").forEach((btn) => {
      btn.addEventListener("click", () => selectPortfolio(btn.dataset.switchPortfolio));
    });
  }

  if (mobilePortfolioSwitcher) {
    mobilePortfolioSwitcher.innerHTML = buildButtons(true);
    mobilePortfolioSwitcher.querySelectorAll("[data-switch-portfolio]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectPortfolio(btn.dataset.switchPortfolio);
        toggleMobileMenu(true);
      });
    });
  }
}

/* ==========================================================================
   2. Switch Between Hub & Active Portfolio
   ========================================================================== */
function showHub(updateHash = true) {
  activePortfolio = null;
  portfolioHubEl?.classList.remove("hidden");
  portfolioViewEl?.classList.add("hidden");
  navSectionLinks?.classList.add("lg:hidden");
  navSectionLinks?.classList.remove("lg:flex");
  mobileSectionLinks?.classList.add("hidden");
  navBackHubBtn?.classList.add("hidden");
  navBackHubBtn?.classList.remove("inline-flex");

  if (navActiveOwner) navActiveOwner.textContent = "Portal Hub";
  document.title = "Data Analyst Portfolio Hub — Pilih Portofolio";

  if (updateHash && window.location.hash) {
    history.pushState(null, "", window.location.pathname + window.location.search);
  }

  renderSwitchers();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function selectPortfolio(portfolioId, updateHash = true) {
  const person = portfolios.find((p) => p.id === portfolioId);
  if (!person) return showHub(false);

  activePortfolio = person;
  portfolioHubEl?.classList.add("hidden");
  portfolioViewEl?.classList.remove("hidden");
  navSectionLinks?.classList.remove("lg:hidden");
  navSectionLinks?.classList.add("lg:flex");
  mobileSectionLinks?.classList.remove("hidden");
  navBackHubBtn?.classList.remove("hidden");
  navBackHubBtn?.classList.add("inline-flex");

  if (navActiveOwner) navActiveOwner.textContent = person.name;
  document.title = `${person.name} — ${person.role} Portfolio`;

  if (updateHash && window.location.hash !== `#${person.id}`) {
    history.pushState(null, "", `#${person.id}`);
  }

  populatePortfolioContent(person);
  renderSwitchers();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==========================================================================
   3. Populate Active Portfolio Sections
   ========================================================================== */
function populatePortfolioContent(p) {
  document.getElementById("hero-headline").innerHTML = p.heroHeadline;
  document.getElementById("hero-subtitle").textContent = p.heroSubtitle;
  document.getElementById("hero-owner-name").textContent = p.name;
  document.getElementById("hero-owner-role").textContent = `${p.role}, ${p.location.split(",")[0]}`;
  document.getElementById("hero-focus-note").textContent = p.focusNote;

  const heroImg = document.getElementById("hero-workspace-img");
  heroImg.src = p.heroImage;
  heroImg.alt = `Workspace ${p.name}`;

  document.getElementById("hero-kpis").innerHTML = p.heroKpis
    .map(
      (kpi) => `
      <div class="rounded-lg surface-subtle-box p-3">
        <span class="block text-xs ink-muted">${kpi.label}</span>
        <span class="mt-1 block font-mono text-base sm:text-lg font-bold ink-primary">${kpi.value}</span>
        <span class="text-xs ink-secondary">${kpi.sub}</span>
      </div>
    `
    )
    .join("");

  document.getElementById("about-name").textContent = p.name;
  document.getElementById("about-role").textContent = p.role;
  document.getElementById("about-bio").textContent = p.bio;
  document.getElementById("about-location").textContent = p.location;
  document.getElementById("about-education").textContent = p.education;
  document.getElementById("about-focus").textContent = p.focus;
  document.getElementById("about-availability").textContent = p.availability;

  const profileImg = document.getElementById("about-profile-img");
  profileImg.src = p.profileImage;
  profileImg.alt = `Foto profil ${p.name}, ${p.role}`;

  document.getElementById("about-strengths").innerHTML = p.strengths
    .map(
      (s) => `
      <li class="border-l-2 border-blue-600 pl-3">
        <strong class="block ink-primary font-semibold">${s.title}</strong>
        <span class="text-xs ink-muted">${s.desc}</span>
      </li>
    `
    )
    .join("");

  document.getElementById("skills-grid").innerHTML = p.skills
    .map(
      (sk) => `
      <div class="skill-card surface-card rounded-xl p-6">
        <div class="flex items-center justify-between mb-4">
          <div class="flex h-11 w-11 items-center justify-center rounded-lg ${sk.badgeClass} font-mono font-bold text-sm">${sk.code}</div>
          <span class="font-mono text-xs ink-muted">${sk.pct}%</span>
        </div>
        <h3 class="text-lg font-bold ink-primary mb-2">${sk.name}</h3>
        <p class="text-xs ink-muted leading-relaxed mb-4">${sk.desc}</p>
        <div class="h-1.5 w-full rounded-full surface-subtle-box overflow-hidden">
          <div class="h-full rounded-full ${sk.barClass}" style="width: ${sk.pct}%"></div>
        </div>
      </div>
    `
    )
    .join("");

  renderProjects(p.projects);

  document.getElementById("experience-list").innerHTML = p.experiences
    .map(
      (exp) => `
      <article class="relative">
        <span class="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full ${exp.dotClass}" aria-hidden="true"></span>
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h4 class="text-base font-bold ink-primary">${exp.title}</h4>
          <span class="font-mono text-xs ink-blue">${exp.period}</span>
        </div>
        <p class="text-xs font-medium ink-muted mt-0.5">${exp.org}</p>
        <p class="mt-2 text-sm ink-secondary leading-relaxed">${exp.desc}</p>
      </article>
    `
    )
    .join("");

  document.getElementById("certifications-list").innerHTML = p.certifications
    .map(
      (cert) => `
      <div class="flex items-start justify-between gap-4 rounded-lg surface-subtle-box p-4">
        <div>
          <h4 class="text-sm font-bold ink-primary">${cert.title}</h4>
          <p class="text-xs ink-muted mt-1">${cert.detail}</p>
        </div>
        <span class="shrink-0 rounded ${cert.highlight ? "bg-blue-600/20 ink-blue" : "surface-subtle-box ink-secondary"} px-2.5 py-1 font-mono text-xs font-semibold">${cert.year}</span>
      </div>
    `
    )
    .join("");

  const emailLink = document.getElementById("contact-email-link");
  emailLink.href = `mailto:${p.email}`;
  emailLink.textContent = p.email;
  document.getElementById("copy-email-btn").dataset.email = p.email;

  const linkedinLink = document.getElementById("contact-linkedin-link");
  linkedinLink.href = p.linkedinUrl;
  linkedinLink.textContent = p.linkedinLabel;

  const githubLink = document.getElementById("contact-github-link");
  githubLink.href = p.githubUrl;
  githubLink.textContent = p.githubLabel;

  document.getElementById("footer-owner-name").textContent = p.name;
  document.getElementById("footer-owner-role").textContent = `${p.role}, ${p.location}`;
  document.getElementById("footer-copyright-name").textContent = p.name;
}

/* ==========================================================================
   4. Render 4 Project Cards & Pop-Up Modal Logic
   ========================================================================== */
const projectsGrid = document.getElementById("projects-grid");

function renderProjects(projectList) {
  if (!projectsGrid) return;

  projectsGrid.innerHTML = projectList
    .map(
      (project, index) => `
      <article
        class="project-card surface-card group cursor-pointer rounded-xl p-6 flex flex-col justify-between"
        data-project-id="${project.id}"
        tabindex="0"
        role="button"
        aria-label="Buka detail studi kasus ${project.title}"
      >
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="text-xs font-medium ink-blue">${project.category}</span>
            <span class="font-mono text-xs ink-muted">0${index + 1}</span>
          </div>

          <h3 class="text-lg font-bold ink-primary group-hover:text-blue-500 transition-colors mb-3">
            ${project.title}
          </h3>

          <div class="py-3 mb-4 border-y border-white/10">
            <div class="flex items-center justify-between mb-1">
              <span class="text-xs ink-muted">Fokus Analisis</span>
              <span class="font-mono text-xs font-semibold ink-cream">${project.metric}</span>
            </div>
            ${project.chartSvg}
          </div>

          <p class="text-sm ink-secondary leading-relaxed mb-5">
            ${project.summary}
          </p>
        </div>

        <div class="flex items-center justify-between gap-3 pt-2">
          <div class="flex flex-wrap gap-1.5">
            ${project.tools
              .map((tool) => `<span class="rounded surface-subtle-box px-2 py-0.5 font-mono text-xs ink-secondary">${tool}</span>`)
              .join("")}
          </div>
          <span class="shrink-0 inline-flex items-center gap-1 text-xs font-semibold ink-blue group-hover:translate-x-1 transition-transform">
            <span>Detail</span>
            <svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </span>
        </div>
      </article>
    `
    )
    .join("");

  projectsGrid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => openProjectModal(card.dataset.projectId));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(card.dataset.projectId);
      }
    });
  });
}

const modal = document.getElementById("project-modal");
const modalBackdrop = document.getElementById("modal-backdrop");
const modalCloseBtn = document.getElementById("modal-close-btn");

function openProjectModal(projectId) {
  if (!activePortfolio || !modal) return;
  const project = activePortfolio.projects.find((item) => item.id === projectId);
  if (!project) return;

  document.getElementById("modal-category").textContent = project.category;
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-metric").textContent = project.metric;
  document.getElementById("modal-problem").textContent = project.problem;
  document.getElementById("modal-methodology").textContent = project.methodology;

  document.getElementById("modal-tools").innerHTML = project.tools
    .map((tool) => `<span class="rounded surface-subtle-box px-2.5 py-1 font-mono text-xs font-medium ink-primary">${tool}</span>`)
    .join("");

  document.getElementById("modal-insights").innerHTML = project.insights.map((insight) => `<li>${insight}</li>`).join("");
  document.getElementById("modal-github-link").href = project.githubUrl;
  document.getElementById("modal-dashboard-link").href = project.dashboardUrl;

  modal.classList.remove("hidden");
  modal.classList.add("modal-open");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  if (!modal) return;
  modal.classList.remove("modal-open");
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

modalCloseBtn?.addEventListener("click", closeProjectModal);
modalBackdrop?.addEventListener("click", closeProjectModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal?.classList.contains("modal-open")) {
    closeProjectModal();
  }
});

/* ==========================================================================
   5. Copy Email, Mobile Menu, Theme Toggle & Hash Routing
   ========================================================================== */
const copyEmailBtn = document.getElementById("copy-email-btn");
const copyEmailLabel = document.getElementById("copy-email-label");

copyEmailBtn?.addEventListener("click", async () => {
  const email = copyEmailBtn.dataset.email || "";
  if (!email) return;

  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const tempInput = document.createElement("input");
    tempInput.value = email;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
  }

  copyEmailLabel.textContent = "Tersalin!";
  copyEmailBtn.classList.add("bg-emerald-600", "text-white", "border-emerald-500");

  setTimeout(() => {
    copyEmailLabel.textContent = "Copy Email";
    copyEmailBtn.classList.remove("bg-emerald-600", "text-white", "border-emerald-500");
  }, 2200);
});

const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const menuIconOpen = document.getElementById("menu-icon-open");
const menuIconClose = document.getElementById("menu-icon-close");

function toggleMobileMenu(forceClose = false) {
  if (!mobileMenu || !mobileMenuBtn) return;
  const isOpen = !mobileMenu.classList.contains("hidden");
  const shouldClose = forceClose || isOpen;

  if (shouldClose) {
    mobileMenu.classList.add("hidden");
    menuIconOpen?.classList.remove("hidden");
    menuIconClose?.classList.add("hidden");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  } else {
    mobileMenu.classList.remove("hidden");
    menuIconOpen?.classList.add("hidden");
    menuIconClose?.classList.remove("hidden");
    mobileMenuBtn.setAttribute("aria-expanded", "true");
  }
}

mobileMenuBtn?.addEventListener("click", () => toggleMobileMenu(false));
document.querySelectorAll(".mobile-nav-link").forEach((link) => {
  link.addEventListener("click", () => toggleMobileMenu(true));
});

const themeToggleBtn = document.getElementById("theme-toggle");
const themeIconSun = document.getElementById("theme-icon-sun");
const themeIconMoon = document.getElementById("theme-icon-moon");

function applyTheme(isLight) {
  document.documentElement.classList.toggle("light-mode", isLight);
  if (isLight) {
    themeIconSun?.classList.remove("hidden");
    themeIconMoon?.classList.add("hidden");
  } else {
    themeIconSun?.classList.add("hidden");
    themeIconMoon?.classList.remove("hidden");
  }
}

applyTheme(localStorage.getItem("portfolio-theme") === "light");
themeToggleBtn?.addEventListener("click", () => {
  const isLightNow = !document.documentElement.classList.contains("light-mode");
  applyTheme(isLightNow);
  localStorage.setItem("portfolio-theme", isLightNow ? "light" : "dark");
});

hubHomeBtn?.addEventListener("click", () => showHub(true));
navBackHubBtn?.addEventListener("click", () => showHub(true));

function syncFromHash() {
  const hash = window.location.hash.replace("#", "");
  const matched = portfolios.find((p) => p.id === hash);
  if (matched) {
    selectPortfolio(matched.id, false);
  } else if (!hash) {
    showHub(false);
  }
}

window.addEventListener("hashchange", syncFromHash);

document.addEventListener("DOMContentLoaded", () => {
  renderHub();
  renderSwitchers();
  syncFromHash();
});
