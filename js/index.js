// Simple routing logic
const pages = {
  home: document.getElementById("home-template").content,
  about: document.getElementById("about-template").content,
  contact: document.getElementById("contact-template").content,
};

const pageContent = document.getElementById("page-content");
const navLinks = document.querySelectorAll(".nav-link");

function loadPage(page) {
  pageContent.innerHTML = "";
  pageContent.appendChild(document.importNode(pages[page], true));
  // Update active nav link
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.page === page);
  });
}

// Handle navigation
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const page = link.dataset.page;
    loadPage(page);
    // Update URL hash
    window.location.hash = page;
  });
});

// Load page based on URL hash or default to home
window.addEventListener("hashchange", () => {
  const page = window.location.hash.slice(1) || "home";
  if (pages[page]) loadPage(page);
});

// Initial page load
const initialPage = window.location.hash.slice(1) || "home";
loadPage(pages[initialPage] ? initialPage : "home");
