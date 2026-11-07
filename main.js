const body = document.body;
const siteHeader = document.getElementById("siteHeader");
const mobileMenuButton = document.querySelector(".mobile-menu-btn");
const mobileMenuPanel = document.getElementById("mobileMenuPanel");
const overlayMount = document.getElementById("overlayMount");
const certificateLightbox = document.getElementById("certificateLightbox");
const certificateLightboxImage = document.getElementById("certificateLightboxImage");
const certificateLightboxTitle = document.getElementById("certificateLightboxTitle");

body.classList.add("js-ready");

const partials = [
  { mount: "aboutMount", path: "aboutme-section.html", fallback: "About section could not be loaded." },
  { mount: "skillsMount", path: "skills-section.html", fallback: "Skills and experience could not be loaded." },
  { mount: "projectsMount", path: "projects-section.html", fallback: "Projects could not be loaded." },
  { mount: "certificateMount", path: "certificate-section.html", fallback: "Certificates could not be loaded." },
  { mount: "onlineMount", path: "online-section.html", fallback: "Online presence could not be loaded." },
  { mount: "contactMount", path: "contact-section.html", fallback: "Contact section could not be loaded." },
  { mount: "overlayMount", path: "project-overlay.html", fallback: "" },
];

const projectDetails = {
  kolaborasi: {
    title: "Educational Publishing Collaboration Platform",
    description:
      "A collaborative educational publishing platform designed to streamline manuscript workflows between writers, editors, and layout teams.",
    tools: "Figma",
    role: "UI/UX Designer",
    platform: "Web Dashboard",
    loginEmail: "penulists2@gmail.com",
    loginPassword: "12345678",
    category: "Dashboard System",
    systemUrl: "https://publisync.my.id",
    duration: "4 weeks",
    caseStudy: "https://docs.google.com/document/d/1eb-oNDKZXTU9plKs0h-jxdF7ml-VQvIxzJg_0sQtcC0/edit?usp=sharing",
    prototype: "https://www.figma.com/design/jgPPAlVjIZQLjrhNQllCki/Sistem-Kolaborasi?node-id=1-905&t=bTsiEpmWrdnIXuAH-1",
    images: [
      "img/project/kolaborasi/Halaman Login.png",
      "img/project/kolaborasi/Dashboard Admin.png",
      "img/project/kolaborasi/Dashboard Admin - Manajemen Naskah.png",
      "img/project/kolaborasi/Dashboard Editor - Manajemen Revisi.png",
    ],
  },
  voluntech: {
    title: "Volunteer & Social Activities Management System",
    description:
      "A web-based management dashboard to coordinate volunteers, track events, and monitor participation data in one integrated workflow.",
    tools: "Figma",
    role: "UI/UX Designer",
    platform: "Web Dashboard",
    duration: "4 weeks",
    category: "Management Dashboard",
    caseStudy: "https://docs.google.com/document/d/1Jj0SiEnVzvYzCBKmejOzpi7Orw8qK8RiAjQTBaKYIhQ/edit?usp=sharing",
    prototype: "https://www.figma.com/design/9Uv3p4hdvtyZd5LpBBM7tE/Volunteer---Social-Activities-Management-System?node-id=1-2&t=bTsiEpmWrdnIXuAH-1",
    images: [
      "img/project/voluntech/Login.png",
      "img/project/voluntech/Dashboard-Petugas.png",
      "img/project/voluntech/Dashboard-Anggota.png",
      "img/project/voluntech/Daftar Anggota Relawan.png",
    ],
  },
  "pos-apotek": {
    title: "Pharmacy Management & POS System",
    description:
      "A pharmacy dashboard system focused on sales, purchase transactions, and reporting to support daily operational decisions.",
    tools: "Figma",
    role: "UI Designer",
    platform: "Web Dashboard",
    duration: "2 Weeks",
    category: "POS Dashboard",
    caseStudy: "https://docs.google.com/document/d/1teycZypHRKyLbSdaXcEemy6hXYwFi7FAz6zwfU89O8A/edit?usp=sharing",
    prototype: "https://www.figma.com/design/lC8IOMkctMwQNgXYYyOvgi/Pharmacy-Management---POS-System?t=bTsiEpmWrdnIXuAH-1",
    images: [
      "img/project/pos-apotek/Dashboard.png",
      "img/project/pos-apotek/Aktivitas Transaksi - Transaksi Penjualan.jpg",
      "img/project/pos-apotek/Laporan Transaksi - Transaksi Penjualan.jpg",
      "img/project/pos-apotek/Aktivitas Transaksi - Transaksi Pembelian.jpg",
    ],
  },
  perpus: {
    title: "Karangjati Village Library UI Design",
    description:
      "A clean library interface concept to improve discoverability of books, reading programs, and user interaction on a village information website.",
    tools: "Figma",
    role: "UI Designer",
    platform: "Website",
    duration: "7 Days",
    category: "Landing Page",
    caseStudy: "https://docs.google.com/document/d/1DcgfOIEU_6R7LfMYdGPj5vQxh3hYfJJq6B4xQA9nJ8o/edit?usp=sharing",
    prototype: "https://www.figma.com/design/nOwszfKhqfsBynyo8JUn8g/Karangjati-Village-Library-UI-Design?node-id=0-1&t=bTsiEpmWrdnIXuAH-1",
    images: [
      "img/project/perpus/Halaman Login.png",
      "img/project/perpus/Halaman Beranda.png",
      "img/project/perpus/Halaman Semua Buku.png",
    ],
  },
};

let activeDialogTrigger = null;
let revealObserver = null;
let sectionObserver = null;

async function fetchPartial(path) {
  const url = new URL(path, window.location.href);
  url.searchParams.set("v", "20261107");
  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Failed to load ${path}: ${response.status}`);
  }

  return response.text();
}

async function loadPartial({ mount, path, fallback }) {
  const target = document.getElementById(mount);
  if (!target) return;

  try {
    target.innerHTML = await fetchPartial(path);
    target.classList.remove("section-loading");
  } catch (error) {
    console.error(error);
    target.innerHTML = fallback ? `<p class="section-load-error">${fallback}</p>` : "";
    target.classList.remove("section-loading");
  }
}

function setActiveMenu(target) {
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const isActive = link.dataset.nav === target;
    link.classList.toggle("active-link", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function openMobileMenu() {
  if (!mobileMenuPanel || !mobileMenuButton) return;
  mobileMenuPanel.hidden = false;
  mobileMenuButton.setAttribute("aria-expanded", "true");
  mobileMenuButton.setAttribute("aria-label", "Close navigation menu");
  body.classList.add("menu-open");
}

function closeMobileMenu() {
  if (!mobileMenuPanel || !mobileMenuButton) return;
  mobileMenuPanel.hidden = true;
  mobileMenuButton.setAttribute("aria-expanded", "false");
  mobileMenuButton.setAttribute("aria-label", "Open navigation menu");
  body.classList.remove("menu-open");
}

function toggleMobileMenu() {
  if (!mobileMenuPanel || !mobileMenuButton) return;
  if (mobileMenuPanel.hidden) {
    openMobileMenu();
  } else {
    closeMobileMenu();
  }
}

function initializeRevealAnimations() {
  const items = document.querySelectorAll(".reveal:not([data-reveal-ready])");

  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
  }

  items.forEach((item, index) => {
    item.dataset.revealReady = "true";
    item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
    revealObserver.observe(item);
  });
}

function initializeSectionObserver() {
  if (!("IntersectionObserver" in window)) return;

  if (sectionObserver) {
    sectionObserver.disconnect();
  }

  const sectionIds = ["home", "about", "skills", "experience", "projects", "certificate", "contact"];
  sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visible) {
        setActiveMenu(visible.target.id);
      }
    },
    { rootMargin: "-28% 0px -58% 0px", threshold: [0, 0.15, 0.35] }
  );

  sectionIds.forEach((id) => {
    const section = document.getElementById(id);
    if (section) sectionObserver.observe(section);
  });
}

function closeProjectOverlay() {
  const overlay = document.getElementById("projectOverlay");
  if (!overlay || overlay.hidden) return;

  overlay.hidden = true;
  body.classList.remove("overlay-open");

  if (activeDialogTrigger) {
    activeDialogTrigger.focus();
    activeDialogTrigger = null;
  }
}

function setOverlayLink(link, href) {
  if (!link) return;

  if (href) {
    link.href = href;
    link.hidden = false;
  } else {
    link.removeAttribute("href");
    link.hidden = true;
  }
}

function openProjectOverlay(projectKey, trigger) {
  const overlay = document.getElementById("projectOverlay");
  const gallery = document.getElementById("overlayGallery");
  const meta = document.getElementById("overlayMeta");
  const title = document.getElementById("projectDetailTitle");
  const description = document.getElementById("overlayDescription");
  const caseStudyLink = document.getElementById("overlayCaseStudy");
  const prototypeLink = document.getElementById("overlayPrototype");
  const systemLink = document.getElementById("overlaySystem");

  if (!overlay || !gallery || !meta || !title || !description) return;

  const detail = projectDetails[projectKey];
  const fallbackTitle =
    trigger?.closest(".project-item")?.querySelector("h3")?.textContent?.trim() || "Project detail";

  activeDialogTrigger = trigger || document.activeElement;

  if (!detail) {
    title.textContent = fallbackTitle;
    description.textContent = "Detail project belum tersedia.";
    gallery.innerHTML = "";
    meta.innerHTML = `
      <p>
        <span>Information</span>
        <strong>Detail project belum tersedia.</strong>
      </p>
    `;
    setOverlayLink(caseStudyLink, "");
    setOverlayLink(prototypeLink, "");
    setOverlayLink(systemLink, "");
  } else {
    title.textContent = detail.title || fallbackTitle;
    description.textContent = detail.description || "";
    gallery.innerHTML = (detail.images || [])
      .slice(0, 4)
      .map(
        (src, index) =>
          `<img src="${src}" alt="${detail.title} screen ${index + 1}" />`
      )
      .join("");

    const loginInformation =
      detail.loginEmail || detail.loginPassword
        ? `
          <div class="project-login-info">
            <p><span>Login email</span><strong>${detail.loginEmail || "-"}</strong></p>
            <p><span>Password</span><strong>${detail.loginPassword || "-"}</strong></p>
          </div>
        `
        : "";

    meta.innerHTML = `
      <p><span>Role</span><strong>${detail.role || "-"}</strong></p>
      <p><span>Tools</span><strong>${detail.tools || "-"}</strong></p>
      <p><span>Platform</span><strong>${detail.platform || "-"}</strong></p>
      <p><span>Duration</span><strong>${detail.duration || "-"}</strong></p>
      <p><span>Category</span><strong>${detail.category || "-"}</strong></p>
      ${loginInformation}
    `;

    setOverlayLink(caseStudyLink, detail.caseStudy);
    setOverlayLink(prototypeLink, detail.prototype);
    setOverlayLink(systemLink, detail.systemUrl);
  }

  overlay.hidden = false;
  body.classList.add("overlay-open");
  requestAnimationFrame(() => overlay.querySelector(".project-overlay-close")?.focus());
}

function openCertificateLightbox(card) {
  if (!certificateLightbox || !certificateLightboxImage || !certificateLightboxTitle) return;

  const image = card.querySelector("img");
  if (!image) return;

  activeDialogTrigger = card;
  certificateLightboxImage.src = image.currentSrc || image.src;
  certificateLightboxImage.alt = image.alt;
  certificateLightboxTitle.textContent = card.dataset.certificateTitle || image.alt;
  certificateLightbox.hidden = false;
  body.classList.add("lightbox-open");
  requestAnimationFrame(() => certificateLightbox.querySelector(".certificate-lightbox__close")?.focus());
}

function closeCertificateLightbox() {
  if (!certificateLightbox || certificateLightbox.hidden) return;

  certificateLightbox.hidden = true;
  certificateLightboxImage.src = "";
  body.classList.remove("lightbox-open");

  if (activeDialogTrigger) {
    activeDialogTrigger.focus();
    activeDialogTrigger = null;
  }
}

function updateHeaderState() {
  siteHeader?.classList.toggle("is-scrolled", window.scrollY > 18);
}

function initializeContactForm() {
  const form = document.querySelector(".contact-form");
  if (!form) return;

  form.addEventListener("submit", () => {
    const button = form.querySelector("button[type='submit']");
    if (!button || !form.checkValidity()) return;
    button.dataset.originalText = button.innerHTML;
    button.innerHTML = "Sending...";
    button.disabled = true;
  });
}

const sectionsReady = Promise.all(partials.map(loadPartial)).then(() => {
  initializeRevealAnimations();
  initializeSectionObserver();
  initializeContactForm();
});

mobileMenuButton?.addEventListener("click", (event) => {
  event.stopPropagation();
  toggleMobileMenu();
});

document.addEventListener("click", async (event) => {
  const anchor = event.target.closest('a[href^="#"]');
  if (anchor) {
    const targetId = anchor.getAttribute("href").slice(1);
    if (targetId) {
      event.preventDefault();
      await sectionsReady;
      const target = document.getElementById(targetId);
      closeMobileMenu();
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  if (
    mobileMenuPanel &&
    mobileMenuButton &&
    !mobileMenuPanel.hidden &&
    !mobileMenuPanel.contains(event.target) &&
    !mobileMenuButton.contains(event.target)
  ) {
    closeMobileMenu();
  }

  const projectTrigger = event.target.closest("[data-open-overlay]");
  if (projectTrigger) {
    event.preventDefault();
    await sectionsReady;
    openProjectOverlay(projectTrigger.dataset.project, projectTrigger);
    return;
  }

  if (event.target.closest("[data-close-overlay]")) {
    closeProjectOverlay();
    return;
  }

  const certificateCard = event.target.closest("[data-certificate]");
  if (certificateCard) {
    openCertificateLightbox(certificateCard);
    return;
  }

  if (event.target.closest("[data-close-certificate]")) {
    closeCertificateLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (!certificateLightbox?.hidden) {
    closeCertificateLightbox();
    return;
  }

  const overlay = document.getElementById("projectOverlay");
  if (overlay && !overlay.hidden) {
    closeProjectOverlay();
    return;
  }

  closeMobileMenu();
});

window.addEventListener("scroll", updateHeaderState, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 1120) closeMobileMenu();
});

document.getElementById("currentYear").textContent = new Date().getFullYear();
updateHeaderState();
initializeRevealAnimations();
