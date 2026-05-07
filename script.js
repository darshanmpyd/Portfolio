/* ─────────────────────────────────────
   script.js – Portfolio interactivity
───────────────────────────────────── */

const navbar = document.getElementById("navbar");
const scrollTopBtn = document.getElementById("scrollTopBtn");

/* ── NAVBAR + SCROLL TOP ── */

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
  scrollTopBtn.classList.toggle("show", window.scrollY > 400);

  highlightNav();
});

/* ── TYPED TEXT ANIMATION ── */

const phrases = [
  "AI Full Stack Developer",
  "Backend Engineer",
  "FastAPI & Node.js Engineer",
  "React & Next.js Builder",
  "Cloud-Native on AWS",
  "ML Integration Specialist",
];

const typedEl = document.getElementById("typed");

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentPhrase = phrases[phraseIndex];

  // Typing
  if (!isDeleting) {
    typedEl.textContent = currentPhrase.substring(0, charIndex + 1);

    charIndex++;

    // Pause before deleting
    if (charIndex === currentPhrase.length) {
      isDeleting = true;

      setTimeout(typeEffect, 1800);
      return;
    }
  }

  // Deleting
  else {
    typedEl.textContent = currentPhrase.substring(0, charIndex - 1);

    charIndex--;

    // Move to next phrase
    if (charIndex === 0) {
      isDeleting = false;

      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 45 : 90);
}

// Start typing effect
typeEffect();

/* ── SCROLL REVEAL ── */

const revealEls = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: "0px 0px -40px 0px",
  },
);

revealEls.forEach((el) => revealObserver.observe(el));

/* ── ACTIVE NAV LINK ── */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function highlightNav() {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;

    if (window.scrollY >= sectionTop - 160) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`,
    );
  });
}

/* ── SCROLL TO TOP ── */

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

/* ── SMOOTH SCROLL ── */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));

    if (target) {
      e.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});
