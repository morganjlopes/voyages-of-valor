const header = document.querySelector("[data-header]");
const nav = document.getElementById("site-nav");
const toggle = document.querySelector("[data-nav-toggle]");
const pageRegions = [document.getElementById("main"), document.querySelector(".site-footer")];
const desktop = window.matchMedia("(min-width: 901px)");

const isMenuOpen = () => toggle.getAttribute("aria-expanded") === "true";

const setMenu = (open, { restoreFocus = false } = {}) => {
  if (open === isMenuOpen()) return;
  toggle.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("is-open", open);
  document.documentElement.classList.toggle("menu-open", open);
  pageRegions.forEach((region) => { if (region) region.inert = open; });
  if (open) nav.querySelector("a")?.focus();
  else if (restoreFocus) toggle.focus();
};

toggle.addEventListener("click", () => setMenu(!isMenuOpen()));
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("click", (event) => {
  if (isMenuOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isMenuOpen()) setMenu(false, { restoreFocus: true });
});
desktop.addEventListener("change", (event) => {
  if (event.matches) setMenu(false);
});

const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  });
}, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

document.querySelectorAll(".reveal").forEach((el) => {
  if (el.getBoundingClientRect().top < window.innerHeight) {
    el.classList.add("is-visible");
    return;
  }
  const siblings = [...el.parentElement.children].filter((child) => child.classList.contains("reveal"));
  el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 5) * 70}ms`;
  revealObserver.observe(el);
});
document.documentElement.classList.add("reveal-ready");

const buyBar = document.querySelector("[data-buy-bar]");
const buyAnchor = document.querySelector("[data-buy-anchor]");
if (buyBar && buyAnchor) {
  new IntersectionObserver(([entry]) => {
    buyBar.classList.toggle("is-visible", !entry.isIntersecting);
  }).observe(buyAnchor);
}

document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});
