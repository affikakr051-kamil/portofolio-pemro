const PROJECTS_KEY = "portfolio-ui-projects:" + location.pathname.replace(/index\.html$/, "");

let selectedProjects = [];
let activeProjectId = null;

const loadSelectedProjects = async () => {
  try {
    const response = await fetch("./portfolio-config.json");
    if (!response.ok) throw new Error("Failed to fetch config");
    const data = await response.json();
    const seenIds = new Set();
    selectedProjects = data.proyek.map((project, index) => {
      const baseId = project.identifikasi || `project-${index + 1}`;
      const uniqueId = seenIds.has(baseId) ? `${baseId}-${index + 1}` : baseId;
      seenIds.add(uniqueId);
      return {
        id: uniqueId,
        title: project.judul,
        category: project.kategori,
        image: project.gambar,
        overview: project.overview,
        deliverables: project.deliverables || [],
        liveUrl: project.liveUrl || ""
      };
    });
  } catch (error) {
    console.warn("Failed to load portfolio config, falling back to localStorage", error);
    try {
      const saved = JSON.parse(localStorage.getItem(PROJECTS_KEY) || "null");
      if (Array.isArray(saved) && saved.length) {
        selectedProjects = saved;
      }
    } catch (e) {
      console.error("localStorage fallback failed", e)
    }
  }
};

window.__portfolioStore = {
  storageKey: PROJECTS_KEY,
  get data() {
    return selectedProjects;
  },
  getActiveId: () => activeProjectId,
  save: () => localStorage.setItem(PROJECTS_KEY, JSON.stringify(selectedProjects)),
  render: () => renderSelectedProjects()
};

const projectsGrid = document.getElementById("selected-projects-grid");
const modal = document.getElementById("project-modal");
const modalCloseBtn = document.getElementById("modal-close");

function renderSelectedProjects() {
  if (!projectsGrid) return;

  projectsGrid.innerHTML = selectedProjects
    .map(
      (project) => `
      <button type="button" class="project-card" data-project-id="${project.id}" aria-label="Open ${project.title} case study">
        <img data-project-id="${project.id}" data-project-field="image" src="${project.image}" alt="${project.title} showcase" />
        <div class="project-card-overlay">
          <div>
            <h3 data-project-id="${project.id}" data-project-field="title" class="project-card-title">${project.title}</h3>
            <p data-project-id="${project.id}" data-project-field="category" class="project-card-type">${project.category}</p>
          </div>
          <span class="project-card-arrow" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
              <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7m0 0H8m9 0v9" />
            </svg>
          </span>
        </div>
      </button>
    `)
    .join("");

  projectsGrid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.projectId));
  });
  window.__refreshEditor?.();
}

function openModal(projectId) {
  const project = selectedProjects.find((item) => item.id === projectId);
  if (!project || !modal) return;
  activeProjectId = projectId;

  document.getElementById("modal-category").textContent = project.category;
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-overview").textContent = project.overview;

  document.getElementById("modal-deliverables").innerHTML = project.deliverables
    .map((item) => `<li>${item}</li>`)
    .join("");

  const liveLink = document.getElementById("modal-live-link");
  if (liveLink) {
    if (project.liveUrl) {
      liveLink.href = project.liveUrl;
      liveLink.style.display = "";
    } else {
      liveLink.removeAttribute("href");
      liveLink.style.display = "none";
    }
  }

  modal.classList.add("is-open");
  document.body.style.overflow = "hidden";
  window.__refreshEditor?.();
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove("is-open");
  document.body.style.overflow = "";
}

modalCloseBtn?.addEventListener("click", closeModal);
modal?.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal?.classList.contains("is-open")) {
    closeModal();
  }
});

// Mobile Menu
const mobileToggle = document.getElementById("mobile-menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");

mobileToggle?.addEventListener("click", () => {
  const isOpen = mobileDrawer?.classList.toggle("is-open");
  mobileToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

document.querySelectorAll(".mobile-link").forEach((link) => {
  link.addEventListener("click", () => {
    mobileDrawer?.classList.remove("is-open");
    mobileToggle?.setAttribute("aria-expanded", "false");
  });
});

// Copy Email CTA
const copyCta = document.getElementById("copy-email-cta");
const copyCtaText = document.getElementById("copy-email-text");

copyCta?.addEventListener("click", async () => {
  const email = copyCta.dataset.email || "hello@marialune.example";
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

  if (copyCtaText) {
    copyCtaText.textContent = "Email copied";
    setTimeout(() => {
      copyCtaText.textContent = "Get in touch";
    }, 2200);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  loadSelectedProjects().then(() => {
    renderSelectedProjects();
  });
});
