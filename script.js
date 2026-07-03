// =========================================================
// SoundWave Audio — Shared JavaScript
// =========================================================

// Keep a simple running cart count across the products page.
let cartCount = 0;

// Highlight the current page's nav link.
function setActiveNavLink() {
  const links = document.querySelectorAll("nav.navbar a");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  links.forEach(function (link) {
    const linkPage = link.getAttribute("href");
    if (linkPage === currentPage) {
      link.classList.add("active");
    }
  });
}

// Button 1 (Products page): Add to Cart
// Called via onclick="addToCart(this, 'Product Name')"
function addToCart(button, productName) {
  cartCount += 1;

  const cartPill = document.getElementById("cartCount");
  if (cartPill) {
    cartPill.textContent = "Cart (" + cartCount + ")";
  }

  const originalText = button.getAttribute("data-original") || button.textContent;
  button.setAttribute("data-original", originalText);
  button.textContent = "Added ✓";
  button.classList.add("added");

  setTimeout(function () {
    button.textContent = originalText;
    button.classList.remove("added");
  }, 1200);

  const note = document.getElementById("cartNote");
  if (note) {
    note.textContent = productName + " was added to your cart. You now have " + cartCount + " item(s).";
  }
}

// Button 2 (Contact page): Send Message
// Called via onclick="sendMessage(event)"
function sendMessage(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const status = document.getElementById("formStatus");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name === "" || email === "" || message === "") {
    status.textContent = "Please fill in every field before sending.";
    status.className = "error";
    return;
  }

  if (!emailPattern.test(email)) {
    status.textContent = "That email address doesn't look right — please check it.";
    status.className = "error";
    return;
  }

  status.textContent = "Thanks, " + name + "! Your message has been sent. We'll reply to " + email + " soon.";
  status.className = "ok";
  document.getElementById("contactForm").reset();
}

document.addEventListener("DOMContentLoaded", setActiveNavLink);
