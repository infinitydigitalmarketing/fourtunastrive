
/* =========================================================
   FOURTUNA STRIVE — INTERACTIVE MOTION ENGINE
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  // -------------------------------------------------------
  // LOADING SCREEN
  // -------------------------------------------------------

  const loader = document.getElementById("loader");

  window.addEventListener("load", function () {
    setTimeout(function () {
      if (loader) {
        loader.classList.add("hidden");
      }

      document.body.classList.add("site-loaded");
    }, 1000);
  });

  // Safety: loader will not stay forever
  setTimeout(function () {
    if (loader) {
      loader.classList.add("hidden");
    }
  }, 4000);


  // -------------------------------------------------------
  // NAVBAR
  // -------------------------------------------------------

  const navbar = document.getElementById("navbar");

  function updateNavbar() {
    if (!navbar) return;

    navbar.classList.toggle(
      "scrolled",
      window.scrollY > 40
    );
  }

  window.addEventListener("scroll", updateNavbar, {
    passive: true
  });

  updateNavbar();


  // -------------------------------------------------------
  // MOBILE NAVIGATION
  // -------------------------------------------------------

  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  function closeMenu() {
    if (menuToggle) {
      menuToggle.classList.remove("active");
    }

    if (navMenu) {
      navMenu.classList.remove("open");
    }

    document.body.classList.remove("menu-active");
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.contains("open");

      if (isOpen) {
        closeMenu();
      } else {
        menuToggle.classList.add("active");
        navMenu.classList.add("open");
        document.body.classList.add("menu-active");
      }
    });
  }

  document.querySelectorAll(".nav-menu a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu();
    }
  });


  // -------------------------------------------------------
  // SMOOTH SCROLL
  // -------------------------------------------------------

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

      const targetID = link.getAttribute("href");

      if (!targetID || targetID === "#") {
        event.preventDefault();
        return;
      }

      const target = document.querySelector(targetID);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    });

  });


  // -------------------------------------------------------
  // SCROLL REVEAL + STAGGER
  // -------------------------------------------------------

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      function (entries) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(function (element, index) {

      if (
        element.closest(".services-grid") ||
        element.closest(".problem-grid")
      ) {
        element.style.transitionDelay =
          Math.min((index % 3) * 100, 250) + "ms";
      }

      revealObserver.observe(element);

    });

  } else {

    revealElements.forEach(function (element) {
      element.classList.add("visible");
    });

  }


  // -------------------------------------------------------
  // ANIMATED COUNTERS
  // -------------------------------------------------------

  const counters = document.querySelectorAll(".counter");

  function animateCounter(element) {

    const target = parseInt(element.dataset.target, 10);

    if (!Number.isFinite(target)) return;

    const duration = 2000;
    const startTime = performance.now();

    function updateCounter(time) {

      const elapsed = time - startTime;

      const progress = Math.min(elapsed / duration, 1);

      const eased = 1 - Math.pow(1 - progress, 4);

      const value = Math.floor(target * eased);

      element.textContent = value.toLocaleString("en-US");

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target.toLocaleString("en-US");
      }

    }

    requestAnimationFrame(updateCounter);

  }

  const dashboard = document.querySelector(".dashboard");

  if (dashboard && "IntersectionObserver" in window) {

    const counterObserver = new IntersectionObserver(
      function (entries) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            counters.forEach(animateCounter);

            counterObserver.disconnect();

          }

        });

      },
      {
        threshold: 0.3
      }
    );

    counterObserver.observe(dashboard);

  }


  // -------------------------------------------------------
  // CURSOR LIGHT
  // -------------------------------------------------------

  const cursorGlow = document.getElementById("cursorGlow");

  const desktopPointer = window.matchMedia("(hover:hover)");

  if (cursorGlow && desktopPointer.matches) {

    let mouseX = 0;
    let mouseY = 0;

    let glowX = 0;
    let glowY = 0;

    document.addEventListener("mousemove", function (event) {

      mouseX = event.clientX;
      mouseY = event.clientY;

    });

    function animateGlow() {

      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;

      cursorGlow.style.left = glowX + "px";
      cursorGlow.style.top = glowY + "px";

      requestAnimationFrame(animateGlow);

    }

    animateGlow();

  }


  // -------------------------------------------------------
  // HERO PARALLAX
  // -------------------------------------------------------

  const hero = document.querySelector(".hero");
  const heroRight = document.querySelector(".hero-right");

  if (hero && heroRight && desktopPointer.matches) {

    hero.addEventListener("mousemove", function (event) {

      const rect = hero.getBoundingClientRect();

      const x =
        (event.clientX - rect.left) / rect.width - 0.5;

      const y =
        (event.clientY - rect.top) / rect.height - 0.5;

      heroRight.style.transform =
        "translate3d(" +
        x * 15 +
        "px," +
        y * 15 +
        "px,0)";

    });

    hero.addEventListener("mouseleave", function () {

      heroRight.style.transform = "translate3d(0,0,0)";

    });

  }


  // -------------------------------------------------------
  // 3D SERVICE CARD TILT
  // -------------------------------------------------------

  const serviceCards = document.querySelectorAll(".service-card");

  if (desktopPointer.matches) {

    serviceCards.forEach(function (card) {

      card.addEventListener("mousemove", function (event) {

        const rect = card.getBoundingClientRect();

        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - mouseY) / 20;
        const rotateY = (mouseX - centerX) / 20;

        card.style.transform =
          "perspective(900px) rotateX(" +
          rotateX +
          "deg) rotateY(" +
          rotateY +
          "deg) translateY(-5px)";

      });

      card.addEventListener("mouseleave", function () {

        card.style.transform = "";

      });

    });

  }


  // -------------------------------------------------------
  // MAGNETIC BUTTONS
  // -------------------------------------------------------

  const magneticButtons = document.querySelectorAll(
    ".primary-button, .nav-button"
  );

  if (desktopPointer.matches) {

    magneticButtons.forEach(function (button) {

      button.addEventListener("mousemove", function (event) {

        const rect = button.getBoundingClientRect();

        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;

        button.style.transform =
          "translate(" + x * 0.08 + "px," + y * 0.08 + "px)";

      });

      button.addEventListener("mouseleave", function () {

        button.style.transform = "";

      });

    });

  }


  // -------------------------------------------------------
  // SECTION PARALLAX
  // -------------------------------------------------------

  const parallaxElements = document.querySelectorAll(
    ".about-art, .cta-glow, .hero-light"
  );

  if (desktopPointer.matches) {

    window.addEventListener("scroll", function () {

      const scrollPosition = window.scrollY;

      parallaxElements.forEach(function (element, index) {

        const speed = (index + 1) * 0.025;

        element.style.transform =
          "translateY(" +
          scrollPosition * speed +
          "px)";

      });

    }, {
      passive: true
    });

  }


  // -------------------------------------------------------
  // TEXT SCRAMBLE — HERO EYEBROW
  // -------------------------------------------------------

  const eyebrow = document.querySelector(".eyebrow");

  if (eyebrow) {

    const originalText = eyebrow.innerText;

    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    let interval = null;

    eyebrow.addEventListener("mouseenter", function () {

      let iteration = 0;

      clearInterval(interval);

      interval = setInterval(function () {

        eyebrow.innerText = originalText
          .split("")
          .map(function (character, index) {

            if (index < iteration) {
              return originalText[index];
            }

            if (character === " ") {
              return " ";
            }

            return characters[
              Math.floor(Math.random() * characters.length)
            ];

          })
          .join("");

        iteration += 1 / 2;

        if (iteration >= originalText.length) {

          clearInterval(interval);

          eyebrow.innerText = originalText;

        }

      }, 25);

    });

  }


  // -------------------------------------------------------
  // DASHBOARD CHART REPLAY
  // -------------------------------------------------------

  const chartPath = document.querySelector(
    ".chart svg path:last-child"
  );

  if (chartPath && "IntersectionObserver" in window) {

    const chartObserver = new IntersectionObserver(
      function (entries) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            chartPath.style.animation = "none";

            void chartPath.offsetWidth;

            chartPath.style.animation =
              "chartDraw 2.5s ease forwards";

            chartObserver.disconnect();

          }

        });

      },
      {
        threshold: 0.4
      }
    );

    chartObserver.observe(chartPath);

  }


  // -------------------------------------------------------
  // FOOTER YEAR
  // -------------------------------------------------------

  const footer = document.querySelector(".footer-bottom");

  if (footer) {

    footer.innerHTML = footer.innerHTML.replace(
      /20\d{2}/,
      new Date().getFullYear()
    );

  }


  // -------------------------------------------------------
  // CONSOLE BRANDING
  // -------------------------------------------------------

  console.log(
    "%c FOURTUNA STRIVE ",
    "background:#b6f09c;color:#080b09;padding:12px;font-size:16px;font-weight:bold;"
  );

  console.log(
    "Digital growth systems. Built with intention."
  );

});
