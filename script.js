// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
  nav.classList.toggle("open");
});

// Change hero text
const changeTextBtn = document.getElementById("changeTextBtn");
const heroText = document.getElementById("heroText");

changeTextBtn.addEventListener("click", function () {
  heroText.innerText = "Thanks for your interest! More fitness tips coming soon.";
});

// Contact form (frontend)
const contactForm = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();

  formMsg.innerText = "Thanks " + name + "! Message sent (demo).";
  contactForm.reset();
});