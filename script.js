
/* ===================================
   FORTUNA STRIVE — INTERACTIONS
=================================== */

document.body.classList.add("loading");

// PRELOADER
window.addEventListener("load", () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    loader.classList.add("hide");
    document.body.classList.remove("loading");

    setTimeout(() => {
      document.querySelectorAll(".hero .reveal").forEach(el => {
        el.classList.add("visible");
      });
    }, 250);
  }, 1300);
});

// NAVBAR SCROLL EFFECT
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navMenu.classList.toggle("active");
});

navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// SCROLL REVEAL
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: "0px 0px -40px 0px"
});

revealElements.forEach(element => {
  revealObserver.observe(element);
});

// COUNTERS
const counters = document.querySelectorAll(".counter");
let counterStarted = false;

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !counterStarted) {
      counterStarted = true;

      counters.forEach(counter => {
        const target = Number(counter.dataset.target);
        const duration = 1800;
        const startTime = performance.now();

        function animateCount(currentTime) {
          const progress = Math.min((currentTime - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          counter.textContent = Math.floor(target * eased);

          if (progress < 1) {
            requestAnimationFrame(animateCount);
          } else {
            counter.textContent = target;
          }
        }

        requestAnimationFrame(animateCount);
      });

      counterObserver.disconnect();
    }
  });
}, { threshold: .3 });

const stats = document.querySelector(".stats-section");
if (stats) counterObserver.observe(stats);

// CURSOR GLOW
const cursorGlow = document.getElementById("cursorGlow");

if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", e => {
    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";
  });
} else {
  cursorGlow.style.display = "none";
}

// CARD SPOTLIGHT
document.querySelectorAll(".service-card").forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--mx", x + "px");
    card.style.setProperty("--my", y + "px");

    const rotateY = ((x / rect.width) - .5) * 5;
    const rotateX = ((y / rect.height) - .5) * -5;

    card.style.transform =
      `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg)";
  });
});

// HERO MOUSE PARALLAX
const hero = document.querySelector(".hero");
const heroVisual = document.querySelector(".hero-visual");

if (window.matchMedia("(pointer: fine)").matches) {
  hero.addEventListener("mousemove", e => {
    const rect = hero.getBoundingClientRect();

    const x = (e.clientX - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.height / 2) / rect.height;

    if (heroVisual) {
      heroVisual.style.transform =
        `translateY(-48%) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    }
  });

  hero.addEventListener("mouseleave", () => {
    heroVisual.style.transform = "translateY(-48%)";
  });
}

// PARTICLES
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];
let canvasWidth = 0;
let canvasHeight = 0;

function resizeCanvas() {
  canvasWidth = canvas.width = canvas.offsetWidth;
  canvasHeight = canvas.height = canvas.offsetHeight;

  const amount = Math.min(90, Math.floor(canvasWidth / 15));

  particles = [];

  for (let i = 0; i < amount; i++) {
    particles.push({
      x: Math.random() * canvasWidth,
      y: Math.random() * canvasHeight,
      size: Math.random() * 1.5 + .4,
      speedX: (Math.random() - .5) * .25,
      speedY: (Math.random() - .5) * .25,
      opacity: Math.random() * .5 + .1
    });
  }
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function drawParticles() {
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  particles.forEach(p => {
    p.x += p.speedX;
    p.y += p.speedY;

    if (p.x < 0) p.x = canvasWidth;
    if (p.x > canvasWidth) p.x = 0;
    if (p.y < 0) p.y = canvasHeight;
    if (p.y > canvasHeight) p.y = 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(185,165,255,${p.opacity})`;
    ctx.fill();
  });

  // Connect nearby particles
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 110) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);

        ctx.strokeStyle =
          `rgba(150,130,255,${.07 * (1 - distance / 110)})`;

        ctx.lineWidth = .5;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(drawParticles);
}

drawParticles();

// SECTION PARALLAX
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  document.querySelectorAll(".hero-orb").forEach((orb, index) => {
    orb.style.transform =
      `translateY(${scrollY * (index ? .04 : -.03)}px)`;
  });

  const aboutArt = document.querySelector(".about-art");
  if (aboutArt) {
    const rect = aboutArt.getBoundingClientRect();

    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const movement = (window.innerHeight - rect.top) * .04;
      aboutArt.style.backgroundPosition = `center ${movement}px`;
    }
  }
}, { passive: true });

// PROCESS HOVER
document.querySelectorAll(".process-row").forEach(row => {
  row.addEventListener("mouseenter", () => {
    row.style.borderBottomColor = "rgba(167,139,250,.35)";
  });

  row.addEventListener("mouseleave", () => {
    row.style.borderBottomColor = "";
  });
});

// BUTTON MAGNETIC FEEL
document.querySelectorAll(".primary-button, .cta-button").forEach(button => {
  if (!window.matchMedia("(pointer: fine)").matches) return;

  button.addEventListener("mousemove", e => {
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    button.style.transform =
      `translate(${x * .08}px,${y * .08}px)`;
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "";
  });
});

// SMOOTH ANCHOR SCROLL
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", e => {
    const target = document.querySelector(anchor.getAttribute("href"));

    if (target) {
      e.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

console.log("FORTUNA STRIVE — EXPERIENCE LOADED ✦");
