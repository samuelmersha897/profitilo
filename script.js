// 1. Mobile menu: show/hide links when the ☰ button is clicked
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close the menu after clicking a link
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// 2. Typing effect for the title (change the words to anything you like)
const words = ["Developer", "Designer", "Student"];
const typing = document.getElementById("typing");
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  const word = words[wordIndex];

  if (!deleting) {
    charIndex++;
    typing.textContent = word.slice(0, charIndex);
    if (charIndex === word.length) {
      deleting = true;
      setTimeout(type, 1200); // wait before deleting
      return;
    }
  } else {
    charIndex--;
    typing.textContent = word.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }
  setTimeout(type, deleting ? 60 : 110);
}
type();

// 3. Counting numbers (3+, 5+, 10+)
document.querySelectorAll(".count").forEach((counter) => {
  const target = Number(counter.dataset.target);
  let current = 0;

  const timer = setInterval(() => {
    current++;
    counter.textContent = current + "+";
    if (current >= target) clearInterval(timer);
  }, 150);
});

// 4. Highlight the nav link of the section you are viewing
const sections = document.querySelectorAll("section[id]");
const links = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });
  links.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
});

// 5. Contact form (shows a message; it does not send email yet)
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading
  const name = document.getElementById("cname").value;
  formMsg.textContent = "Thank you, " + name + "! Your message was received.";
  form.reset();
});