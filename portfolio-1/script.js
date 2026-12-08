const PROJECTS_KEY = "portfolio-ui-projects:" + location.pathname.replace(/index\.html$/, "");

let projects = [];
let activeProjectId = null;

const loadProjects = async () => {
  try {
    const response = await fetch("./portfolio-config.json");
    if (!response.ok) throw new Error("Failed to fetch config");
    const data = await response.json();
    projects = data.proyek.map(project => ({
      id: project.identifikasi,
      category: project.kategori,
      title: project.judul,
      metric: project.metrik,
      summary: project.ringkasan,
      tools: project.tools,
      chartSvg: project.chartSvg,
      problem: project.masalah,
      methodology: project.metodologi,
      insights: project.insights,
      githubUrl: project.githubUrl,
      dashboardUrl: project.dashboardUrl
    }));
  } catch (error) {
    console.warn("Failed to load portfolio config, falling back to localStorage", error);
    try {
      const saved = JSON.parse(localStorage.getItem(PROJECTS_KEY) || "null");
      if (Array.isArray(saved) && saved.length) {
        projects = saved;
      }
    } catch (e) {
      console.error("localStorage fallback failed", e)
    }
  }
};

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
            ${project.chartSvg}</div>
          <span data-project-id="${project.id}" data-project-field="category" class="text-xs font-medium ink-blue">${project.category}</span>
          <h3 data-project-id="${project.id}" data-project-field="title" class="mt-1 text-base font-bold ink-primary leading-snug">${project.title}</h3>
          <p data-project-id="${project.id}" data-project-field="summary" class="mt-1.5 text-xs sm:text-sm ink-secondary leading-relaxed">${project.summary}</p>
        </div>

        <div>
          <div data-project-id="${project.id}" data-project-field="tools" class="flex flex-wrap gap-1.5 mb-3">
            ${project.tools
              .map(
                (tool) => `<span class="rounded bg-subtle border border-card px-2 py-0.5 font-mono text-xs ink-secondary">${tool}</span>`
              )
              .join("")}          </div>

          <button
            type="button"
            data-project-id="${project.id}"
            class="open-project-btn li-btn-outline w-full rounded-full px-4 py-1.5 text-xs font-semibold"
          >
            Lihat Detail Studi Kasus
          </button>
        </div>
      </article>
    `)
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
      (tool) => `<span class="rounded bg-white border border-card px-2.5 py-0.5 font-mono text-xs font-medium ink-primary">${tool}</span>`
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

document.addEventListener("DOMContentLoaded", () => {
  loadProjects().then(() => {
    renderProjects();
  });
});
