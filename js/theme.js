// ==========================================================
// SASTRANET Theme Manager (Light & Dark Mode - Pop Art Student OS)
// ==========================================================
(function () {
  const STORAGE_KEY = "sastranet_theme";

  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        return saved;
      }
    } catch (e) {}

    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {}
    updateToggleButtons(theme);
  }

  function updateToggleButtons(theme) {
    const buttons = document.querySelectorAll("[data-theme-toggle]");
    buttons.forEach(function (btn) {
      const isDark = theme === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", isDark ? "Switch to Light Mode" : "Switch to Dark Mode");
      btn.setAttribute("title", isDark ? "Switch to Light Mode" : "Switch to Dark Mode");

      const iconEl = btn.querySelector(".theme-toggle-icon");
      const labelEl = btn.querySelector(".theme-toggle-label");
      if (iconEl) iconEl.textContent = isDark ? "☀️" : "🌙";
      if (labelEl) labelEl.textContent = isDark ? "Light" : "Dark";
    });
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current === "dark" ? "light" : "dark");
  }

  // Apply immediately on load
  const initialTheme = getPreferredTheme();
  applyTheme(initialTheme);

  // Bind click handlers once DOM is ready
  function initThemeButtons() {
    updateToggleButtons(document.documentElement.getAttribute("data-theme") || initialTheme);
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", toggleTheme);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initThemeButtons);
  } else {
    initThemeButtons();
  }
})();
