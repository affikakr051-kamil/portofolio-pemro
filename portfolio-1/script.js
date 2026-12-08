const PROJECTS_KEY = "portfolio-ui-projects:" + location.pathname.replace(/index\.html$/, "");
const projects = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem(PROJECTS_KEY) || "null");
    if (Array.isArray(saved) && saved.length) return saved;
  } catch {}
  return [
  {
    id: "ecommerce-rfm-churn",
    category: "E-Commerce, Retention Analytics",
    title: "Segmentasi Pelanggan RFM & Prediksi Churn",
    metric: "Dataset Publik (180K+ Transaksi)",
    summary:
      "Mengidentifikasi pelanggan berisiko churn menggunakan SQL dan Python untuk merancang strategi retensi berbasis segmen.",
    tools: ["SQL", "Python", "Pandas", "Tableau"],
    chartSvg: `<svg viewBox="0 0 280 76" class="w-full h-16" aria-hidden="true"><rect x="10" y="38" width="28" height="32" rx="3" fill="#CBD5E1" /><rect x="48" y="24" width="28" height="46" rx="3" fill="#94A3B8" /><rect x="86" y="12" width="28" height="58" rx="3" fill="#0A66C2" /><rect x="124" y="30" width="28" height="40" rx="3" fill="#60A5FA" /><rect x="162" y="44" width="28" height="26" rx="3" fill="#CBD5E1" /><rect x="200" y="18" width="28" height="52" rx="3" fill="#0A66C2" /><rect x="238" y="8" width="28" height="62" rx="3" fill="#004182" /></svg>`,
    problem:
      "Tim marketing membutuhkan pemetaan pelanggan yang akurat agar kampanye retensi difokuskan pada segmen bernilai tinggi yang mulai jarang bertransaksi.",
    methodology:
      "Mengekstrak data transaksi menggunakan PostgreSQL (CTE & Window Functions), membersihkan anomali retur di Python (Pandas), lalu menghitung skor RFM dan K-Means Clustering.",
    insights: [
      "Membagi basis pelanggan menjadi 5 segmen utama: Champions, Loyal, Potential, At-Risk, dan Hibernating.",
      "Mengidentifikasi jeda antar-pembelian sebagai indikator dini risiko penurunan retensi.",
      "Merancang dashboard Tableau interaktif untuk memantau pergerakan segmen tiap bulan."
    ],
    githubUrl: "https://github.com/rakapratama-analytics/ecommerce-rfm-segmentation",
    dashboardUrl: "https://public.tableau.com"
  },
  {
    id: "supply-chain-inventory",
    category: "Supply Chain, Operations BI",
    title: "Optimasi Stok & Lead Time Gudang Regional",
    metric: "Model ABC-XYZ & Power BI",
    summary:
      "Dashboard Power BI dan pemodelan reorder point untuk memantau risiko stockout SKU prioritas di 4 gudang.",
    tools: ["Power BI", "DAX", "Excel", "SQL"],
    chartSvg: `<svg viewBox="0 0 280 76" class="w-full h-16" aria-hidden="true"><path d="M10 56 L55 44 L100 48 L145 28 L190 32 L235 16 L270 10 L270 70 L10 70 Z" fill="rgba(10,102,194,0.14)" /><polyline fill="none" stroke="#0A66C2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="10,56 55,44 100,48 145,28 190,32 235,16 270,10" /><circle cx="270" cy="10" r="3.5" fill="#0A66C2" /></svg>`,
    problem:
      "Gudang regional perlu visibilitas lebih baik terhadap SKU cepat habis saat musim puncak dan SKU yang menumpuk terlalu lama.",
    methodology:
      "Menggabungkan data persediaan dan log pengiriman di Power Query & SQL, lalu merancang klasifikasi ABC-XYZ dan Safety Stock dinamis dengan DAX Measures.",
    insights: [
      "Memisahkan SKU berdasarkan kontribusi nilai (ABC) dan stabilitas permintaan (XYZ).",
      "Menyoroti variabilitas lead time pemasok sebagai pemicu utama keterlambatan pemenuhan.",
      "Menyediakan tampilan peringatan dini stok menipis bagi tim operasional."
    ],
    githubUrl: "https://github.com/rakapratama-analytics/supply-chain-inventory-bi",
    dashboardUrl: "https://app.powerbi.com"
  },
  {
    id: "saas-funnel-ab-test",
    category: "Product Analytics, Growth",
    title: "Analisis Funnel & Uji A/B Onboarding SaaS",
    metric: "Uji Hipotesis Z-Test (Python)",
    summary:
      "Evaluasi drop-off pada alur registrasi aplikasi SaaS dan pengujian statistik A/B testing untuk aktivasi pengguna baru.",
    tools: ["Python", "SciPy", "BigQuery", "Looker"],
    chartSvg: `<svg viewBox="0 0 280 76" class="w-full h-16" aria-hidden="true"><rect x="16" y="10" width="248" height="11" rx="3" fill="#0A66C2" /><rect x="36" y="26" width="208" height="11" rx="3" fill="#3B82F6" /><rect x="64" y="42" width="152" height="11" rx="3" fill="#93C5FD" /><rect x="92" y="58" width="96" height="11" rx="3" fill="#CBD5E1" /></svg>`,
    problem:
      "Banyak pengguna trial belum menyelesaikan pengaturan awal workspace dalam 24 jam pertama setelah mendaftar.",
    methodology:
      "Melakukan event-tracking funnel query di BigQuery, dilanjutkan uji proporsi dua sampel (Z-test, alpha 0.05) di Python (SciPy) untuk membandingkan alur onboarding.",
    insights: [
      "Mengidentifikasi langkah verifikasi tim sebagai titik drop-off terbesar di alur registrasi.",
      "Mengukur signifikansi statistik antara kelompok kontrol dan varian checklist interaktif.",
      "Merangkum metrik aktivasi hari pertama di Looker Studio."
    ],
    githubUrl: "https://github.com/rakapratama-analytics/saas-onboarding-ab-test",
    dashboardUrl: "https://lookerstudio.google.com"
  },
  {
    id: "retail-sales-forecasting",
    category: "Retail Finance, Forecasting",
    title: "Forecasting Penjualan Ritel & Analisis Margin",
    metric: "Model SARIMA & Margin Study",
    summary:
      "Peramalan permintaan bulanan berbasis time-series dan analisis profitabilitas per kategori produk untuk anggaran.",
    tools: ["Python", "Excel", "Tableau", "SQL"],
    chartSvg: `<svg viewBox="0 0 280 76" class="w-full h-16" aria-hidden="true"><polyline fill="none" stroke="#64748B" stroke-width="2" points="10,56 50,48 90,52 130,36 170,40 210,24" /><polyline fill="none" stroke="#0A66C2" stroke-width="2.5" stroke-dasharray="5 4" points="210,24 240,16 270,10" /><circle cx="210" cy="24" r="3" fill="#64748B" /><circle cx="270" cy="10" r="3.5" fill="#0A66C2" /></svg>`,
    problem:
      "Tim perencanaan membutuhkan proyeksi penjualan yang mempertimbangkan pola musiman serta kontribusi margin bersih tiap kategori.",
    methodology:
      "Melakukan dekomposisi musiman dan pemodelan SARIMA di Python pada data historis POS, lalu memvisualisasikan simulasi margin di Tableau & Excel.",
    insights: [
      "Membandingkan akurasi model baseline dan SARIMA menggunakan metrik evaluasi MAPE.",
      "Menemukan kategori produk dengan kontribusi margin tertinggi dibanding volume penjualan.",
      "Menyusun simulasi skenario bundling produk untuk perencanaan kuartalan."
    ],
    githubUrl: "https://github.com/rakapratama-analytics/retail-sales-forecasting",
    dashboardUrl: "https://public.tableau.com"
  }
];
})();

let activeProjectId = null;
window.__portfolioStore = {
  storageKey: PROJECTS_KEY,
  data: projects,
  getActiveId: () => activeProjectId,
  save: () => localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects)),
  render: () => renderProjects()
};

const projectsGrid = document.getElementById("projects-grid");
const modal = document.getElementById("project-modal");
const modalBackdrop = document.getElementById("modal-backdrop");
const modalCloseBtn = document.getElementById("modal-close-btn");

function renderProjects() {
  if (!projectsGrid) return;

  projectsGrid.innerHTML = projects
    .map(
      (project) => `
      <article class="li-project-card p-4 flex flex-col justify-between gap-4">
        <div>
          <div class="rounded-lg bg-subtle border border-card p-3 mb-3">
            ${project.chartSvg}
          </div>
          <span data-project-id="${project.id}" data-project-field="category" class="text-xs font-medium ink-blue">${project.category}</span>
          <h3 data-project-id="${project.id}" data-project-field="title" class="mt-1 text-base font-bold ink-primary leading-snug">${project.title}</h3>
          <p data-project-id="${project.id}" data-project-field="summary" class="mt-1.5 text-xs sm:text-sm ink-secondary leading-relaxed">${project.summary}</p>
        </div>

        <div>
          <div data-project-id="${project.id}" data-project-field="tools" class="flex flex-wrap gap-1.5 mb-3">
            ${project.tools
              .map(
                (tool) =>
                  `<span class="rounded bg-subtle border border-card px-2 py-0.5 font-mono text-xs ink-secondary">${tool}</span>`
              )
              .join("")}
          </div>

          <button
            type="button"
            data-project-id="${project.id}"
            class="open-project-btn li-btn-outline w-full rounded-full px-4 py-1.5 text-xs font-semibold"
          >
            Lihat Detail Studi Kasus
          </button>
        </div>
      </article>
    `
    )
    .join("");

  document.querySelectorAll(".open-project-btn").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.projectId));
  });
  window.__refreshEditor?.();
}

function openProjectModal(projectId) {
  const project = projects.find((item) => item.id === projectId);
  if (!project || !modal) return;
  activeProjectId = projectId;

  document.getElementById("modal-category").textContent = project.category;
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-metric").textContent = project.metric;
  document.getElementById("modal-problem").textContent = project.problem;
  document.getElementById("modal-methodology").textContent = project.methodology;

  document.getElementById("modal-tools").innerHTML = project.tools
    .map(
      (tool) =>
        `<span class="rounded bg-white border border-card px-2.5 py-0.5 font-mono text-xs font-medium ink-primary">${tool}</span>`
    )
    .join("");

  document.getElementById("modal-insights").innerHTML = project.insights.map((i) => `<li>${i}</li>`).join("");
  document.getElementById("modal-github-link").href = project.githubUrl;
  document.getElementById("modal-dashboard-link").href = project.dashboardUrl;

  modal.classList.remove("hidden");
  modal.classList.add("modal-open");
  document.body.style.overflow = "hidden";
  window.__refreshEditor?.();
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

// Copy Email & Toast Notification
const copyEmailBtn = document.getElementById("copy-email-btn");
const copyEmailLabel = document.getElementById("copy-email-label");
const toastNotice = document.getElementById("toast-notice");
let toastTimer = null;

function showToast(message) {
  if (!toastNotice) return;
  toastNotice.textContent = message;
  toastNotice.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastNotice.classList.remove("is-visible");
  }, 2400);
}

copyEmailBtn?.addEventListener("click", async () => {
  const email = copyEmailBtn.dataset.email || "raka.pratama@analytics-demo.example";
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const temp = document.createElement("input");
    temp.value = email;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
  }

  if (copyEmailLabel) {
    copyEmailLabel.textContent = "Email Disalin";
    setTimeout(() => {
      copyEmailLabel.textContent = "Salin Email";
    }, 2200);
  }
  showToast("Email berhasil disalin ke clipboard.");
});

// Download CV (PDF via browser print)
document.getElementById("download-cv-btn")?.addEventListener("click", () => {
  window.print();
});

// Mobile Menu
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

mobileMenuBtn?.addEventListener("click", () => {
  const isHidden = mobileMenu?.classList.toggle("hidden");
  mobileMenuBtn.setAttribute("aria-expanded", String(!isHidden));
});

document.querySelectorAll(".mobile-nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu?.classList.add("hidden");
    mobileMenuBtn?.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("DOMContentLoaded", renderProjects);
