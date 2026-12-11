// Change this to your own email address
const MY_EMAIL = "you@example.com";

// Mobile menu
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// Highlight the link for the current page
const page = window.location.pathname.split("/").pop() || "index.html";
nav.querySelectorAll("a").forEach(link => {
  if (link.getAttribute("href") === page) link.classList.add("active");
});

// Greeting (Home page only)
const greetingText = document.getElementById("greeting");
if (greetingText) {
  const hour = new Date().getHours();
  let greeting = "Good evening";
  if (hour < 12) greeting = "Good morning";
  else if (hour < 17) greeting = "Good afternoon";
  greetingText.textContent = greeting;
}

// Contact form (Contact page only)
const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const status = document.getElementById("form-status");

    if (!name || !email || !message) {
      status.textContent = "Please fill in all fields.";
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      status.textContent = "Please enter a valid email address.";
      return;
    }

    const subject = encodeURIComponent("Message from " + name);
    const body = encodeURIComponent(message + "\n\nReply to: " + email);
    window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
    status.textContent = "Opening your email app. Press send there to finish.";
  });
}

// Current year in every footer
document.querySelectorAll(".year").forEach(item => {
  item.textContent = new Date().getFullYear();
});
