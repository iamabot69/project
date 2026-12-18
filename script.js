const settings = window.SITE_CONFIG || {};
const siteName = settings.siteName || "Project Makima";
document.querySelectorAll("[data-site-name]").forEach((el) => el.textContent = siteName);
document.title = siteName + " — College Project";
const contact = document.getElementById("contact-link");
if (contact && settings.contactEmail) contact.href = "mailto:" + settings.contactEmail;
document.getElementById("year").textContent = new Date().getFullYear();

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));