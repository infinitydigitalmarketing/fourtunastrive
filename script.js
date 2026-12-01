
/* FOURTUNA STRIVE — WEBSITE INTERACTIONS */

// LOADER

window.addEventListener("load", function () {
  const loader = document.getElementById("loader");

  setTimeout(function () {
    loader.classList.add("hidden");
  }, 900);
});


// NAVBAR SCROLL

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", function () {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});


// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {
  menuToggle.classList.toggle("active");
  navMenu.classList.toggle("open");
  document.body.classList.toggle("menu-active");
});

document.querySelectorAll(".nav-menu a").forEach(function (link) {
  link.addEventListener("click", function () {
    menuToggle.classList.remove("active");
    navMenu.classList.remove("open");
    document.body.classList.remove("menu-active");
  });
});


// SCROLL REVEAL

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: "0px 0px -30px 0px"
});

revealElements.forEach(function (element) {
  revealObserver.observe(element);
});


// COUNTERS

const counters = document.querySelectorAll(".counter");
let counterStarted = false;

function animateCounter(element) {
  const target = Number(element.dataset.target);
  const duration = 1800;
  const startTime = performance.now();

  function update(currentTime) {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);

    element.textContent = Math.floor(target * eased).toLocaleString("en-US");

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting && !counterStarted) {
      counterStarted = true;

      counters.forEach(animateCounter);

      counterObserver.disconnect();
    }
  });
}, {
  threshold: 0.3
});

const dashboard = document.querySelector(".dashboard");

if (dashboard) {
  counterObserver.observe(dashboard);
}


// CURSOR GLOW

const cursorGlow = document.getElementById("cursorGlow");

if (window.matchMedia("(hover: hover)").matches) {
  document.addEventListener("mousemove", function (event) {
    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";
  });
}


// HERO PARALLAX

const hero = document.querySelector(".hero");
const heroRight = document.querySelector(".hero-right");

if (window.matchMedia("(hover: hover)").matches && hero && heroRight) {
  hero.addEventListener("mousemove", function (event) {
    const rect = hero.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    heroRight.style.transform =
      "translate(" + x * 10 + "px," + y * 10 + "px)";
  });

  hero.addEventListener("mouseleave", function () {
    heroRight.style.transform = "translate(0,0)";
  });
}


// SMOOTH SCROLL

document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function (event) {
    const targetId = link.getAttribute("href");

    if (targetId === "#") {
      event.preventDefault();
      return;
    }

    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});


// CARD TILT

const serviceCards = document.querySelectorAll(".service-card");

if (window.matchMedia("(hover: hover)").matches) {
  serviceCards.forEach(function (card) {
    card.addEventListener("mousemove", function (event) {
      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (centerY - y) / 30;
      const rotateY = (x - centerX) / 30;

      card.style.transform =
        "perspective(800px) rotateX(" +
        rotateX +
        "deg) rotateY(" +
        rotateY +
        "deg) translateY(-4px)";
    });

    card.addEventListener("mouseleave", function () {
      card.style.transform = "";
    });
  });
}


// AUTOMATIC COPYRIGHT YEAR

const footerBottom = document.querySelector(".footer-bottom");

if (footerBottom) {
  footerBottom.innerHTML = footerBottom.innerHTML.replace(
    "2026",
    new Date().getFullYear()
  );
}


// BRAND CONSOLE

console.log(
  "%c FOURTUNA STRIVE ",
  "background:#a8c99d;color:#080908;padding:12px;font-size:16px;font-weight:bold;"
);

console.log("Growth systems. Built with intention.");
