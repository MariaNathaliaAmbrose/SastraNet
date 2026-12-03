// ==========================================================
// SASTRANET starter website script
// ==========================================================

// ----- Event data -----
// "daysFromNow" keeps every event in the future, no matter when the site is opened.
const events = [
  {
    id: 1,
    title: "Python for Beginners",
    description: "A gentle start to programming. We write our first scripts together, step by step.",
    category: "Workshop",
    daysFromNow: 4,
    time: "5:00 PM",
    location: "Computer Lab 2"
  },
  {
    id: 2,
    title: "Campus Hackathon 2026",
    description: "Form a team and build a working project in 24 hours. Snacks and mentors included.",
    category: "Hackathon",
    daysFromNow: 9,
    time: "9:00 AM",
    location: "Main Auditorium"
  },
  {
    id: 3,
    title: "Build Your First Website",
    description: "Learn how HTML, CSS and JavaScript work together and publish a simple page.",
    category: "Workshop",
    daysFromNow: 13,
    time: "4:30 PM",
    location: "Computer Lab 1"
  },
  {
    id: 4,
    title: "Careers in Tech: Alumni Talk",
    description: "Two alumni share how they found their first jobs and what they wish they had known earlier.",
    category: "Talk",
    daysFromNow: 17,
    time: "3:00 PM",
    location: "Seminar Hall"
  },
  {
    id: 5,
    title: "Games and Pizza Night",
    description: "Relax with board games and video games. A good chance to meet other members.",
    category: "Social",
    daysFromNow: 21,
    time: "7:00 PM",
    location: "Student Lounge"
  },
  {
    id: 6,
    title: "Intro to Git and GitHub",
    description: "Save your work, undo mistakes and share projects with friends using version control.",
    category: "Workshop",
    daysFromNow: 26,
    time: "5:00 PM",
    location: "Computer Lab 2"
  },
  {
    id: 7,
    title: "AI Tools for Students",
    description: "How to use AI assistants to learn faster, and how to check that their answers are right.",
    category: "Talk",
    daysFromNow: 31,
    time: "2:30 PM",
    location: "Seminar Hall"
  },
  {
    id: 8,
    title: "Design Sprint Weekend",
    description: "Pick a real problem on campus and design an app idea for it in two days.",
    category: "Hackathon",
    daysFromNow: 38,
    time: "10:00 AM",
    location: "Innovation Centre"
  }
];

// ----- Page elements -----
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const eventGrid = document.getElementById("eventGrid");
const resultsCount = document.getElementById("resultsCount");
const emptyMessage = document.getElementById("emptyMessage");
const currentYear = document.getElementById("currentYear");

// ----- Current filter state -----
let selectedCategory = "All";
let searchText = "";

// ----- Default announcements -----
const defaultAnnouncements = [
  {
    title: "Club membership is open",
    category: "New",
    author: "Core Team",
    description: "Join the community by visiting the club desk during the first week of the month. It is free for all students."
  },
  {
    title: "Weekly Code Circle",
    category: "Pinned",
    author: "Tech Leads",
    description: "Every Friday evening we meet to solve coding puzzles together. Bring a laptop and a friend."
  },
  {
    title: "Mentors wanted",
    category: "Reminder",
    author: "Alumni Relations",
    description: "Senior students who would like to guide juniors can send us a message through the contact details below."
  }
];

// ----- Helpers -----

// Turns "4 days from today" into a readable date such as "14 Oct 2026".
function formatEventDate(daysFromNow) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

// Returns true when the search text appears in the event title, description, category or location.
function matchesSearch(event, text) {
  const cleanedText = text.trim().toLowerCase();
  if (cleanedText === "") {
    return true;
  }
  return (
    event.title.toLowerCase().includes(cleanedText) ||
    event.description.toLowerCase().includes(cleanedText) ||
    event.category.toLowerCase().includes(cleanedText) ||
    event.location.toLowerCase().includes(cleanedText)
  );
}

// Returns true when the event belongs to the selected category.
function matchesCategory(event, category) {
  return category === "All" || event.category.toLowerCase() === category.toLowerCase();
}

// Returns the events that pass both the search and the category filter.
function getVisibleEvents() {
  return events.filter(function (event) {
    return matchesSearch(event, searchText) && matchesCategory(event, selectedCategory);
  });
}

// ----- Showing events on the page -----

function createEventCard(event) {
  return `
    <article class="event-card" data-event-id="${event.id}">
      <div class="event-card-top">
        <span class="event-category">${event.category}</span>
        <span class="event-date">${formatEventDate(event.daysFromNow)}</span>
      </div>
      <h3>${event.title}</h3>
      <p class="event-description">${event.description}</p>
      <p class="event-meta">${event.time} &middot; ${event.location}</p>
    </article>
  `;
}

function renderEvents() {
  const visibleEvents = getVisibleEvents();

  if (eventGrid) {
    eventGrid.innerHTML = visibleEvents.map(createEventCard).join("");
  }

  const count = visibleEvents.length;
  if (resultsCount) {
    if (count === 0) {
      resultsCount.textContent = "No events found";
    } else {
      resultsCount.textContent = `Showing ${count} ${count === 1 ? "event" : "events"}`;
    }
  }
  if (emptyMessage) {
    emptyMessage.hidden = count !== 0;
  }
}

// ----- Search box -----

if (searchInput) {
  searchInput.addEventListener("input", function () {
    searchText = searchInput.value;
    renderEvents();
  });
}

// ----- Category buttons -----

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    selectedCategory = button.dataset.category;

    filterButtons.forEach(function (otherButton) {
      otherButton.classList.remove("active");
    });
    button.classList.add("active");

    renderEvents();
  });
});

// ----- Mobile menu -----

function setMenuOpen(isOpen) {
  if (!navLinks) return;
  navLinks.classList.toggle("open", isOpen);
  if (menuToggle) {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  }
}

if (menuToggle) {
  menuToggle.addEventListener("click", function () {
    const isOpen = navLinks && navLinks.classList.contains("open");
    setMenuOpen(!isOpen);
  });
}

// Close the menu after a link is chosen
if (navLinks) {
  navLinks.addEventListener("click", function (clickEvent) {
    if (clickEvent.target.tagName === "A") {
      setMenuOpen(false);
    }
  });
}

// ----- Load user-added announcements -----

function loadStoredAnnouncements() {
  const list = document.querySelector(".announcement-list");
  if (!list) return;

  let items = null;
  try {
    const stored = localStorage.getItem("announcements");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        items = parsed;
      }
    }
  } catch (e) {
    // Malformed storage payload ignored
  }

  if (!items) {
    items = defaultAnnouncements;
    try {
      localStorage.setItem("announcements", JSON.stringify(defaultAnnouncements));
    } catch (e) {}
  }

  list.innerHTML = items.map(function (item) {
    const cat = item.category || "New";
    const catClass = cat.toLowerCase();
    const authorHtml = item.author ? `<p class="announcement-author">Posted by: ${item.author}</p>` : "";
    return `
      <li class="announcement">
        <span class="announcement-tag tag-${catClass}">${cat}</span>
        <div>
          <h3>${item.title || "Announcement"}</h3>
          <p>${item.description || ""}</p>
          ${authorHtml}
        </div>
      </li>
    `;
  }).join("");
}

// ----- Sidebar & Student Snippet Logic -----
const sidebarDrawer = document.getElementById("sidebarDrawer");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const sidebarToggleBtn = document.getElementById("sidebarToggleBtn");
const sidebarCloseBtn = document.getElementById("sidebarCloseBtn");
const sidebarName = document.getElementById("sidebarName");
const sidebarReg = document.getElementById("sidebarReg");
const sidebarAvatar = document.getElementById("sidebarAvatar");
const sidebarCgpaBadge = document.getElementById("sidebarCgpaBadge");

function updateSidebarStudent() {
  try {
    const saved = localStorage.getItem("sastranet_active_student");
    if (saved) {
      const student = JSON.parse(saved);
      if (sidebarName) sidebarName.textContent = student.name;
      if (sidebarReg) sidebarReg.textContent = `Reg: ${student.regNo}`;
      if (sidebarAvatar) sidebarAvatar.textContent = student.avatarInitials;
      if (sidebarCgpaBadge) sidebarCgpaBadge.textContent = `CGPA: ${student.cgpa}`;
    }
  } catch (e) {}
}

function toggleSidebar(open) {
  if (!sidebarDrawer || !sidebarBackdrop) return;
  if (open) {
    sidebarDrawer.classList.add("active");
    sidebarBackdrop.classList.add("active");
    if (sidebarToggleBtn) sidebarToggleBtn.setAttribute("aria-expanded", "true");
  } else {
    sidebarDrawer.classList.remove("active");
    sidebarBackdrop.classList.remove("active");
    if (sidebarToggleBtn) sidebarToggleBtn.setAttribute("aria-expanded", "false");
  }
}

if (sidebarToggleBtn) sidebarToggleBtn.addEventListener("click", () => toggleSidebar(true));
if (sidebarCloseBtn) sidebarCloseBtn.addEventListener("click", () => toggleSidebar(false));
if (sidebarBackdrop) sidebarBackdrop.addEventListener("click", () => toggleSidebar(false));

// ==========================================================
// Global Search Feature
// ==========================================================
const globalSearchInput = document.getElementById("globalSearchInput");
const globalSearchClear = document.getElementById("globalSearchClear");
const globalSearchDropdown = document.getElementById("globalSearchDropdown");

const portalQuickItems = [
  { title: "Academic Timetable (Classes & Rooms)", category: "Portal", link: "profile.html#timetable" },
  { title: "Subject-wise Attendance Tracker", category: "Portal", link: "profile.html#attendance" },
  { title: "Fees Status & Due Payment", category: "Portal", link: "profile.html#fees" },
  { title: "Student Profile & CGPA", category: "Portal", link: "profile.html" },
  { title: "Campus Clubs & Live Social Posts", category: "Clubs", link: "clubs.html" },
  { title: "Upcoming Club Events Carousel", category: "Clubs", link: "clubs.html#carousel" },
  { title: "Publish Community Announcement", category: "Announcements", link: "add-announcement.html" }
];

const campusClubsItems = [
  { title: "SASTRANET Coding Club", category: "Clubs", link: "clubs.html#clubs-directory" },
  { title: "Mechatronics & Robotics Guild", category: "Clubs", link: "clubs.html#clubs-directory" },
  { title: "AI/ML Research & Innovation Hub", category: "Clubs", link: "clubs.html#clubs-directory" },
  { title: "DesignCraft UI/UX & Media Hub", category: "Clubs", link: "clubs.html#clubs-directory" },
  { title: "CyberShield Security Club", category: "Clubs", link: "clubs.html#clubs-directory" }
];

function performGlobalSearch(query) {
  if (!globalSearchDropdown) return;
  const q = query.trim().toLowerCase();

  if (q === "") {
    globalSearchDropdown.style.display = "none";
    if (globalSearchClear) globalSearchClear.style.display = "none";
    return;
  }

  if (globalSearchClear) globalSearchClear.style.display = "flex";

  // Search across events
  const matchingEvents = events.filter(e =>
    e.title.toLowerCase().includes(q) ||
    e.description.toLowerCase().includes(q) ||
    e.category.toLowerCase().includes(q) ||
    e.location.toLowerCase().includes(q)
  );

  // Search across portal shortcuts
  const matchingPortal = portalQuickItems.filter(p =>
    p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  );

  // Search across clubs
  const matchingClubs = campusClubsItems.filter(c =>
    c.title.toLowerCase().includes(q)
  );

  // Search across stored announcements
  let matchingAnnouncements = [];
  try {
    const stored = localStorage.getItem("announcements");
    const annList = stored ? JSON.parse(stored) : defaultAnnouncements;
    matchingAnnouncements = annList.filter(a =>
      (a.title || "").toLowerCase().includes(q) ||
      (a.description || "").toLowerCase().includes(q)
    );
  } catch (e) {}

  const totalMatches = matchingEvents.length + matchingPortal.length + matchingClubs.length + matchingAnnouncements.length;

  if (totalMatches === 0) {
    globalSearchDropdown.innerHTML = `
      <div style="padding:14px; text-align:center; color:var(--ink-muted); font-size:13px;">
        No results found for "${query}". Try searching "timetable", "fees", "hackathon", or "clubs".
      </div>
    `;
    globalSearchDropdown.style.display = "block";
    return;
  }

  let html = "";

  if (matchingPortal.length > 0) {
    html += `<div class="search-category-header">Student Portal & Quick Links</div>`;
    matchingPortal.forEach(item => {
      html += `
        <a href="${item.link}" class="search-result-item">
          <span>${item.title}</span>
          <span class="badge">${item.category}</span>
        </a>
      `;
    });
  }

  if (matchingEvents.length > 0) {
    html += `<div class="search-category-header">Upcoming Events</div>`;
    matchingEvents.forEach(e => {
      html += `
        <a href="#events" class="search-result-item global-event-link" data-id="${e.id}">
          <span>📅 ${e.title} (${e.time})</span>
          <span class="badge">${e.category}</span>
        </a>
      `;
    });
  }

  if (matchingClubs.length > 0) {
    html += `<div class="search-category-header">Campus Clubs</div>`;
    matchingClubs.forEach(c => {
      html += `
        <a href="${c.link}" class="search-result-item">
          <span>🎭 ${c.title}</span>
          <span class="badge">Club</span>
        </a>
      `;
    });
  }

  if (matchingAnnouncements.length > 0) {
    html += `<div class="search-category-header">Announcements</div>`;
    matchingAnnouncements.forEach(a => {
      html += `
        <a href="#announcements" class="search-result-item">
          <span>📢 ${a.title}</span>
          <span class="badge">${a.category || 'News'}</span>
        </a>
      `;
    });
  }

  globalSearchDropdown.innerHTML = html;
  globalSearchDropdown.style.display = "block";

  // Event link click listener inside search
  globalSearchDropdown.querySelectorAll(".global-event-link").forEach(link => {
    link.addEventListener("click", () => {
      globalSearchDropdown.style.display = "none";
    });
  });
}

if (globalSearchInput) {
  globalSearchInput.addEventListener("input", () => {
    performGlobalSearch(globalSearchInput.value);
  });

  globalSearchInput.addEventListener("focus", () => {
    if (globalSearchInput.value.trim() !== "") {
      performGlobalSearch(globalSearchInput.value);
    }
  });
}

if (globalSearchClear) {
  globalSearchClear.addEventListener("click", () => {
    if (globalSearchInput) {
      globalSearchInput.value = "";
      globalSearchInput.focus();
    }
    performGlobalSearch("");
  });
}

document.addEventListener("click", (e) => {
  if (globalSearchContainer && !globalSearchContainer.contains(e.target)) {
    if (globalSearchDropdown) globalSearchDropdown.style.display = "none";
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    toggleSidebar(false);
    if (globalSearchDropdown) globalSearchDropdown.style.display = "none";
  }
});

// ----- Start -----

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}
updateSidebarStudent();
loadStoredAnnouncements();
renderEvents();
