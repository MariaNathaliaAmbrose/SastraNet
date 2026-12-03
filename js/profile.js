// ==========================================================
// SASTRANET Student Profile & Academic Dashboard Script
// ==========================================================

// ----- Demo Student Profiles -----
const studentProfiles = [
  {
    id: 1,
    name: "Aditya V. Raman",
    regNo: "125003184",
    branch: "B.Tech Computer Science & Engg",
    semester: "3rd Year · Semester VI",
    section: "B",
    email: "aditya.raman@sastra.ac.in",
    advisor: "Dr. K. Swaminathan",
    cgpa: 8.92,
    creditsEarned: 118,
    feesTotal: 115000,
    feesPaid: 95000,
    feesPending: 20000,
    feeDueDate: "25 Nov 2026",
    attendanceOverall: 88.4,
    avatarInitials: "AR"
  },
  {
    id: 2,
    name: "Priya Sundaram",
    regNo: "125003210",
    branch: "B.Tech Information Technology",
    semester: "3rd Year · Semester VI",
    section: "A",
    email: "priya.sundaram@sastra.ac.in",
    advisor: "Dr. M. Soundararajan",
    cgpa: 9.35,
    creditsEarned: 122,
    feesTotal: 115000,
    feesPaid: 115000,
    feesPending: 0,
    feeDueDate: "Fully Paid",
    attendanceOverall: 94.2,
    avatarInitials: "PS"
  }
];

// ----- Academic Timetable Data -----
const timetableData = [
  { day: "Monday", time: "08:45 AM - 09:45 AM", code: "CSE311", title: "Compiler Design", room: "VL-204", faculty: "Dr. S. Ramakrishnan", status: "Upcoming" },
  { day: "Monday", time: "09:45 AM - 10:45 AM", code: "CSE312", title: "Computer Networks", room: "VL-302", faculty: "Prof. R. Venkatesh", status: "Upcoming" },
  { day: "Monday", time: "11:00 AM - 12:00 PM", code: "CSE313", title: "Database Management Systems", room: "VL-105", faculty: "Dr. K. Swaminathan", status: "Upcoming" },
  { day: "Monday", time: "02:00 PM - 04:00 PM", code: "CSE315", title: "Web & Cloud Technologies Lab", room: "Turing Lab 2", faculty: "Prof. P. Arvind", status: "Lab Session" },

  { day: "Tuesday", time: "08:45 AM - 09:45 AM", code: "CSE314", title: "Machine Learning Foundations", room: "VV-308", faculty: "Dr. A. Meenakshi", status: "Upcoming" },
  { day: "Tuesday", time: "09:45 AM - 10:45 AM", code: "CSE311", title: "Compiler Design", room: "VL-204", faculty: "Dr. S. Ramakrishnan", status: "Upcoming" },
  { day: "Tuesday", time: "11:00 AM - 12:00 PM", code: "MAT302", title: "Discrete Mathematical Structures", room: "VV-102", faculty: "Dr. N. Parthasarathy", status: "Upcoming" },
  { day: "Tuesday", time: "02:00 PM - 03:00 PM", code: "CSE316", title: "Technical Seminar & Project Track", room: "Seminar Hall 1", faculty: "Panel Leads", status: "Interactive" },

  { day: "Wednesday", time: "08:45 AM - 09:45 AM", code: "CSE312", title: "Computer Networks", room: "VL-302", faculty: "Prof. R. Venkatesh", status: "Upcoming" },
  { day: "Wednesday", time: "09:45 AM - 10:45 AM", code: "CSE313", title: "Database Management Systems", room: "VL-105", faculty: "Dr. K. Swaminathan", status: "Upcoming" },
  { day: "Wednesday", time: "11:00 AM - 01:00 PM", code: "CSE317", title: "Networks & Security Lab", room: "Babbage Lab 1", faculty: "Prof. R. Venkatesh", status: "Lab Session" },
  { day: "Wednesday", time: "02:00 PM - 03:00 PM", code: "ENG301", title: "Professional Ethics & Values", room: "VV-205", faculty: "Dr. G. Lakshmi", status: "Upcoming" },

  { day: "Thursday", time: "08:45 AM - 09:45 AM", code: "CSE314", title: "Machine Learning Foundations", room: "VV-308", faculty: "Dr. A. Meenakshi", status: "Upcoming" },
  { day: "Thursday", time: "09:45 AM - 10:45 AM", code: "MAT302", title: "Discrete Mathematical Structures", room: "VV-102", faculty: "Dr. N. Parthasarathy", status: "Upcoming" },
  { day: "Thursday", time: "11:00 AM - 12:00 PM", code: "CSE311", title: "Compiler Design", room: "VL-204", faculty: "Dr. S. Ramakrishnan", status: "Upcoming" },
  { day: "Thursday", time: "02:00 PM - 04:00 PM", code: "CSE318", title: "Database Systems Lab", room: "Turing Lab 1", faculty: "Dr. K. Swaminathan", status: "Lab Session" },

  { day: "Friday", time: "08:45 AM - 09:45 AM", code: "CSE313", title: "Database Management Systems", room: "VL-105", faculty: "Dr. K. Swaminathan", status: "Upcoming" },
  { day: "Friday", time: "09:45 AM - 10:45 AM", code: "CSE312", title: "Computer Networks", room: "VL-302", faculty: "Prof. R. Venkatesh", status: "Upcoming" },
  { day: "Friday", time: "11:00 AM - 12:00 PM", code: "CSE314", title: "Machine Learning Foundations", room: "VV-308", faculty: "Dr. A. Meenakshi", status: "Upcoming" },
  { day: "Friday", time: "02:00 PM - 03:30 PM", code: "CLUB301", title: "SASTRANET Tech Track & Mentorship", room: "Activity Centre", faculty: "Student Core Leads", status: "Club Meet" }
];

// ----- Subject Attendance Data -----
const attendanceSubjects = [
  { code: "CSE311", title: "Compiler Design", held: 24, attended: 21 },
  { code: "CSE312", title: "Computer Networks", held: 26, attended: 23 },
  { code: "CSE313", title: "Database Management Systems", held: 25, attended: 22 },
  { code: "CSE314", title: "Machine Learning Foundations", held: 22, attended: 19 },
  { code: "CSE315", title: "Web & Cloud Technologies Lab", held: 12, attended: 12 },
  { code: "CSE317", title: "Networks & Security Lab", held: 12, attended: 11 },
  { code: "MAT302", title: "Discrete Mathematical Structures", held: 24, attended: 20 },
  { code: "ENG301", title: "Professional Ethics & Values", held: 14, attended: 12 }
];

// ----- Past Payments Data -----
const pastPaymentsData = [
  { semester: "Semester V", amount: "₹1,10,000", date: "10 Aug 2025", txnId: "TXN9842109", status: "Paid" },
  { semester: "Semester IV", amount: "₹1,10,000", date: "05 Jan 2025", txnId: "TXN8741294", status: "Paid" },
  { semester: "Semester III", amount: "₹1,05,000", date: "12 Aug 2024", txnId: "TXN7412589", status: "Paid" },
  { semester: "Semester II", amount: "₹1,05,000", date: "14 Jan 2024", txnId: "TXN6325418", status: "Paid" },
  { semester: "Semester I", amount: "₹1,25,000", date: "20 Jul 2023", txnId: "TXN5124879", status: "Paid" }
];

// ----- Profile State Management -----
function getCurrentStudent() {
  try {
    const saved = localStorage.getItem("sastranet_active_student");
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return studentProfiles[0];
}

function saveCurrentStudent(student) {
  try {
    localStorage.setItem("sastranet_active_student", JSON.stringify(student));
  } catch (e) {}
}

let activeStudent = getCurrentStudent();
let activeDayFilter = "All";

// ----- DOM Elements -----
const studentNameDisplay = document.getElementById("studentNameDisplay");
const studentRegDisplay = document.getElementById("studentRegDisplay");
const studentBranchDisplay = document.getElementById("studentBranchDisplay");
const studentSemDisplay = document.getElementById("studentSemDisplay");
const studentSecDisplay = document.getElementById("studentSecDisplay");
const studentAdvisorDisplay = document.getElementById("studentAdvisorDisplay");
const studentEmailDisplay = document.getElementById("studentEmailDisplay");
const profileAvatarLarge = document.getElementById("profileAvatarLarge");

const cgpaValue = document.getElementById("cgpaValue");
const cgpaProgressBar = document.getElementById("cgpaProgressBar");
const attendanceValue = document.getElementById("attendanceValue");
const attendanceProgressBar = document.getElementById("attendanceProgressBar");
const attendanceStatusPill = document.getElementById("attendanceStatusPill");
const feesPendingValue = document.getElementById("feesPendingValue");
const feesProgressBar = document.getElementById("feesProgressBar");
const feeDueSubText = document.getElementById("feeDueSubText");
const feePaidAmount = document.getElementById("feePaidAmount");
const feeBalanceAmount = document.getElementById("feeBalanceAmount");
const feeAlertBox = document.getElementById("feeAlertBox");

const sidebarDrawer = document.getElementById("sidebarDrawer");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const sidebarToggleBtn = document.getElementById("sidebarToggleBtn");
const sidebarCloseBtn = document.getElementById("sidebarCloseBtn");
const sidebarName = document.getElementById("sidebarName");
const sidebarReg = document.getElementById("sidebarReg");
const sidebarAvatar = document.getElementById("sidebarAvatar");
const sidebarCgpaBadge = document.getElementById("sidebarCgpaBadge");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const currentYear = document.getElementById("currentYear");
const toast = document.getElementById("profileToast");
const toastMessage = document.getElementById("toastMessage");

// ----- Toast Notification Helper -----
function showToast(msg, icon = "✅") {
  if (!toast) return;
  const iconEl = document.getElementById("toastIcon");
  if (iconEl) iconEl.textContent = icon;
  if (toastMessage) toastMessage.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
}

// ----- Update UI with Active Student Data -----
function renderStudentDetails() {
  if (studentNameDisplay) studentNameDisplay.textContent = activeStudent.name;
  if (studentRegDisplay) studentRegDisplay.textContent = activeStudent.regNo;
  if (studentBranchDisplay) studentBranchDisplay.textContent = activeStudent.branch;
  if (studentSemDisplay) studentSemDisplay.textContent = activeStudent.semester;
  if (studentSecDisplay) studentSecDisplay.textContent = activeStudent.section;
  if (studentAdvisorDisplay) studentAdvisorDisplay.textContent = activeStudent.advisor;
  if (studentEmailDisplay) studentEmailDisplay.textContent = activeStudent.email;
  if (profileAvatarLarge) profileAvatarLarge.textContent = activeStudent.avatarInitials;

  // Key metrics
  if (cgpaValue) cgpaValue.innerHTML = `${activeStudent.cgpa} <span class="metric-denom">/ 10.0</span>`;
  if (cgpaProgressBar) cgpaProgressBar.style.width = `${(activeStudent.cgpa / 10) * 100}%`;

  if (attendanceValue) attendanceValue.textContent = `${activeStudent.attendanceOverall}%`;
  if (attendanceProgressBar) attendanceProgressBar.style.width = `${activeStudent.attendanceOverall}%`;
  if (attendanceStatusPill) {
    if (activeStudent.attendanceOverall >= 75) {
      attendanceStatusPill.className = "status-pill safe";
      attendanceStatusPill.textContent = "Safe · Eligible for Exams";
    } else {
      attendanceStatusPill.className = "status-pill warning";
      attendanceStatusPill.textContent = "Warning · Below 75% Criteria";
    }
  }

  // Fees values
  if (feesPendingValue) {
    feesPendingValue.textContent = `₹${activeStudent.feesPending.toLocaleString("en-IN")}`;
    feesPendingValue.style.color = activeStudent.feesPending > 0 ? "var(--fee-alert-border)" : "var(--pop-mint)";
  }
  if (feePaidAmount) feePaidAmount.textContent = `₹${activeStudent.feesPaid.toLocaleString("en-IN")}`;
  if (feeBalanceAmount) feeBalanceAmount.textContent = `₹${activeStudent.feesPending.toLocaleString("en-IN")}`;

  const feePaidPercent = Math.min(100, Math.round((activeStudent.feesPaid / activeStudent.feesTotal) * 100));
  if (feesProgressBar) feesProgressBar.style.width = `${feePaidPercent}%`;

  if (feeDueSubText) {
    feeDueSubText.textContent = activeStudent.feesPending > 0 ? `Due Date: ${activeStudent.feeDueDate}` : "All Fees Cleared!";
  }

  if (feeAlertBox) {
    if (activeStudent.feesPending > 0) {
      feeAlertBox.style.display = "block";
      feeAlertBox.classList.remove("cleared");
      feeAlertBox.innerHTML = `⚠️ <strong>Pending Payment Reminder:</strong> ₹${activeStudent.feesPending.toLocaleString("en-IN")} is due before ${activeStudent.feeDueDate} to avoid late registration penalties.`;
    } else {
      feeAlertBox.style.display = "block";
      feeAlertBox.classList.add("cleared");
      feeAlertBox.innerHTML = `🎉 <strong>Fees Fully Cleared:</strong> All dues for Semester VI have been paid. No outstanding balance.`;
    }
  }

  // Sidebar snippet
  if (sidebarName) sidebarName.textContent = activeStudent.name;
  if (sidebarReg) sidebarReg.textContent = `Reg: ${activeStudent.regNo}`;
  if (sidebarAvatar) sidebarAvatar.textContent = activeStudent.avatarInitials;
  if (sidebarCgpaBadge) sidebarCgpaBadge.textContent = `CGPA: ${activeStudent.cgpa}`;
}

// ----- Timetable Rendering -----
function renderTimetable(filterDay = "All") {
  const tbody = document.getElementById("timetableBody");
  if (!tbody) return;

  const filtered = filterDay === "All"
    ? timetableData
    : timetableData.filter(item => item.day.toLowerCase() === filterDay.toLowerCase());

  tbody.innerHTML = filtered.map(item => {
    return `
      <tr>
        <td><strong>${item.day}</strong></td>
        <td>${item.time}</td>
        <td>
          <span class="course-code-badge">${item.code}</span>
          ${item.title}
        </td>
        <td>${item.room}</td>
        <td>${item.faculty}</td>
        <td><span class="status-pill safe">${item.status}</span></td>
      </tr>
    `;
  }).join("");
}

// ----- Attendance Table Rendering -----
function renderAttendanceTable() {
  const tbody = document.getElementById("attendanceTableBody");
  if (!tbody) return;

  tbody.innerHTML = attendanceSubjects.map(sub => {
    const percent = ((sub.attended / sub.held) * 100).toFixed(1);
    const isSafe = percent >= 75;
    
    // Bunk margin: how many classes can safely miss, or how many must attend to reach 75%
    let marginText = "";
    if (isSafe) {
      const canMiss = Math.floor((sub.attended - (0.75 * sub.held)) / 0.75);
      marginText = canMiss > 0 ? `Can miss ${canMiss} more` : `Attend next class`;
    } else {
      const mustAttend = Math.ceil(((0.75 * sub.held) - sub.attended) / 0.25);
      marginText = `Must attend next ${mustAttend}`;
    }

    return `
      <tr>
        <td><span class="course-code-badge">${sub.code}</span></td>
        <td><strong>${sub.title}</strong></td>
        <td>${sub.held}</td>
        <td>${sub.attended}</td>
        <td><strong>${percent}%</strong></td>
        <td>
          <span class="status-pill ${isSafe ? 'safe' : 'warning'}">
            ${isSafe ? 'Eligible' : 'Shortage'}
          </span>
        </td>
        <td class="${isSafe ? 'margin-safe' : 'margin-warn'}">${marginText}</td>
      </tr>
    `;
  }).join("");
}

// ----- Past Payments Table Rendering -----
function renderPastPayments() {
  const tbody = document.getElementById("pastPaymentsBody");
  if (!tbody) return;

  tbody.innerHTML = pastPaymentsData.map(p => {
    return `
      <tr>
        <td><strong>${p.semester}</strong></td>
        <td>${p.amount}</td>
        <td>${p.date}</td>
        <td><code>${p.txnId}</code></td>
        <td><span class="status-pill paid">${p.status}</span></td>
      </tr>
    `;
  }).join("");
}

// ----- Tab Navigation -----
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanes = document.querySelectorAll(".tab-pane");

tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const targetTab = btn.dataset.tab;
    tabButtons.forEach(b => b.classList.remove("active"));
    tabPanes.forEach(p => p.classList.remove("active"));

    btn.classList.add("active");
    const activePane = document.getElementById(targetTab);
    if (activePane) activePane.classList.add("active");
  });
});

// Check URL hash on load
function handleHashNavigation() {
  const hash = window.location.hash;
  if (hash === "#timetable") {
    const tabBtn = document.getElementById("tabBtnTimetable");
    if (tabBtn) tabBtn.click();
  } else if (hash === "#attendance") {
    const tabBtn = document.getElementById("tabBtnAttendance");
    if (tabBtn) tabBtn.click();
  } else if (hash === "#fees") {
    const tabBtn = document.getElementById("tabBtnFees");
    if (tabBtn) tabBtn.click();
  }
}

// ----- Day Filter for Timetable -----
const dayFilterButtons = document.querySelectorAll(".day-btn");
dayFilterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    dayFilterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeDayFilter = btn.dataset.day;
    renderTimetable(activeDayFilter);
  });
});

// ----- Fees Payment Simulator -----
const payFeesBtn = document.getElementById("payFeesBtn");
if (payFeesBtn) {
  payFeesBtn.addEventListener("click", () => {
    if (activeStudent.feesPending <= 0) {
      showToast("All fees are already paid! No pending balance.", "ℹ️");
      return;
    }

    const confirmPayment = confirm(
      `Confirm Online Fee Payment of ₹${activeStudent.feesPending.toLocaleString("en-IN")} for Semester VI?\n\nThis will update your payment status to Paid and generate an official university e-receipt.`
    );

    if (confirmPayment) {
      const paidAmt = activeStudent.feesPending;
      activeStudent.feesPaid += paidAmt;
      activeStudent.feesPending = 0;
      activeStudent.feeDueDate = "Fully Paid";
      saveCurrentStudent(activeStudent);
      renderStudentDetails();

      // Add to past payments table
      const newTxn = "TXN" + Math.floor(1000000 + Math.random() * 9000000);
      pastPaymentsData.unshift({
        semester: "Semester VI",
        amount: `₹${paidAmt.toLocaleString("en-IN")}`,
        date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
        txnId: newTxn,
        status: "Paid"
      });
      renderPastPayments();

      showToast(`Fee payment of ₹${paidAmt.toLocaleString("en-IN")} successful! Receipt #${newTxn} generated.`, "🎉");
    }
  });
}

// ----- Download Receipt Simulation -----
const downloadReceiptBtn = document.getElementById("downloadReceiptBtn");
if (downloadReceiptBtn) {
  downloadReceiptBtn.addEventListener("click", () => {
    const receiptContent = `======================================================
SASTRA DEEMED TO BE UNIVERSITY
OFFICIAL SEMESTER FEE E-RECEIPT (2025-2026)
======================================================
Student Name    : ${activeStudent.name}
Register Number : ${activeStudent.regNo}
Department      : ${activeStudent.branch}
Academic Term   : Semester VI
Total Fee Paid  : ₹${activeStudent.feesPaid.toLocaleString("en-IN")}
Pending Balance : ₹${activeStudent.feesPending.toLocaleString("en-IN")}
Payment Status  : ${activeStudent.feesPending === 0 ? "PAID IN FULL" : "PARTIAL PAID"}
Generated On    : ${new Date().toLocaleString()}
Txn Reference   : TXN-${Math.floor(10000000 + Math.random() * 90000000)}
======================================================
Verified by SASTRA Finance & Accounts Division.
`;
    const blob = new Blob([receiptContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `SASTRA_Fee_Receipt_${activeStudent.regNo}_Sem6.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Receipt downloaded successfully!", "📥");
  });
}

// ----- Switch Demo Student -----
const switchStudentBtn = document.getElementById("switchStudentBtn");
if (switchStudentBtn) {
  switchStudentBtn.addEventListener("click", () => {
    const nextStudent = activeStudent.id === 1 ? studentProfiles[1] : studentProfiles[0];
    activeStudent = nextStudent;
    saveCurrentStudent(activeStudent);
    renderStudentDetails();
    showToast(`Switched student profile to: ${activeStudent.name}`, "🔄");
  });
}

// ----- Edit Profile Modal Handling -----
const editProfileBtn = document.getElementById("editProfileBtn");
const editProfileModal = document.getElementById("editProfileModal");
const closeEditProfileBtn = document.getElementById("closeEditProfileBtn");
const cancelEditProfileBtn = document.getElementById("cancelEditProfileBtn");
const editProfileForm = document.getElementById("editProfileForm");

const editNameInput = document.getElementById("editNameInput");
const editRegInput = document.getElementById("editRegInput");
const editBranchInput = document.getElementById("editBranchInput");
const editCgpaInput = document.getElementById("editCgpaInput");
const editPendingFeeInput = document.getElementById("editPendingFeeInput");

function openEditModal() {
  if (!editProfileModal) return;
  if (editNameInput) editNameInput.value = activeStudent.name;
  if (editRegInput) editRegInput.value = activeStudent.regNo;
  if (editBranchInput) editBranchInput.value = activeStudent.branch;
  if (editCgpaInput) editCgpaInput.value = activeStudent.cgpa;
  if (editPendingFeeInput) editPendingFeeInput.value = activeStudent.feesPending;
  editProfileModal.classList.add("active");
}

function closeEditModal() {
  if (editProfileModal) editProfileModal.classList.remove("active");
}

if (editProfileBtn) editProfileBtn.addEventListener("click", openEditModal);
if (closeEditProfileBtn) closeEditProfileBtn.addEventListener("click", closeEditModal);
if (cancelEditProfileBtn) cancelEditProfileBtn.addEventListener("click", closeEditModal);

if (editProfileForm) {
  editProfileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    activeStudent.name = editNameInput.value.trim();
    activeStudent.regNo = editRegInput.value.trim();
    activeStudent.branch = editBranchInput.value.trim();
    activeStudent.cgpa = parseFloat(editCgpaInput.value);
    activeStudent.feesPending = parseInt(editPendingFeeInput.value, 10) || 0;
    activeStudent.avatarInitials = activeStudent.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();

    saveCurrentStudent(activeStudent);
    renderStudentDetails();
    closeEditModal();
    showToast("Student profile updated successfully!", "✅");
  });
}

// ----- Sidebar Toggle Handling -----
function toggleSidebar(open) {
  if (!sidebarDrawer || !sidebarBackdrop) return;
  if (open) {
    sidebarDrawer.classList.add("active");
    sidebarBackdrop.classList.add("active");
    sidebarToggleBtn && sidebarToggleBtn.setAttribute("aria-expanded", "true");
  } else {
    sidebarDrawer.classList.remove("active");
    sidebarBackdrop.classList.remove("active");
    sidebarToggleBtn && sidebarToggleBtn.setAttribute("aria-expanded", "false");
  }
}

if (sidebarToggleBtn) {
  sidebarToggleBtn.addEventListener("click", () => toggleSidebar(true));
}
if (sidebarCloseBtn) {
  sidebarCloseBtn.addEventListener("click", () => toggleSidebar(false));
}
if (sidebarBackdrop) {
  sidebarBackdrop.addEventListener("click", () => toggleSidebar(false));
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    toggleSidebar(false);
    closeEditModal();
  }
});

// ----- Mobile Navigation Toggle -----
function setMenuOpen(isOpen) {
  if (!navLinks) return;
  navLinks.classList.toggle("open", isOpen);
  if (menuToggle) {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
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

// ----- Initialize -----
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

renderStudentDetails();
renderTimetable("All");
renderAttendanceTable();
renderPastPayments();
handleHashNavigation();
window.addEventListener("hashchange", handleHashNavigation);
