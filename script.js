const CHANNEL_EMAIL = "kartikfundevlog29@gmail.com";

const VLOGS = [
  {
    id: "9SO2nBLygNw",
    title: "कोकणचा गणपती विसर्जन कसा असतं? 😭❤️ | ढोल-ताशा, नाच आणि भावुक क्षण | गणपती विसर्जन 2026 | Vlog 81",
    thumb: "assets/thumb_1.jpg",
    category: "festival",
    tag: "Festivals & Konkan"
  },
  {
    id: "11U7aSrK2JA",
    title: "Ganpati Decoration 2026 😍 | Bappa Morya 🙏 | Beautiful Ganpati Setup at Home | Vlog No. 80",
    thumb: "assets/thumb_2.jpg",
    category: "festival",
    tag: "Festivals & Konkan"
  },
  {
    id: "Xlw7vK7MsYk",
    title: "Kokan ke Village Nandgoan mein Dahi Handi ki taiyari kaise hoti hai? 🥥🌺",
    thumb: "assets/thumb_3.jpg",
    category: "festival",
    tag: "Festivals & Konkan"
  },
  {
    id: "Ugtdwu-F1lg",
    title: "🚩 कोकणात कृष्ण जन्मोत्सव असा साजरा होतो! 😱 | Dahi Handi + Aarti | Vlog 78 Marathi + Hindi vlog",
    thumb: "assets/thumb_4.jpg",
    category: "festival",
    tag: "Festivals & Konkan"
  },
  {
    id: "Xfmj6O7sYNE",
    title: "Daily Vlog — 4 September 2026",
    thumb: "assets/thumb_5.jpg",
    category: "daily",
    tag: "Daily Vlog"
  },
  {
    id: "78IfLrTFfSc",
    title: "Daily Vlog — 3 September 2026",
    thumb: "assets/thumb_6.jpg",
    category: "daily",
    tag: "Daily Vlog"
  }
];

const GALLERY = [
  { src: "assets/avatar.jpg", caption: "Kartik Funde — @Bhavki_Vlogs" },
  { src: "assets/banner.jpg", caption: "Official Channel Banner" },
  { src: "assets/thumb_1.jpg", caption: "Konkan Ganpati Visarjan 2026" },
  { src: "assets/thumb_2.jpg", caption: "Ganpati Decoration at Home" },
  { src: "assets/thumb_3.jpg", caption: "Nandgoan Village Dahi Handi Prep" },
  { src: "assets/thumb_4.jpg", caption: "Konkan Krishna Janmotsav" },
  { src: "assets/thumb_5.jpg", caption: "September Vlog Moments" },
  { src: "assets/thumb_6.jpg", caption: "Behind the Scenes" }
];

// DOM Elements
const vlogsGrid = document.getElementById("vlogsGrid");
const vlogSearch = document.getElementById("vlogSearch");
const filterBtns = document.querySelectorAll(".filter-btn");
const galleryGrid = document.getElementById("galleryGrid");
const toastEl = document.getElementById("toast");

const videoModal = document.getElementById("videoModal");
const modalTitle = document.getElementById("modalTitle");
const modalIframe = document.getElementById("modalIframe");
const modalYoutubeLink = document.getElementById("modalYoutubeLink");

const lightboxModal = document.getElementById("lightboxModal");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

let activeFilter = "all";
let searchQuery = "";

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.remove("show"), 2800);
}

function renderVlogs() {
  const filtered = VLOGS.filter((v) => {
    const matchesCat = activeFilter === "all" || v.category === activeFilter;
    const matchesSearch = v.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    vlogsGrid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1 / -1;">No vlogs matched your search.</p>`;
    return;
  }

  vlogsGrid.innerHTML = filtered
    .map(
      (v) => `
      <article class="vlog-card" data-id="${v.id}">
        <div class="vlog-thumb-wrap">
          <img src="${v.thumb}" alt="${v.title.replace(/"/g, "&quot;")}" class="vlog-thumb" loading="lazy" />
          <div class="play-badge">
            <div class="play-circle">▶</div>
          </div>
        </div>
        <div class="vlog-body">
          <span class="vlog-tag">${v.tag}</span>
          <h3 class="vlog-title">${v.title}</h3>
        </div>
      </article>
    `
    )
    .join("");

  document.querySelectorAll(".vlog-card").forEach((card) => {
    card.addEventListener("click", () => {
      const vlog = VLOGS.find((x) => x.id === card.dataset.id);
      if (vlog) openVideoModal(vlog);
    });
  });
}

function openVideoModal(vlog) {
  modalTitle.textContent = vlog.title;
  modalIframe.src = `https://www.youtube.com/embed/${vlog.id}?autoplay=1`;
  modalYoutubeLink.href = `https://www.youtube.com/watch?v=${vlog.id}`;
  videoModal.classList.add("open");
  videoModal.setAttribute("aria-hidden", "false");
}

function closeVideoModal() {
  videoModal.classList.remove("open");
  videoModal.setAttribute("aria-hidden", "true");
  modalIframe.src = "";
}

function renderGallery() {
  galleryGrid.innerHTML = GALLERY.map(
    (item, idx) => `
      <div class="gallery-item" data-idx="${idx}">
        <img src="${item.src}" alt="${item.caption}" loading="lazy" />
      </div>
    `
  ).join("");

  document.querySelectorAll(".gallery-item").forEach((el) => {
    el.addEventListener("click", () => {
      const item = GALLERY[Number(el.dataset.idx)];
      lightboxImg.src = item.src;
      lightboxCaption.textContent = item.caption;
      lightboxModal.classList.add("open");
      lightboxModal.setAttribute("aria-hidden", "false");
    });
  });
}

function closeLightbox() {
  lightboxModal.classList.remove("open");
  lightboxModal.setAttribute("aria-hidden", "true");
}

// Filters & Search
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderVlogs();
  });
});

vlogSearch.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderVlogs();
});

// Modal listeners
document.getElementById("closeModal").addEventListener("click", closeVideoModal);
document.getElementById("modalBackdrop").addEventListener("click", closeVideoModal);
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
document.getElementById("lightboxBackdrop").addEventListener("click", closeLightbox);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeVideoModal();
    closeLightbox();
  }
});

// Copy Email
document.getElementById("copyEmailBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CHANNEL_EMAIL);
    showToast(`Copied: ${CHANNEL_EMAIL}`);
  } catch {
    showToast(`Email: ${CHANNEL_EMAIL}`);
  }
});

// Contact Form
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const senderEmail = document.getElementById("senderEmail").value.trim();
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value.trim();
  const statusEl = document.getElementById("formStatus");

  if (!name || !senderEmail || !message) {
    statusEl.style.color = "var(--accent)";
    statusEl.textContent = "Please fill in your name, email, and message.";
    return;
  }

  const mailtoUrl = `mailto:${CHANNEL_EMAIL}?subject=${encodeURIComponent(`[${subject}] from ${name}`)}&body=${encodeURIComponent(`From: ${name} (${senderEmail})\n\n${message}`)}`;
  statusEl.style.color = "#34c759";
  statusEl.innerHTML = `Thanks, <strong>${name}</strong>! Opening your email app to send to <strong>${CHANNEL_EMAIL}</strong>...`;
  showToast("Message prepared!");
  window.location.href = mailtoUrl;
  e.target.reset();
});

// Theme Toggle
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".theme-icon");

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("bhavki_theme", theme);
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  setTheme(current === "dark" ? "light" : "dark");
});

const savedTheme = localStorage.getItem("bhavki_theme");
if (savedTheme) setTheme(savedTheme);

// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Init
document.getElementById("year").textContent = new Date().getFullYear();
renderVlogs();
renderGallery();
