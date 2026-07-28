const body = document.body;
const homeSection = document.getElementById("home");
const aboutSection = document.getElementById("about");
const skillsSection = document.getElementById("skills");
const projectsSection = document.getElementById("projects");
const certificateSection = document.getElementById("certificate");
const onlineSection = document.getElementById("online");
const contactSection = document.getElementById("contact");

const aboutMount = document.getElementById("aboutMount");
const skillsMount = document.getElementById("skillsMount");
const projectsMount = document.getElementById("projectsMount");
const certificateMount = document.getElementById("certificateMount");
const onlineMount = document.getElementById("onlineMount");
const contactMount = document.getElementById("contactMount");
const overlayMount = document.getElementById("overlayMount");
const mobileMenuButton = document.querySelector(".mobile-menu-btn");
const mobileMenuPanel = document.getElementById("mobileMenuPanel");

const navLinks = Array.from(document.querySelectorAll("a[data-nav]"));
const aboutTriggers = Array.from(document.querySelectorAll("[data-open-about]"));
const skillsTriggers = Array.from(document.querySelectorAll("[data-open-skills]"));
const projectsTriggers = Array.from(document.querySelectorAll("[data-open-projects]"));
const contactTriggers = Array.from(document.querySelectorAll("[data-open-contact]"));

let aboutLoaded = false;
let skillsLoaded = false;
let projectsLoaded = false;
let certificateLoaded = false;
let onlineLoaded = false;
let contactLoaded = false;
let overlayLoaded = false;

async function fetchHtmlFresh(path) {
  const response = await fetch(`${path}?t=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`Failed to load ${path}`);
  return response.text();
}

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

function setActiveMenu(target) {
  navLinks.forEach((link) => {
    link.classList.toggle("active-link", link.dataset.nav === target);
  });
}

function closeMobileMenu() {
  if (!mobileMenuPanel || !mobileMenuButton) return;
  mobileMenuPanel.hidden = true;
  mobileMenuButton.setAttribute("aria-expanded", "false");
}

function toggleMobileMenu() {
  if (!mobileMenuPanel || !mobileMenuButton) return;
  const willOpen = mobileMenuPanel.hidden;
  mobileMenuPanel.hidden = !willOpen;
  mobileMenuButton.setAttribute("aria-expanded", String(willOpen));
}

function normalizeProjectButtons() {
  const actions = projectsMount.querySelectorAll(".show-detail-btn");
  const iconMarkup = '<span class="eye-icon" aria-hidden="true">&#128065;</span>';

  actions.forEach((action) => {
    const label = action.textContent.replace(/\s+/g, " ").trim();
    const hasIcon = Boolean(action.querySelector(".eye-icon"));
    const hasLabel = /show detail/i.test(label);

    if (!hasIcon) {
      action.insertAdjacentHTML("afterbegin", iconMarkup);
    }

    if (!hasLabel) {
      const labelNode = document.createElement("span");
      labelNode.className = "btn-label";
      labelNode.textContent = "Show Detail";
      action.appendChild(labelNode);
    } else if (!action.querySelector(".btn-label")) {
      const textNodes = Array.from(action.childNodes).filter(
        (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0
      );
      if (textNodes.length > 0) {
        const labelNode = document.createElement("span");
        labelNode.className = "btn-label";
        labelNode.textContent = textNodes.map((n) => n.textContent.trim()).join(" ");
        textNodes.forEach((n) => n.remove());
        action.appendChild(labelNode);
      }
    }
  });
}

async function loadAboutSection() {
  if (aboutLoaded) return;
  try {
    aboutMount.innerHTML = await fetchHtmlFresh("aboutme-section.html");
    aboutLoaded = true;
  } catch {
    aboutMount.innerHTML = "<p>Gagal memuat konten About Me.</p>";
  }
}

async function loadSkillsSection() {
  if (skillsLoaded) return;
  try {
    skillsMount.innerHTML = await fetchHtmlFresh("skills-section.html");
    skillsLoaded = true;
  } catch {
    skillsMount.innerHTML = "<p>Gagal memuat konten Skills and Experience.</p>";
  }
}

async function loadProjectsSection() {
  if (projectsLoaded) return;
  try {
    projectsMount.innerHTML = await fetchHtmlFresh("projects-section.html");
    normalizeProjectButtons();
    projectsLoaded = true;
  } catch {
    projectsMount.innerHTML = "<p>Gagal memuat konten Projects.</p>";
  }
}

async function loadOverlayTemplate() {
  if (overlayLoaded) return;
  try {
    overlayMount.innerHTML = await fetchHtmlFresh("project-overlay.html");
    overlayLoaded = true;
  } catch {
    overlayMount.innerHTML = "";
  }
}

async function loadCertificateSection() {
  if (certificateLoaded) return;
  try {
    certificateMount.innerHTML = await fetchHtmlFresh("certificate-section.html");
    certificateLoaded = true;
  } catch {
    certificateMount.innerHTML = "<p>Gagal memuat konten Certificate and Learning.</p>";
  }
}

async function loadOnlineSection() {
  if (onlineLoaded) return;
  try {
    onlineMount.innerHTML = await fetchHtmlFresh("online-section.html");
    onlineLoaded = true;
  } catch {
    onlineMount.innerHTML = "<p>Gagal memuat konten Online Presence.</p>";
  }
}

async function loadContactSection() {
  if (contactLoaded) return;
  try {
    contactMount.innerHTML = await fetchHtmlFresh("contact-section.html");
    contactLoaded = true;
  } catch {
    contactMount.innerHTML = "<p>Gagal memuat konten Contact Section.</p>";
  }
}

async function ensureDynamicSections() {
  await Promise.all([
    loadAboutSection(),
    loadSkillsSection(),
    loadProjectsSection(),
    loadCertificateSection(),
    loadOnlineSection(),
    loadContactSection(),
    loadOverlayTemplate(),
  ]);
}

function unlockScroll() {
  body.classList.remove("locked-scroll", "overlay-open");
  body.classList.add("unlocked-scroll");
  body.style.height = "auto";
  body.style.overflowX = "hidden";
  body.style.overflowY = "auto";
}

async function unlockAndPrepareSections() {
  await ensureDynamicSections();
  unlockScroll();
}

async function goToAbout(event) {
  event.preventDefault();
  closeMobileMenu();
  await unlockAndPrepareSections();
  setActiveMenu("about");
  aboutSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function goToSkills(event) {
  if (body.classList.contains("locked-scroll")) {
    await goToAbout(event);
    return;
  }

  event.preventDefault();
  closeMobileMenu();
  await unlockAndPrepareSections();
  setActiveMenu("skills");
  skillsSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function goToProjects(event) {
  if (body.classList.contains("locked-scroll")) {
    await goToAbout(event);
    return;
  }

  event.preventDefault();
  closeMobileMenu();
  await unlockAndPrepareSections();
  setActiveMenu("project");
  projectsSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function goToContact(event) {
  if (body.classList.contains("locked-scroll")) {
    await goToAbout(event);
    return;
  }

  event.preventDefault();
  closeMobileMenu();
  await unlockAndPrepareSections();
  setActiveMenu("contact");
  contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function goToHome(event) {
  event.preventDefault();
  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: "smooth" });
  setActiveMenu("home");
}

function closeOverlay() {
  const overlay = document.getElementById("projectOverlay");
  if (!overlay) return;
  overlay.hidden = true;
  body.classList.remove("overlay-open");
}

function openOverlay(projectKey, fallbackTitle = "Detail Project") {
  const overlay = document.getElementById("projectOverlay");
  const gallery = document.getElementById("overlayGallery");
  const meta = document.getElementById("overlayMeta");
  const titleEl = document.getElementById("projectDetailTitle");
  const descriptionEl = document.getElementById("overlayDescription");
  const systemLink = document.getElementById("overlaySystem");
  const caseStudyLink = document.getElementById("overlayCaseStudy");
  const prototypeLink = document.getElementById("overlayPrototype");
  if (!overlay || !gallery || !meta || !titleEl || !descriptionEl || !systemLink || !caseStudyLink || !prototypeLink) return;

  const detail = projectDetails[projectKey];
  if (!detail) {
    titleEl.textContent = fallbackTitle;
    descriptionEl.textContent = "";
    gallery.innerHTML = "";
    meta.innerHTML = "<p><span>Info:</span> Detail project belum tersedia.</p>";
    systemLink.hidden = true;
    caseStudyLink.hidden = true;
    prototypeLink.hidden = true;
  } else {
    titleEl.textContent = detail.title || fallbackTitle;
    descriptionEl.textContent = detail.description || "";
    gallery.innerHTML = detail.images
      .slice(0, 4)
      .map((src) => `<img src="${src}" alt="Project detail" />`)
      .join("");
    const safeRole = detail.role || "-";
    const safeTools = detail.tools || "-";
    const safePlatform = detail.platform || "-";
    const safeDuration = detail.duration || "-";
    const safeCategory = detail.category || "-";
    const loginInfo =
      detail.loginEmail || detail.loginPassword
        ? `
      <div class="project-login-info">
        <p><span>Login Email:</span> ${detail.loginEmail || "-"}</p>
        <p><span>Password:</span> ${detail.loginPassword || "-"}</p>
      </div>
    `
        : "";
    meta.innerHTML = `
      <p><span>Role:</span> ${safeRole}</p>
      <p><span>Tools:</span> ${safeTools}</p>
      <p><span>Platform:</span> ${safePlatform}</p>
      <p><span>Duration:</span> ${safeDuration}</p>
      <p><span>Category:</span> ${safeCategory}</p>
      ${loginInfo}
    `;

    if (detail.systemUrl) {
      systemLink.href = detail.systemUrl;
      systemLink.hidden = false;
    } else {
      systemLink.hidden = true;
    }

    if (detail.caseStudy) {
      caseStudyLink.href = detail.caseStudy;
      caseStudyLink.hidden = false;
    } else {
      caseStudyLink.hidden = true;
    }

    if (detail.prototype) {
      prototypeLink.href = detail.prototype;
      prototypeLink.hidden = false;
    } else {
      prototypeLink.hidden = true;
    }
  }

  overlay.hidden = false;
  body.classList.add("overlay-open");
}

aboutTriggers.forEach((trigger) => trigger.addEventListener("click", goToAbout));
skillsTriggers.forEach((trigger) => trigger.addEventListener("click", goToSkills));
projectsTriggers.forEach((trigger) => trigger.addEventListener("click", goToProjects));
contactTriggers.forEach((trigger) => trigger.addEventListener("click", goToContact));

const homeNav = document.querySelector('.nav-links a[data-nav="home"]');
if (homeNav) homeNav.addEventListener("click", goToHome);

const mobileHomeNav = document.querySelector('.mobile-menu-list a[data-nav="home"]');
if (mobileHomeNav) mobileHomeNav.addEventListener("click", goToHome);

if (mobileMenuButton) {
  mobileMenuButton.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleMobileMenu();
  });
}

document.addEventListener("click", async (event) => {
  if (
    mobileMenuPanel &&
    mobileMenuButton &&
    !mobileMenuPanel.hidden &&
    !mobileMenuPanel.contains(event.target) &&
    !mobileMenuButton.contains(event.target)
  ) {
    closeMobileMenu();
  }

  const overlayButton = event.target.closest("[data-open-overlay]");
  if (overlayButton) {
    event.preventDefault();
    await ensureDynamicSections();
    const projectTitle =
      overlayButton.closest(".project-item")?.querySelector("h3")?.textContent?.trim() || "Detail Project";
    openOverlay(overlayButton.dataset.project, projectTitle);
    return;
  }

  if (event.target.closest("[data-close-overlay]")) {
    closeOverlay();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeOverlay();
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      if (entry.target.id === "about" && body.classList.contains("unlocked-scroll")) {
        setActiveMenu("about");
      }

      if (entry.target.id === "skills" && body.classList.contains("unlocked-scroll")) {
        setActiveMenu("skills");
      }

      if (entry.target.id === "projects" && body.classList.contains("unlocked-scroll")) {
        setActiveMenu("project");
      }

      if (entry.target.id === "contact" && body.classList.contains("unlocked-scroll")) {
        setActiveMenu("contact");
      }

      if (entry.target.id === "home") {
        setActiveMenu("home");
      }
    });
  },
  { threshold: 0.45 }
);

observer.observe(homeSection);
observer.observe(aboutSection);
observer.observe(skillsSection);
observer.observe(projectsSection);
observer.observe(certificateSection);
observer.observe(onlineSection);
observer.observe(contactSection);

ensureDynamicSections();
