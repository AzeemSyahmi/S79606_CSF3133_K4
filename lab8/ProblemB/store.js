"use strict";

// Cart: product name -> { price, quantity }
const cart = new Map();
const toast = bootstrap.Toast.getOrCreateInstance(document.getElementById("toast"));

// Every Clear Cart button (navbar and modal) has the class "clear-cart"
const clearButtons = document.querySelectorAll(".clear-cart");

function showMessage(text) {
  document.getElementById("toastText").textContent = text;
  toast.show();
}

// Redraw the badge, the modal list and the total
function updateCart() {
  const list = document.getElementById("cartList");
  let count = 0;
  let total = 0;
  list.textContent = "";

  // Show a message when the cart is empty
  if (cart.size === 0) {
    const empty = document.createElement("li");
    empty.className = "list-group-item";
    empty.textContent = "Your cart is empty.";
    list.appendChild(empty);
  }

  cart.forEach((item, name) => {
    count += item.quantity;
    total += item.price * item.quantity;
    const row = document.createElement("li");
    row.className = "list-group-item";
    row.textContent = `${name} x ${item.quantity}: RM ${(item.price * item.quantity).toFixed(2)}`;
    list.appendChild(row);
  });
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = total.toFixed(2);

  // Disable the Clear Cart buttons when there is nothing to clear
  clearButtons.forEach((button) => {
    button.disabled = count === 0;
  });
}

// Add to Cart buttons
document.querySelectorAll(".add-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const item = cart.get(name) || { price: Number(button.dataset.price), quantity: 0 };
    item.quantity += 1;
    cart.set(name, item);
    updateCart();
    showMessage(`${name} added to cart.`);
  });
});

// Clear Cart: empty the cart, reset the badge, list and total
function clearCart() {
  cart.clear();
  updateCart();
  showMessage("Cart cleared.");
}
clearButtons.forEach((button) => {
  button.addEventListener("click", clearCart);
});

// Contact form: confirm without reloading (which would empty the cart)
document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  event.target.reset();
  showMessage("Thank you, your message has been sent.");
});

// Highlight the link of the section on screen
const links = document.querySelectorAll(".nav-link");
function highlightLink() {
  let current = "home";
  ["products", "contact"].forEach((id) => {
    if (document.getElementById(id).getBoundingClientRect().top <= 150) {
      current = id;
    }
  });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
    current = "contact";
  }
  links.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}
window.addEventListener("scroll", highlightLink);
highlightLink();

// Close the mobile menu after a link is tapped
const menu = document.getElementById("menu");
links.forEach((link) => {
  link.addEventListener("click", () => {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Set the initial state (empty cart message, Clear Cart buttons disabled)
updateCart();