// Initialize interactive page features once the document has loaded.
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".site-nav");
  const dropdown = document.querySelector(".dropdown");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const backToTopButton = document.getElementById("back-to-top");

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", toggleMobileNav);
  }

  if (dropdown) {
    dropdown.addEventListener("click", toggleDropdown);
  }

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", validateContactForm);
  }

  if (backToTopButton) {
    window.addEventListener("scroll", updateBackToTopButton);
    updateBackToTopButton();
  }
});

// Show or hide the navigation links when the menu button is pressed.
function toggleMobileNav() {
  const siteNav = document.querySelector(".site-nav");
  const button = document.querySelector(".menu-toggle");

  if (!siteNav || !button) return;

  siteNav.classList.toggle("open");
  const expanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!expanded));
}

// Open the service dropdown when it is tapped on small screens.
function toggleDropdown(event) {
  if (window.innerWidth > 700) return;

  const dropdown = document.querySelector(".dropdown");
  if (!dropdown) return;

  event.preventDefault();
  dropdown.classList.toggle("open");
}

// Validate the contact form before it is submitted.
function validateContactForm(event) {
  const form = event.currentTarget;
  const name = form.querySelector("#name").value.trim();
  const email = form.querySelector("#email").value.trim();
  const subject = form.querySelector("#subject").value.trim();
  const message = form.querySelector("#message").value.trim();
  const status = document.getElementById("form-status");

  if (!name || !email || !subject || !message) {
    event.preventDefault();
    status.textContent = "Please complete every field before submitting.";
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    event.preventDefault();
    status.textContent = "Please enter a valid email address.";
    return;
  }

  status.textContent = "Thank you for reaching out. Your message has been received.";
}

// Show the back-to-top button only after the user scrolls down.
function updateBackToTopButton() {
  const button = document.getElementById("back-to-top");
  if (!button) return;

  if (window.scrollY > 300) {
    button.classList.add("visible");
  } else {
    button.classList.remove("visible");
  }
}
