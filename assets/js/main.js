const header = document.querySelector("[data-header]");
const nav = document.getElementById("site-nav");
const toggle = document.querySelector("[data-nav-toggle]");

const setMenu = (open) => {
  toggle.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("is-open", open);
};

toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

const navLinks = [...nav.querySelectorAll('a[href^="#"]')]
  .map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) }))
  .filter(({ section }) => section)
  .sort((a, b) => a.section.offsetTop - b.section.offsetTop);

const markCurrentSection = () => {
  const line = window.scrollY + window.innerHeight * 0.4;
  const current = navLinks.filter(({ section }) => section.offsetTop <= line).pop();
  navLinks.forEach(({ link }) => {
    if (link === current?.link) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
};

let scrollTicking = false;
const onScroll = () => {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
    markCurrentSection();
    scrollTicking = false;
  });
};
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
  const siblings = [...el.parentElement.children].filter((child) => child.classList.contains("reveal"));
  el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 5) * 70}ms`;
  revealObserver.observe(el);
});

const dialog = document.getElementById("book-dialog");
const field = (name) => dialog.querySelector(`[data-field="${name}"]`);

document.querySelectorAll("[data-book]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (typeof dialog.showModal !== "function" || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();

    const card = link.closest(".book");
    const cover = card.querySelector("img");
    const title = card.querySelector(".book-title").textContent;

    field("img").src = cover.currentSrc || cover.src;
    field("img").alt = cover.alt;
    field("title").textContent = title;
    field("price").textContent = card.querySelector(".book-price").textContent;
    field("status").textContent = link.dataset.status || "Illustrated living biography";
    field("desc").textContent = card.querySelector(".book-desc").textContent;
    field("buy").href = link.href;
    field("buy").textContent = link.dataset.status ? "See details in shop" : `Buy ${title}`;

    dialog.showModal();
  });
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog || event.target.closest("[data-dialog-close]")) dialog.close();
});

document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});
