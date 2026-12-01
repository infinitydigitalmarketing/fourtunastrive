
/* =========================================
   FORTUNA STRIVE - INTERACTIVE EXPERIENCE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const loader = document.getElementById("loader");
  const hero = document.querySelector(".hero");
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const cursorGlow = document.getElementById("cursorGlow");
  const heroVisual = document.getElementById("heroVisual");

  // INTRO LOADER
  document.body.classList.add("loading");

  setTimeout(() => {
    loader.classList.add("hide");

    setTimeout(() => {
      loader.style.display = "none";
      document.body.classList.remove("loading");
      hero.classList.add("loaded");

      document.querySelectorAll(".hero .reveal").forEach(el => {
        el.classList.add("visible");
      });

    }, 850);

  }, 1500);


  // NAVBAR SCROLL EFFECT
  function updateNavbar() {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  updateNavbar();
  window.addEventListener("scroll", updateNavbar);


  // MOBILE MENU
  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    navMenu.classList.toggle("open");
  });

  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("active");
      navMenu.classList.remove("open");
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
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(el => revealObserver.observe(el));


  // STAGGERED CARD ANIMATION
  const cardGroups = [
    ".problem-cards",
    ".services-list",
    ".audience-grid",
    ".result-cases"
  ];

  cardGroups.forEach(selector => {
    const group = document.querySelector(selector);
    if (!group) return;

    const cards = group.querySelectorAll(
      ".problem-card, .service-card, .audience-card, .result-case"
    );

    cards.forEach((card, index) => {
      card.style.transitionDelay = `${Math.min(index * 100, 500)}ms`;
    });
  });


  // CURSOR GLOW
  if (window.innerWidth > 768) {
    window.addEventListener("mousemove", (event) => {
      cursorGlow.style.left = event.clientX + "px";
      cursorGlow.style.top = event.clientY + "px";
    });
  }


  // HERO 3D MOUSE MOVEMENT
  if (window.innerWidth > 900 && heroVisual) {
    hero.addEventListener("mousemove", (event) => {
      const rect = hero.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      heroVisual.style.transform =
        `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });

    hero.addEventListener("mouseleave", () => {
      heroVisual.style.transform =
        "perspective(1000px) rotateY(0deg) rotateX(0deg)";
    });
  }


  // CARD TILT EFFECT
  if (window.innerWidth > 900) {
    document.querySelectorAll(".problem-card, .audience-card").forEach(card => {

      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 25;
        const rotateY = (x - centerX) / 25;

        card.style.transform =
          `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });

    });
  }


  // COUNTER ANIMATION
  const counters = document.querySelectorAll("[data-count]");

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;
      const target = Number(counter.dataset.count);
      const duration = 1800;
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Smooth ease out
        const ease = 1 - Math.pow(1 - progress, 4);

        counter.textContent = Math.floor(target * ease);

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target;
        }
      }

      requestAnimationFrame(updateCounter);
      counterObserver.unobserve(counter);
    });
  }, {
    threshold: 0.5
  });

  counters.forEach(counter => counterObserver.observe(counter));


  // SECTION PARALLAX
  const parallaxElements = document.querySelectorAll(
    ".hero-orb, .system-glow, .contact-glow"
  );

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    parallaxElements.forEach((element, index) => {
      const speed = (index + 1) * 0.035;
      element.style.transform = `translateY(${scrollY * speed}px)`;
    });
  }, { passive: true });


  // BUTTON MAGNETIC EFFECT
  if (window.innerWidth > 900) {
    document.querySelectorAll(".magnetic").forEach(button => {
      button.addEventListener("mousemove", (event) => {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;

        button.style.transform =
          `translate(${x * 0.08}px, ${y * 0.08}px)`;
      });

      button.addEventListener("mouseleave", () => {
        button.style.transform = "";
      });
    });
  }


  // ACTIVE NAV LINK
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-menu a[href^='#']");

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      navLinks.forEach(link => {
        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + entry.target.id) {
          link.classList.add("active-link");
        }
      });
    });
  }, {
    threshold: 0.25
  });

  sections.forEach(section => sectionObserver.observe(section));


  // SCROLL PROGRESS LINE
  const progressLine = document.createElement("div");

  progressLine.style.cssText = `
    position:fixed;
    top:0;
    left:0;
    height:2px;
    width:0%;
    background:linear-gradient(90deg,#3164e8,#82a6ff);
    z-index:10001;
    box-shadow:0 0 12px #5688ff;
    transition:width .08s linear;
  `;

  document.body.appendChild(progressLine);

  window.addEventListener("scroll", () => {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const percentage = scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

    progressLine.style.width = percentage + "%";
  }, { passive: true });


  // SMOOTH ANCHOR SCROLL
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(event) {
      const target = document.querySelector(this.getAttribute("href"));

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });


  // SERVICE ROW HOVER LIGHT
  document.querySelectorAll(".service-card").forEach(card => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();

      card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    });
  });


  // FOOTER BACK TO TOP
  const backToTop = document.querySelector(".footer-bottom a");

  if (backToTop) {
    backToTop.addEventListener("click", (event) => {
      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }


  // YEAR AUTOMATICALLY
  const copyright = document.querySelector(".footer-bottom span");

  if (copyright) {
    copyright.textContent = `© ${new Date().getFullYear()} FORTUNA STRIVE`;
  }


  console.log("Fortuna Strive website loaded successfully ✦");

});
