const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("contactForm");
const fields = {
  name: document.getElementById("name"),
  email: document.getElementById("email"),
  message: document.getElementById("message")
};
const errors = {
  name: document.getElementById("nameError"),
  email: document.getElementById("emailError"),
  message: document.getElementById("messageError")
};
const status = document.getElementById("formStatus");

function validateField(key) {
  const value = fields[key].value.trim();
  let message = "";

  if (key === "name" && value.length < 2) {
    message = "Please enter at least 2 characters for your name.";
  } else if (key === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
    message = "Please enter a valid email address.";
  } else if (key === "message" && value.length < 10) {
    message = "Please enter a message of at least 10 characters.";
  }

  errors[key].textContent = message;
  fields[key].classList.toggle("invalid", Boolean(message));
  fields[key].setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}

Object.keys(fields).forEach((key) => {
  fields[key].addEventListener("input", () => validateField(key));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "";

  const isValid = Object.keys(fields).map(validateField).every(Boolean);
  if (!isValid) {
    status.style.color = "#b33e4c";
    status.textContent = "Please correct the highlighted fields and try again.";
    return;
  }

  // Replace this address with your own email before publishing.
  const recipient = "samruddhijadhav587@gamil.com";
  if (recipient === "samruddhijadhav587@gamil.com") {
    status.style.color = "#9a6530";
    status.textContent = "Validation successful! Add your email in script.js to enable sending.";
    return;
  }

  const subject = encodeURIComponent(`Portfolio message from ${fields.name.value.trim()}`);
  const body = encodeURIComponent(
    `Name: ${fields.name.value.trim()}\nEmail: ${fields.email.value.trim()}\n\n${fields.message.value.trim()}`
  );
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  status.style.color = "#547c5b";
  status.textContent = "Your email app should open with the message ready to send.";
});
