const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.classList.toggle("open");
  mainNav.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("open");
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const dropdowns = Array.from(document.querySelectorAll(".nav-dropdown"));

dropdowns.forEach((dropdown) => {
  const toggle = dropdown.querySelector(".dropdown-toggle");

  toggle.addEventListener("click", () => {
    const isOpen = dropdown.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  dropdown.querySelectorAll(".dropdown-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      dropdown.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
});

document.addEventListener("click", (event) => {
  dropdowns.forEach((dropdown) => {
    if (!dropdown.contains(event.target)) {
      dropdown.classList.remove("open");
      dropdown.querySelector(".dropdown-toggle").setAttribute("aria-expanded", "false");
    }
  });
});

const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
const heroDots = Array.from(document.querySelectorAll(".hero-dots button"));
const heroPrev = document.querySelector(".hero-prev");
const heroNext = document.querySelector(".hero-next");
const heroMedia = document.querySelector(".hero-media");
let heroIndex = 0;
let heroTimer;

function showHeroSlide(index) {
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide, slideIndex) => slide.classList.toggle("active", slideIndex === heroIndex));
  heroDots.forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === heroIndex);
    dot.setAttribute("aria-selected", String(dotIndex === heroIndex));
  });
}

function startHeroSlide() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => showHeroSlide(heroIndex + 1), 3000);
}

if (heroSlides.length > 0) {
  heroPrev.addEventListener("click", () => {
    showHeroSlide(heroIndex - 1);
    startHeroSlide();
  });

  heroNext.addEventListener("click", () => {
    showHeroSlide(heroIndex + 1);
    startHeroSlide();
  });

  heroDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showHeroSlide(index);
      startHeroSlide();
    });
  });

  heroMedia.addEventListener("mouseenter", () => clearInterval(heroTimer));
  heroMedia.addEventListener("mouseleave", startHeroSlide);

  startHeroSlide();
}

const alumniGallery = document.querySelector(".alumni-gallery");
const alumniSlides = Array.from(document.querySelectorAll(".alumni-gallery .alumni-photo"));

if (alumniGallery && alumniSlides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let alumniIndex = alumniSlides.findIndex((slide) => slide.classList.contains("active"));
  let alumniTimer;

  function showNextAlumniSlide() {
    const previousSlide = alumniSlides[alumniIndex];
    alumniIndex = (alumniIndex + 1) % alumniSlides.length;
    const nextSlide = alumniSlides[alumniIndex];

    previousSlide.classList.remove("active");
    previousSlide.classList.add("previous");
    previousSlide.setAttribute("aria-hidden", "true");
    nextSlide.classList.remove("previous");
    nextSlide.classList.add("active");
    nextSlide.setAttribute("aria-hidden", "false");

    window.setTimeout(() => previousSlide.classList.remove("previous"), 750);
  }

  function startAlumniSlideshow() {
    window.clearInterval(alumniTimer);
    if (!document.hidden) alumniTimer = window.setInterval(showNextAlumniSlide, 4500);
  }

  alumniGallery.addEventListener("mouseenter", () => window.clearInterval(alumniTimer));
  alumniGallery.addEventListener("mouseleave", startAlumniSlideshow);
  document.addEventListener("visibilitychange", startAlumniSlideshow);
  startAlumniSlideshow();
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".main-nav a");

window.addEventListener("scroll", () => {
  let current = "beranda";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 160) current = section.id;
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}, { passive: true });
