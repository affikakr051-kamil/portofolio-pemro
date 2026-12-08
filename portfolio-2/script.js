const PROJECTS_KEY = "portfolio-ui-projects:" + location.pathname.replace(/index\.html$/, "");
const selectedProjects = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem(PROJECTS_KEY) || "null");
    if (Array.isArray(saved) && saved.length) return saved;
  } catch {}
  return [
  {
    id: "aurelia-skincare",
    title: "Aurelia Skincare",
    category: "E-Commerce Website",
    image:
      "https://images.unsplash.com/photo-1718490953028-021d352b14fd?auto=format&fit=crop&w=900&q=80",
    overview:
      "Editorial e-commerce flagship for a botanical skincare house, balancing calm product storytelling with a friction-free routine builder.",
    deliverables: [
      "Art direction and responsive storefront architecture",
      "Modular Figma design system with editorial typography tokens",
      "Custom Webflow build with streamlined mobile checkout flow"
    ],
    liveUrl: "https://dribbble.com"
  },
  {
    id: "verdant-wellness",
    title: "Verdant Wellness",
    category: "Mobile App Design",
    image:
      "https://images.unsplash.com/photo-1741896135705-9dfb73461085?auto=format&fit=crop&w=900&q=80",
    overview:
      "Daily mindfulness and habit-tracking iOS experience crafted to feel unhurried, tactile, and free of notification clutter.",
    deliverables: [
      "End-to-end UX research, user flows, and interactive prototypes",
      "Dark sage and warm ivory theme tokens for low-eye-strain evening use",
      "Component handoff and motion specifications for iOS engineering"
    ],
    liveUrl: "https://dribbble.com"
  },
  {
    id: "northline-studio",
    title: "Northline Studio",
    category: "Brand & Website Design",
    image:
      "https://images.unsplash.com/photo-1766802981215-ee60d6deabf1?auto=format&fit=crop&w=900&q=80",
    overview:
      "Minimalist digital showroom for a bespoke furniture and interior architecture practice, showcasing craftsmanship at full scale.",
    deliverables: [
      "Brand identity refresh, grid system, and editorial lookbook layout",
      "High-resolution project archive with quiet filtering transitions",
      "Framer production site with CMS-backed case study templates"
    ],
    liveUrl: "https://dribbble.com"
  }
];
})();

let activeProjectId = null;
window.__portfolioStore = {
  storageKey: PROJECTS_KEY,
  data: selectedProjects,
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
    `
    )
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
  document.getElementById("modal-live-link").href = project.liveUrl;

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

document.addEventListener("DOMContentLoaded", renderSelectedProjects);
