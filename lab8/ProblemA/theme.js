

// 1. Show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Close the mobile menu after a link or button is tapped
const menu = document.getElementById("menu");
menu.querySelectorAll(".nav-link, .btn").forEach((item) => {
  item.addEventListener("click", () => {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// 3. Highlight the nav link of the section on screen
const links = document.querySelectorAll(".navbar-nav .nav-link");
function highlightLink() {
  let current = "home";
  ["about", "rooms", "contact"].forEach((id) => {
    if (document.getElementById(id).getBoundingClientRect().top <= 150) {
      current = id;
    }
  });
  // The last section may be too short to reach the top
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
    current = "contact";
  }
  links.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}
window.addEventListener("scroll", highlightLink);
highlightLink();

// 4. A "Book" button pre-selects that room in the form
document.querySelectorAll(".book-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById("room").value = button.dataset.room;
  });
});

// 5. Check-in date cannot be in the past (local date, not UTC)
const now = new Date();
now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
document.getElementById("checkin").min = now.toISOString().slice(0, 10);

// 6. Form validation and success message
const form = document.getElementById("booking");
const success = document.getElementById("success");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  success.classList.add("d-none");
  if (!form.checkValidity()) {
    form.classList.add("was-validated");
    return;
  }
  form.reset();
  form.classList.remove("was-validated");
  success.classList.remove("d-none");
  success.scrollIntoView({ block: "center" });
});