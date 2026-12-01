(() => {
  "use strict";

  const header = document.querySelector("[data-header]");
  const nav = document.querySelector("[data-nav]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  let frame = 0;

  const update = () => {
    frame = 0;

    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 6);
    }

    if (!sections.length) {
      return;
    }

    const marker = (header ? header.offsetHeight : 0) + 40;
    let current = null;

    for (const section of sections) {
      if (section.getBoundingClientRect().top <= marker) {
        current = section;
      }
    }

    for (const link of navLinks) {
      const isCurrent = current !== null && link.getAttribute("href") === `#${current.id}`;

      if (isCurrent) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  };

  const requestUpdate = () => {
    if (frame) {
      return;
    }

    frame = window.requestAnimationFrame(update);
  };

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  update();

  if (toggle && nav) {
    const label = toggle.querySelector(".nav-toggle__label");

    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);

      if (label) {
        label.textContent = open ? "Fermer" : "Menu";
      }
    };

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    const desktop = window.matchMedia("(min-width: 921px)");
    const closeOnDesktop = (event) => {
      if (event.matches) {
        setOpen(false);
      }
    };

    if (typeof desktop.addEventListener === "function") {
      desktop.addEventListener("change", closeOnDesktop);
    } else {
      desktop.addListener(closeOnDesktop);
    }
  }

  for (const year of document.querySelectorAll("[data-year]")) {
    year.textContent = String(new Date().getFullYear());
  }
})();
