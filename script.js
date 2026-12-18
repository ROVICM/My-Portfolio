// Dark / light mode
const root = document.documentElement, themeBtn = document.getElementById("theme");
function setTheme(dark) {
  root.classList.toggle("dark", dark);
  const action = dark ? "light" : "dark";
  themeBtn.setAttribute("aria-label", `Switch to ${action} mode`);
  themeBtn.title = `Switch to ${action} mode`;
  themeBtn.querySelector(".theme-label").textContent = `${action[0].toUpperCase()}${action.slice(1)} mode`;
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
}
let saved; try { saved = localStorage.getItem("theme"); } catch {}
setTheme(saved === "dark");
themeBtn.onclick = () => setTheme(!root.classList.contains("dark"));

// Mobile menu
const nav = document.querySelector("nav");
const menuBtn = document.getElementById("menu");
function setMenuOpen(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuBtn.onclick = () => setMenuOpen(menuBtn.getAttribute("aria-expanded") !== "true");
nav.onclick = event => {
  if (event.target.closest("a")) setMenuOpen(false);
};

// Bring sections and skill bars into view as the page is explored.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible", "in-view");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
document.querySelectorAll("section:not(#hero) .container, .skill").forEach(el => {
  if (el.classList.contains("skill")) {
    const bar = el.querySelector(".bar i");
    el.style.setProperty("--skill-width", bar.style.width || "70%");
  } else {
    el.classList.add("reveal");
  }
  revealObserver.observe(el);
});

// Highlight the section you are viewing
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) nav.querySelectorAll("a").forEach(a =>
      a.classList.toggle("active", a.hash === "#" + e.target.id));
  });
}, { rootMargin: "-30% 0px -60%" });
document.querySelectorAll("section[id]").forEach(s => observer.observe(s));

// EmailJS configuration: add these values from the EmailJS dashboard.
const emailConfig = {
  serviceId: "service_qbq0fpq",
  templateId: "template_jgggsou",
  publicKey: "_niK10_fuLCkfS6rr"
};
const emailConfigReady = Object.values(emailConfig).every(value => !value.startsWith("YOUR_"));
if (window.emailjs && emailConfigReady) emailjs.init({ publicKey: emailConfig.publicKey });

// Send the contact form through EmailJS and show its status on the page.
const form = document.getElementById("form");
form.onsubmit = async e => {
  e.preventDefault();
  const button = form.querySelector('button[type="submit"]');
  const note = document.getElementById("note");

  if (!window.emailjs || !emailConfigReady) {
    note.textContent = "Email sending is not configured yet.";
    return;
  }

  button.disabled = true;
  note.textContent = "Sending your message...";

  try {
    await emailjs.sendForm(emailConfig.serviceId, emailConfig.templateId, form, {
      publicKey: emailConfig.publicKey
    });
    note.textContent = "Message sent successfully. Thank you for reaching out!";
    form.reset();
  } catch (error) {
    console.error("EmailJS send failed:", error);
    const details = error?.text || error?.message || "Unknown EmailJS error";
    note.textContent = "Email could not be sent: " + details;
  } finally {
    button.disabled = false;
  }
};

document.getElementById("year").textContent = new Date().getFullYear();
