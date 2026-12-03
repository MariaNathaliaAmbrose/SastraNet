// ==========================================================
// SASTRANET Announcement Page Script
// ==========================================================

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

const form = document.getElementById("announcementForm");
const titleInput = document.getElementById("announcementTitle");
const authorInput = document.getElementById("announcementAuthor");
const descInput = document.getElementById("announcementDescription");
const categorySelect = document.getElementById("announcementCategory");
const statusMsg = document.getElementById("formStatus");
const displayList = document.getElementById("announcementDisplayList");
const resetBtn = document.getElementById("resetAnnouncement");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const currentYear = document.getElementById("currentYear");

// Update copyright year
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// Mobile menu toggle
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

if (navLinks) {
  navLinks.addEventListener("click", function (clickEvent) {
    if (clickEvent.target.tagName === "A") {
      setMenuOpen(false);
    }
  });
}

// Sidebar toggle
const sidebarDrawer = document.getElementById("sidebarDrawer");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const sidebarToggleBtn = document.getElementById("sidebarToggleBtn");
const sidebarCloseBtn = document.getElementById("sidebarCloseBtn");

function toggleSidebar(open) {
  if (!sidebarDrawer || !sidebarBackdrop) return;
  if (open) {
    sidebarDrawer.classList.add("active");
    sidebarBackdrop.classList.add("active");
  } else {
    sidebarDrawer.classList.remove("active");
    sidebarBackdrop.classList.remove("active");
  }
}

if (sidebarToggleBtn) sidebarToggleBtn.addEventListener("click", () => toggleSidebar(true));
if (sidebarCloseBtn) sidebarCloseBtn.addEventListener("click", () => toggleSidebar(false));
if (sidebarBackdrop) sidebarBackdrop.addEventListener("click", () => toggleSidebar(false));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleSidebar(false);
});

function getStoredAnnouncements() {
  try {
    const data = localStorage.getItem("announcements");
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    // Malformed storage payload ignored and reseeded
  }

  // Seed default announcements if nothing is stored
  try {
    localStorage.setItem("announcements", JSON.stringify(defaultAnnouncements));
  } catch (err) {}
  return [...defaultAnnouncements];
}

function renderAnnouncements() {
  if (!displayList) return;
  const items = getStoredAnnouncements();

  if (items.length === 0) {
    displayList.innerHTML = "<p class='empty-message'>No announcements added yet.</p>";
    return;
  }

  displayList.innerHTML = items.map(function (item) {
    const categoryClass = (item.category || "new").toLowerCase();
    const authorHtml = item.author ? `<p class="announcement-author">Posted by: ${item.author}</p>` : "";
    return `
      <article class="announcement">
        <span class="announcement-tag tag-${categoryClass}">${item.category || "General"}</span>
        <div>
          <h3>${item.title || "Untitled"}</h3>
          <p>${item.description || ""}</p>
          ${authorHtml}
        </div>
      </article>
    `;
  }).join("");
}

// Form reset handler
if (form) {
  form.addEventListener("reset", function () {
    if (statusMsg) {
      statusMsg.textContent = "";
      statusMsg.className = "status-msg";
    }
    if (categorySelect) {
      categorySelect.selectedIndex = 0;
    }
  });
}

// Form submit handler
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = titleInput ? titleInput.value.trim() : "";
    const author = authorInput ? authorInput.value.trim() : "";
    const description = descInput ? descInput.value.trim() : "";
    const category = categorySelect ? categorySelect.value : "New";

    if (!title) {
      if (statusMsg) {
        statusMsg.textContent = "Please enter an announcement title.";
        statusMsg.className = "status-msg error";
      }
      return;
    }

    if (description.length < 10) {
      if (statusMsg) {
        statusMsg.textContent = "Announcement details must be at least 10 characters long.";
        statusMsg.className = "status-msg error";
      }
      return;
    }

    const announcements = getStoredAnnouncements();
    announcements.unshift({
      title: title,
      category: category,
      author: author,
      description: description
    });

    localStorage.setItem("announcements", JSON.stringify(announcements));
    renderAnnouncements();

    if (statusMsg) {
      statusMsg.innerHTML = 'Announcement posted successfully! <a href="index.html#announcements" class="status-link">View in Announcements &rarr;</a>';
      statusMsg.className = "status-msg success";
    }

    // Reset input fields
    if (titleInput) titleInput.value = "";
    if (authorInput) authorInput.value = "";
    if (descInput) descInput.value = "";
    if (categorySelect) categorySelect.selectedIndex = 0;
  });
}

renderAnnouncements();
