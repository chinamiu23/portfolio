/* ============================================================
   script.js  -  Chinami Ueno's portfolio
   Main interactive feature: DARK MODE TOGGLE (section 1)
   ============================================================ */

/* ---------- 1. DARK MODE TOGGLE ---------- */
const root = document.documentElement;                    // the <html> element
const themeBtn = document.getElementById("themeToggle");  // the button

// Function A: apply a theme ("light" or "dark") to the page
function applyTheme(theme) {
  root.setAttribute("data-theme", theme);   // CSS reads this attribute
  // CONDITIONAL: change the button label depending on the theme
  if (theme === "dark") {
    themeBtn.textContent = "☀️ Light";
  } else {
    themeBtn.textContent = "🌙 Dark";
  }
}

// Function B: runs every time the button is clicked
function toggleTheme() {
  const current = root.getAttribute("data-theme");
  // CONDITIONAL: if it is dark now, switch to light. Otherwise switch to dark.
  const next = (current === "dark") ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
}

// On page load: use the saved choice, or the device's setting
let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
if (savedTheme) {
  applyTheme(savedTheme);
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  applyTheme("dark");
} else {
  applyTheme("light");
}
themeBtn.addEventListener("click", toggleTheme);   // click -> toggleTheme()


/* ---------- 2. MOBILE MENU ---------- */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function toggleMenu() {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
}
menuBtn.addEventListener("click", toggleMenu);
// LOOP: close the menu after any link is tapped
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
  });
});


/* ---------- 3. BACK-TO-TOP BUTTON ---------- */
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {          // CONDITIONAL: show only after scrolling down
    toTop.classList.add("show");
  } else {
    toTop.classList.remove("show");
  }
});
toTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


/* ---------- 4. SCROLL REVEAL ---------- */
root.classList.add("js");   // tells CSS that JavaScript works (hides .reveal items)

function revealOnScroll(entries, observer) {
  for (const entry of entries) {            // LOOP over reported elements
    if (entry.isIntersecting) {             // CONDITIONAL: is it on screen?
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  }
}
const observer = new IntersectionObserver(revealOnScroll, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(function (el) { observer.observe(el); });
