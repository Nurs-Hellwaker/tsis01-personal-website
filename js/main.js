(() => {
  "use strict";

  const translations = window.portfolioTranslations;
  if (!translations) return;

  const root = document.documentElement;
  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".site-nav");
  const navLinks = [...nav.querySelectorAll("a")];
  const chapters = navLinks.map((link) => ({
    link,
    section: document.getElementById(link.hash.slice(1)),
  }));
  const menu = document.querySelector(".menu-toggle");
  const languageSwitch = document.querySelector(".language-switch");
  const languageButtons = [...languageSwitch.querySelectorAll("button")];
  const theme = document.querySelector(".theme-toggle");
  const description = document.querySelector('meta[name="description"]');
  const textNodes = document.querySelectorAll("[data-i18n]");
  const labelNodes = document.querySelectorAll("[data-i18n-label]");
  const imageNodes = document.querySelectorAll("[data-i18n-alt]");
  const readingBlocks = [...document.querySelectorAll("[data-reading-block]")].reverse();
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const compactHeader = window.matchMedia("(max-width: 62rem)");
  const languageKey = "portfolio-language";
  const themeKey = "portfolio-theme";
  let activeLink = null;
  let navFrame = 0;

  function readPreference(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function savePreference(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // The control still works for this visit when browser storage is unavailable.
    }
  }

  function translate(language, remember = false) {
    if (!Object.hasOwn(translations, language)) return;

    // Preserve the current section's offset beneath the sticky header on reflow.
    const headerBottom = header.getBoundingClientRect().bottom;
    const block = remember && window.scrollY > 0 && readingBlocks.find((item) => {
      const { top, bottom } = item.getBoundingClientRect();
      return top <= headerBottom && bottom > headerBottom;
    });
    const offset = block && block.getBoundingClientRect().top - headerBottom;
    const messages = translations[language];
    const message = (key) => key.split(".").reduce((value, part) => value[part], messages);

    root.lang = language;
    document.title = messages.title;
    description.content = messages.description;
    textNodes.forEach((node) => { node.textContent = message(node.dataset.i18n); });
    labelNodes.forEach((node) => { node.setAttribute("aria-label", message(node.dataset.i18nLabel)); });
    imageNodes.forEach((node) => { node.alt = message(node.dataset.i18nAlt); });
    languageButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });

    if (block) {
      const newOffset = block.getBoundingClientRect().top - header.getBoundingClientRect().bottom;
      window.scrollBy({ top: newOffset - offset, behavior: "instant" });
    }
    if (remember) {
      savePreference(languageKey, language);
      if (root.classList.contains("has-scenes")) window.ScrollTrigger.refresh();
      scheduleCurrentLink();
    }
  }

  function updateThemeControl() {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : systemTheme.matches;
    theme.setAttribute("aria-pressed", String(dark));
  }

  function setMenu(open) {
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  }

  function updateCurrentLink() {
    navFrame = 0;
    const readingLine = header.getBoundingClientRect().bottom + Math.min(110, window.innerHeight * 0.16);
    const atEnd = window.scrollY > 0
      && window.scrollY + window.innerHeight >= document.scrollingElement.scrollHeight - 2;
    const currentChapter = atEnd ? chapters.at(-1) : chapters.findLast(({ section }) => (
      section.getBoundingClientRect().top <= readingLine
    ));
    const nextLink = currentChapter?.link ?? null;
    if (nextLink === activeLink) return;

    activeLink?.removeAttribute("aria-current");
    nextLink?.setAttribute("aria-current", "location");
    activeLink = nextLink;
  }

  function scheduleCurrentLink() {
    if (!navFrame) navFrame = window.requestAnimationFrame(updateCurrentLink);
  }

  const savedLanguage = readPreference(languageKey);
  translate(Object.hasOwn(translations, savedLanguage) ? savedLanguage : "en");
  const savedTheme = readPreference(themeKey);
  if (savedTheme === "light" || savedTheme === "dark") root.dataset.theme = savedTheme;
  updateThemeControl();
  scheduleCurrentLink();

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => translate(button.dataset.language, true));
  });
  theme.addEventListener("click", () => {
    const next = theme.getAttribute("aria-pressed") === "true" ? "light" : "dark";
    root.dataset.theme = next;
    savePreference(themeKey, next);
    updateThemeControl();
  });
  systemTheme.addEventListener("change", updateThemeControl);

  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "false";
    setMenu(open);
    if (open) (activeLink || navLinks[0]).focus();
  });
  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || !compactHeader.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    setMenu(false);
    document.getElementById(link.hash.slice(1)).focus({ preventScroll: true });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!header.contains(event.target) && menu.getAttribute("aria-expanded") === "true") {
      if (nav.contains(document.activeElement)) menu.focus({ preventScroll: true });
      setMenu(false);
    }
  });
  compactHeader.addEventListener("change", (event) => {
    if (event.matches && nav.contains(document.activeElement)) menu.focus();
    if (!event.matches && document.activeElement === menu) navLinks[0].focus();
    setMenu(false);
  });
  window.addEventListener("hashchange", scheduleCurrentLink);
  window.addEventListener("scroll", scheduleCurrentLink, { passive: true });
  window.addEventListener("resize", scheduleCurrentLink);
  window.addEventListener("pageshow", scheduleCurrentLink);

  new ResizeObserver(() => {
    root.style.setProperty("--header-height", `${header.offsetHeight}px`);
    scheduleCurrentLink();
  }).observe(header);
  languageSwitch.hidden = false;
  theme.hidden = false;
  menu.hidden = false;
  root.classList.add("is-enhanced");

  document.querySelectorAll("main img").forEach((image) => {
    const showFallback = () => image.classList.add("image-unavailable");
    image.addEventListener("error", showFallback, { once: true });
    if (image.complete && image.naturalWidth === 0) showFallback();
  });

  function initScenes() {
    const { gsap, ScrollTrigger } = window;
    if (!gsap || !ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);
    gsap.matchMedia().add({
      motion: "(prefers-reduced-motion: no-preference)",
      wide: "(min-width: 42.01rem)",
    }, ({ conditions }) => {
      if (!conditions.motion) return;

      const { wide } = conditions;
      const scenes = {
        hero(timeline, select) {
          timeline
            .to(select(".hero-accent"), { yPercent: wide ? -19 : -9, rotation: 9 }, 0)
            .to(select(".hero-orbit"), { yPercent: wide ? -54 : -27 }, 0)
            .to(select(".hero-photo"), { rotationY: wide ? -8 : -3, rotationZ: 1, yPercent: wide ? -9 : -4 }, 0)
            .to(select(".hero-photo img"), { scale: 1.06, yPercent: 2 }, 0);
        },
        education(timeline, select) {
          timeline
            .fromTo(select(".photo-motion"), {
              rotationY: wide ? 16 : 7, rotationZ: -2.5, yPercent: wide ? 5 : 2,
            }, { rotationY: 0, rotationZ: 0, yPercent: 0 }, 0)
            .fromTo(select(".photo-frame img"), { scale: 1.12, yPercent: -4 },
              { scale: 1.04, yPercent: 0 }, 0);
        },
        projects(timeline, select) {
          timeline
            .fromTo(select(".photo-frame img"), {
              clipPath: "inset(34% 5% 22% 5%)", scale: 1.02,
            }, { clipPath: "inset(0% 0% 0% 0%)", scale: 1.13 }, 0);
        },
        billiards(timeline, select) {
          timeline
            .fromTo(select(".photo-motion"), { xPercent: wide ? -8 : -4, rotationZ: -2 },
              { xPercent: 1.6, rotationZ: 0, duration: 0.72, ease: "power2.out" }, 0)
            .to(select(".photo-motion"), { xPercent: 0, duration: 0.28, ease: "power2.out" }, 0.72);
        },
        volleyball(timeline, select) {
          timeline
            .fromTo(select(".photo-motion"), { yPercent: wide ? 11 : 7, rotationZ: 3 },
              { yPercent: -2, rotationZ: -1, duration: 0.74, ease: "power2.out" }, 0)
            .to(select(".photo-motion"), { yPercent: 0, rotationZ: 0, duration: 0.26 }, 0.74);
        },
        drawing(timeline, select) {
          timeline.fromTo(select(".photo-frame img"), { clipPath: "inset(0 86% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", ease: "power2.inOut" }, 0);
        },
        gaming(timeline, select) {
          timeline
            .fromTo(select(".photo-frame img"), { scale: 1 }, { scale: 1.13 }, 0)
            .fromTo(select(".game-reticle"), { xPercent: -36, yPercent: 22, scale: 1.25, opacity: 0.27 },
              { xPercent: 0, yPercent: 0, scale: 1, opacity: 0.95, ease: "power2.out" }, 0);
        },
        plans(timeline, select) {
          timeline
            .fromTo(select(".photo-motion"), { rotationX: wide ? -42 : -24, scale: 0.88 },
              { rotationX: 0, scale: 1, duration: 0.72, ease: "power2.out" }, 0)
            .fromTo(select(".goal-list li"), { opacity: 0.25, y: 12 },
              { opacity: 1, y: 0, stagger: 0.16, duration: 0.34 }, 0.34);
        },
      };

      root.classList.add("has-scenes");
      document.querySelectorAll("[data-scene]").forEach((row) => {
        const select = gsap.utils.selector(row);
        const figure = row.querySelector(".photo-perspective");
        const timeline = gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: figure || row,
            start: row.dataset.scene === "hero" ? "clamp(top top)" : "clamp(top 91%)",
            end: wide ? "clamp(bottom 39%)" : "clamp(bottom 52%)",
            scrub: wide ? 0.42 : 0.21,
          },
        });
        scenes[row.dataset.scene](timeline, select);
      });

      document.querySelectorAll("[data-reveal]").forEach((block) => {
        gsap.from(block, {
          opacity: 0.8,
          y: wide ? 12 : 8,
          duration: 0.55,
          ease: "power2.out",
          scrollTrigger: { trigger: block, start: "top 90%", once: true },
        });
      });

      return () => { root.classList.remove("has-scenes"); };
    });
  }

  document.getElementById("scroll-trigger").addEventListener("load", initScenes, { once: true });
})();

