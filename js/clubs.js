// ==========================================================
// SASTRANET Clubs, Carousel & Social Feed Script
// ==========================================================

// ----- Initial Campus Clubs Data -----
const initialClubs = [
  {
    id: 1,
    name: "SASTRANET Coding Club",
    category: "Tech",
    icon: "💻",
    members: 460,
    desc: "Competitive programming, open-source projects, and full-stack software development workshops.",
    joined: true
  },
  {
    id: 2,
    name: "Mechatronics & Robotics Guild",
    category: "Robotics",
    icon: "🤖",
    members: 320,
    desc: "Autonomous bots, drone swarms, PCB fabrication, and annual national RoboWars battles.",
    joined: false
  },
  {
    id: 3,
    name: "AI/ML Research & Innovation Hub",
    category: "AI",
    icon: "🧠",
    members: 410,
    desc: "Computer vision, deep neural networks, LLM agents, and Kaggle research hackathons.",
    joined: true
  },
  {
    id: 4,
    name: "DesignCraft UI/UX & Media Hub",
    category: "Design",
    icon: "🎨",
    members: 280,
    desc: "Product design sprints, Figma prototypes, design systems, animation, and video production.",
    joined: false
  },
  {
    id: 5,
    name: "CyberShield Security Club",
    category: "Tech",
    icon: "🛡️",
    members: 310,
    desc: "Ethical hacking, Capture The Flag (CTF) tournaments, network defense, and zero-day analysis.",
    joined: false
  },
  {
    id: 6,
    name: "SASTRA Literary & Debating Society",
    category: "Design",
    icon: "📚",
    members: 240,
    desc: "Parliamentary debates, creative storytelling, technical writing, and public speaking mastery.",
    joined: false
  }
];

// ----- Seed Club Social Posts (LinkedIn / Instagram Style) -----
const initialPosts = [
  {
    id: 101,
    clubName: "SASTRANET Coding Club",
    author: "Aditya V. Raman",
    role: "Club Lead",
    avatar: "AR",
    time: "2 hours ago",
    content: "Thrilled to announce that Team SASTRANET bagged 1st Place at the South Zone Inter-Collegiate Hackathon! 🏆 24 hours of intense caffeine-fueled building led to an AI-powered automated grading pipeline. Huge congratulations to all team members! #Hackathon #Showcase",
    tags: ["#Hackathon", "#Showcase"],
    mediaType: "gradient",
    mediaTheme: "blue",
    mediaTitle: "🏆 1st Place - Inter-Collegiate Hackathon 2026",
    mediaSubtitle: "Organized by ACM & SASTRANET Developers",
    likes: 58,
    likedByUser: false,
    comments: [
      { author: "Dr. K. Swaminathan", text: "Proud of you all! Great representation of our computing school." },
      { author: "Priya Sundaram", text: "Incredible project demo! Looking forward to the GitHub repo release." }
    ]
  },
  {
    id: 102,
    clubName: "Mechatronics & Robotics Guild",
    author: "Rohan Kulkarni",
    role: "Core Lead",
    avatar: "RK",
    time: "5 hours ago",
    content: "Our autonomous drone obstacle navigation prototype just completed its first successful obstacle-avoidance field run in the Student Activity Centre! Registration for the RoboWar Arena closes this Friday. #Workshop #Robotics",
    tags: ["#Workshop", "#Robotics"],
    mediaType: "gradient",
    mediaTheme: "purple",
    mediaTitle: "🤖 Autonomous Drone & Bot Sprint",
    mediaSubtitle: "Field Testing Stage 2 Completed",
    likes: 42,
    likedByUser: true,
    comments: [
      { author: "Vigneshwar M.", text: "Can second-year mechanical students join the pit crew?" },
      { author: "Rohan Kulkarni", text: "Yes Vigneshwar, drop by Lab 3 today at 4:30 PM!" }
    ]
  },
  {
    id: 103,
    clubName: "DesignCraft UI/UX Hub",
    author: "Sneha Varadarajan",
    role: "Design Lead",
    avatar: "SV",
    time: "Yesterday",
    content: "Recap from yesterday's 'Figma Components & Auto-Layout' crash course! Over 120 students built their first live design system with dark mode tokens. Check out the shared community Figma link. #Showcase #Recruitment",
    tags: ["#Showcase", "#Recruitment"],
    mediaType: "gradient",
    mediaTheme: "emerald",
    mediaTitle: "🎨 Figma to Code Design Sprint",
    mediaSubtitle: "120+ Student Prototypes Created",
    likes: 36,
    likedByUser: false,
    comments: [
      { author: "Aditya V. Raman", text: "Awesome session! The token handoff to React was super smooth." }
    ]
  }
];

// ----- Local Storage Helpers -----
function getStoredClubs() {
  try {
    const saved = localStorage.getItem("sastranet_clubs_list");
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return initialClubs;
}

function saveClubs(clubs) {
  try {
    localStorage.setItem("sastranet_clubs_list", JSON.stringify(clubs));
  } catch (e) {}
}

function getStoredPosts() {
  try {
    const saved = localStorage.getItem("sastranet_club_posts");
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return initialPosts;
}

function savePosts(posts) {
  try {
    localStorage.setItem("sastranet_club_posts", JSON.stringify(posts));
  } catch (e) {}
}

let clubs = getStoredClubs();
let posts = getStoredPosts();
let currentClubFilter = "All";

// ----- Toast Helper -----
const toast = document.getElementById("clubsToast");
const toastMessage = document.getElementById("toastMessage");
const toastIcon = document.getElementById("toastIcon");

function showToast(msg, icon = "✅") {
  if (!toast) return;
  if (toastIcon) toastIcon.textContent = icon;
  if (toastMessage) toastMessage.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
}

// ==========================================================
// 1. CAROUSEL IMPLEMENTATION
// ==========================================================
let currentSlide = 0;
const totalSlides = 4;
let carouselTimer = null;

const carouselTrack = document.getElementById("carouselTrack");
const carouselPrevBtn = document.getElementById("carouselPrevBtn");
const carouselNextBtn = document.getElementById("carouselNextBtn");
const carouselDots = document.getElementById("carouselDots");
const carouselSection = document.getElementById("carousel");

function updateCarousel() {
  if (!carouselTrack) return;
  carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

  const dots = document.querySelectorAll(".dot");
  dots.forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentSlide);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateCarousel();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  updateCarousel();
}

if (carouselNextBtn) carouselNextBtn.addEventListener("click", () => {
  nextSlide();
  resetAutoSlide();
});

if (carouselPrevBtn) carouselPrevBtn.addEventListener("click", () => {
  prevSlide();
  resetAutoSlide();
});

if (carouselDots) {
  carouselDots.addEventListener("click", (e) => {
    if (e.target.classList.contains("dot")) {
      const idx = parseInt(e.target.dataset.index, 10);
      if (!isNaN(idx)) {
        currentSlide = idx;
        updateCarousel();
        resetAutoSlide();
      }
    }
  });
}

function startAutoSlide() {
  if (carouselTimer) clearInterval(carouselTimer);
  carouselTimer = setInterval(nextSlide, 5000);
}

function resetAutoSlide() {
  clearInterval(carouselTimer);
  startAutoSlide();
}

if (carouselSection) {
  carouselSection.addEventListener("mouseenter", () => clearInterval(carouselTimer));
  carouselSection.addEventListener("mouseleave", startAutoSlide);
}
startAutoSlide();

// Carousel Registration Modal
const eventRegModal = document.getElementById("eventRegModal");
const eventModalName = document.getElementById("eventModalName");
const closeEventModalBtn = document.getElementById("closeEventModalBtn");
const cancelEventModalBtn = document.getElementById("cancelEventModalBtn");
const confirmEventRegBtn = document.getElementById("confirmEventRegBtn");

document.querySelectorAll(".register-slide-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const eventName = btn.dataset.event || "Featured Club Event";
    if (eventModalName) eventModalName.textContent = eventName;
    if (eventRegModal) eventRegModal.classList.add("active");
  });
});

function closeEventModal() {
  if (eventRegModal) eventRegModal.classList.remove("active");
}

if (closeEventModalBtn) closeEventModalBtn.addEventListener("click", closeEventModal);
if (cancelEventModalBtn) cancelEventModalBtn.addEventListener("click", closeEventModal);
if (confirmEventRegBtn) {
  confirmEventRegBtn.addEventListener("click", () => {
    closeEventModal();
    showToast("Registration confirmed! Entry pass saved to your student profile.", "🎉");
  });
}

// ==========================================================
// 2. CLUBS DIRECTORY RENDERING & JOIN TOGGLE
// ==========================================================
const clubsGrid = document.getElementById("clubsGrid");
const clubFilterGroup = document.getElementById("clubFilterGroup");

function renderClubs() {
  if (!clubsGrid) return;

  const filtered = currentClubFilter === "All"
    ? clubs
    : clubs.filter(c => c.category.toLowerCase() === currentClubFilter.toLowerCase());

  clubsGrid.innerHTML = filtered.map(club => {
    return `
      <div class="club-card" data-club-id="${club.id}">
        <div>
          <div class="club-header">
            <div class="club-logo">${club.icon}</div>
            <div>
              <h3 class="club-title">${club.name}</h3>
              <span class="club-members">${club.members} active members</span>
            </div>
          </div>
          <p class="club-desc">${club.desc}</p>
        </div>
        <div class="club-actions">
          <span class="club-cat-badge">${club.category}</span>
          <button class="join-club-btn ${club.joined ? 'joined' : ''}" data-id="${club.id}">
            ${club.joined ? '✓ Joined' : '+ Join Club'}
          </button>
        </div>
      </div>
    `;
  }).join("");

  // Attach join button event listeners
  document.querySelectorAll(".join-club-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id, 10);
      const targetClub = clubs.find(c => c.id === id);
      if (targetClub) {
        targetClub.joined = !targetClub.joined;
        targetClub.members += targetClub.joined ? 1 : -1;
        saveClubs(clubs);
        renderClubs();
        showToast(
          targetClub.joined ? `Joined ${targetClub.name}!` : `Left ${targetClub.name}`,
          targetClub.joined ? "🌟" : "ℹ️"
        );
      }
    });
  });
}

if (clubFilterGroup) {
  clubFilterGroup.addEventListener("click", (e) => {
    if (e.target.classList.contains("day-btn")) {
      clubFilterGroup.querySelectorAll(".day-btn").forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      currentClubFilter = e.target.dataset.category || "All";
      renderClubs();
    }
  });
}

// ==========================================================
// 3. SOCIAL FEED (LINKEDIN / INSTAGRAM STYLE)
// ==========================================================
const socialFeedList = document.getElementById("socialFeedList");
const composerTextarea = document.getElementById("composerTextarea");
const composerClubSelect = document.getElementById("composerClubSelect");
const composerRoleSelect = document.getElementById("composerRoleSelect");
const publishPostBtn = document.getElementById("publishPostBtn");
const toolChips = document.querySelectorAll(".tool-chip");

let selectedTag = "#Hackathon";

toolChips.forEach(chip => {
  chip.addEventListener("click", () => {
    toolChips.forEach(c => c.classList.remove("selected"));
    chip.classList.add("selected");
    selectedTag = chip.dataset.tag;
  });
});

function renderFeed() {
  if (!socialFeedList) return;

  socialFeedList.innerHTML = posts.map(post => {
    const commentsHtml = (post.comments || []).map(c => `
      <div class="comment-bubble">
        <span class="comment-author">${c.author}:</span>
        <span>${c.text}</span>
      </div>
    `).join("");

    return `
      <article class="social-post-card" id="post-${post.id}" data-id="${post.id}">
        <div class="post-header">
          <div class="post-avatar">${post.avatar || '👤'}</div>
          <div class="post-meta">
            <h4 class="post-author">
              ${post.author}
              <span class="author-role-badge">${post.role}</span>
            </h4>
            <span class="post-club-name">${post.clubName}</span> &middot; <span class="post-time">${post.time}</span>
          </div>
        </div>

        <div class="post-content">
          ${post.content}
          <div class="post-tags">
            ${(post.tags || []).map(t => `<span class="tag-pill">${t}</span>`).join("")}
          </div>
        </div>

        ${post.mediaTitle ? `
          <div class="post-media-box ${post.mediaTheme || 'blue'}">
            <span style="font-size:28px;">🚀</span>
            <div class="post-media-title">${post.mediaTitle}</div>
            <div class="post-media-subtitle">${post.mediaSubtitle || ''}</div>
          </div>
        ` : ''}

        <div class="post-engagement-stats">
          <span>❤️ <span class="likes-count">${post.likes}</span> likes</span>
          <span>💬 ${(post.comments || []).length} comments</span>
        </div>

        <div class="post-actions-bar">
          <button class="action-btn like-btn ${post.likedByUser ? 'liked' : ''}" data-id="${post.id}">
            <span>${post.likedByUser ? '❤️' : '🤍'}</span>
            <span>Like</span>
          </button>
          <button class="action-btn comment-toggle-btn" data-id="${post.id}">
            <span>💬</span>
            <span>Comment</span>
          </button>
          <button class="action-btn share-btn" data-id="${post.id}">
            <span>🔗</span>
            <span>Share</span>
          </button>
        </div>

        <div class="post-comments-container" id="comments-container-${post.id}">
          <div class="comments-list" id="comments-list-${post.id}">
            ${commentsHtml}
          </div>
          <form class="add-comment-box" data-id="${post.id}">
            <input type="text" class="comment-input" placeholder="Add a comment as Aditya..." required>
            <button type="submit" class="comment-submit-btn">Post</button>
          </form>
        </div>
      </article>
    `;
  }).join("");

  attachPostEventListeners();
}

function attachPostEventListeners() {
  // Likes Handler
  document.querySelectorAll(".like-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id, 10);
      const post = posts.find(p => p.id === id);
      if (post) {
        post.likedByUser = !post.likedByUser;
        post.likes += post.likedByUser ? 1 : -1;
        savePosts(posts);
        renderFeed();
      }
    });
  });

  // Share Handler
  document.querySelectorAll(".share-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href);
      }
      showToast("Post link copied to clipboard!", "🔗");
    });
  });

  // Comment Submit Handler
  document.querySelectorAll(".add-comment-box").forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = parseInt(form.dataset.id, 10);
      const input = form.querySelector(".comment-input");
      const text = input ? input.value.trim() : "";
      if (!text) return;

      const post = posts.find(p => p.id === id);
      if (post) {
        if (!post.comments) post.comments = [];
        post.comments.push({
          author: "Aditya V. Raman",
          text: text
        });
        savePosts(posts);
        renderFeed();
        showToast("Comment posted!", "💬");
      }
    });
  });
}

// Publish New Post
if (publishPostBtn) {
  publishPostBtn.addEventListener("click", () => {
    const content = composerTextarea ? composerTextarea.value.trim() : "";
    if (!content) {
      alert("Please write some content for your post!");
      return;
    }

    const clubName = composerClubSelect ? composerClubSelect.value : "SASTRANET Coding Club";
    const role = composerRoleSelect ? composerRoleSelect.value : "Club Lead";

    const newPost = {
      id: Date.now(),
      clubName: clubName,
      author: "Aditya V. Raman",
      role: role,
      avatar: "AR",
      time: "Just now",
      content: content,
      tags: [selectedTag],
      mediaType: "gradient",
      mediaTheme: "emerald",
      mediaTitle: `📢 ${clubName} Update`,
      mediaSubtitle: "Shared via SASTRANET Campus Portal",
      likes: 1,
      likedByUser: true,
      comments: []
    };

    posts.unshift(newPost);
    savePosts(posts);
    renderFeed();

    if (composerTextarea) composerTextarea.value = "";
    showToast("Post published successfully to the clubs feed!", "🚀");
  });
}

// ==========================================================
// 4. SIDEBAR & MOBILE NAVIGATION
// ==========================================================
const sidebarDrawer = document.getElementById("sidebarDrawer");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const sidebarToggleBtn = document.getElementById("sidebarToggleBtn");
const sidebarCloseBtn = document.getElementById("sidebarCloseBtn");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const currentYear = document.getElementById("currentYear");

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
  if (e.key === "Escape") {
    toggleSidebar(false);
    closeEventModal();
  }
});

function setMenuOpen(isOpen) {
  if (!navLinks) return;
  navLinks.classList.toggle("open", isOpen);
  if (menuToggle) {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  }
}

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks && navLinks.classList.contains("open");
    setMenuOpen(!isOpen);
  });
}

if (navLinks) {
  navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") setMenuOpen(false);
  });
}

// Initialize
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

renderClubs();
renderFeed();
