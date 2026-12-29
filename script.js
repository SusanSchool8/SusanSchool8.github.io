/* =========================================================
   Susan School — interactions
   1 Magnetic buttons   2 Spotlight cards   3 Tilt cards
   4 Scroll reveal      5 Sticky header     6 Hover feedback (CSS)
   7 Dropdown menu      8 Custom cursor     9 Smooth scrolling
   10 Back to top
   ========================================================= */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");
  // Mouse-driven effects run for mouse/pen input unless the user prefers reduced motion.
  // Touch input is ignored per event, so hybrid devices still work with a mouse.
  const canHover = (e) => !reduceMotion.matches && !(e && e.pointerType === "touch");

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- 5. Sticky header ---------- */
  const header = $("#siteHeader");
  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }

  /* ---------- 10. Back to top ---------- */
  const backToTop = $("#backToTop");
  function updateBackToTop() {
    if (!backToTop) return;
    backToTop.classList.toggle("is-visible", window.scrollY > 420);
  }
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
    });
  }

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateHeader();
      updateBackToTop();
      updateActiveNav();
      ticking = false;
    });
  }, { passive: true });
  updateHeader();
  updateBackToTop();

  /* ---------- 9. Smooth scrolling with sticky-header offset ---------- */
  const nav = $("#primaryNav");
  const hamburger = $("#hamburger");

  function headerOffset() {
    const pill = $(".nav-pill");
    return (pill ? pill.getBoundingClientRect().height : 72) + 28;
  }

  function scrollToId(id, push) {
    const target = id === "beranda" || id === "top" ? null : document.getElementById(id);
    const top = target ? target.getBoundingClientRect().top + window.scrollY - headerOffset() : 0;
    window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion.matches ? "auto" : "smooth" });
    if (push && history.pushState) history.pushState(null, "", "#" + id);
  }

  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;
    const id = decodeURIComponent(hash.slice(1));
    if (id !== "beranda" && id !== "top" && !document.getElementById(id)) return;
    e.preventDefault();
    closeMobileNav();
    closeDropdown();
    scrollToId(id, true);
    const dest = document.getElementById(id);
    if (dest) {
      dest.setAttribute("tabindex", "-1");
      dest.focus({ preventScroll: true });
    }
  });

  /* Active nav link highlight */
  const sections = ["beranda", "tentang", "koleksi", "keunggulan", "cara-dapat", "kontak"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = $$(".nav-link[href^='#']");
  function updateActiveNav() {
    const y = window.scrollY + headerOffset() + 40;
    let current = sections[0];
    for (const s of sections) {
      if (s.offsetTop <= y) current = s;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1];
    }
    navLinks.forEach((a) => {
      a.classList.toggle("is-active", current && a.getAttribute("href") === "#" + current.id);
    });
  }
  updateActiveNav();

  /* ---------- Mobile menu ---------- */
  function closeMobileNav() {
    if (!nav || !hamburger) return;
    nav.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Buka menu");
  }
  if (hamburger && nav) {
    hamburger.addEventListener("click", () => {
      const open = hamburger.getAttribute("aria-expanded") === "true";
      if (open) {
        closeMobileNav();
      } else {
        nav.classList.add("is-open");
        hamburger.setAttribute("aria-expanded", "true");
        hamburger.setAttribute("aria-label", "Tutup menu");
      }
    });
  }

  /* ---------- 7. Dropdown menu ---------- */
  const ddToggle = $("#koleksiToggle");
  const ddMenu = $("#koleksiMenu");
  const ddWrap = ddToggle ? ddToggle.closest(".has-dropdown") : null;
  let hoverTimer = null;
  let openedByHover = false;

  function openDropdown(byHover) {
    if (!ddToggle || !ddMenu) return;
    ddMenu.classList.add("is-open");
    ddToggle.setAttribute("aria-expanded", "true");
    openedByHover = !!byHover;
  }
  function closeDropdown() {
    if (!ddToggle || !ddMenu) return;
    ddMenu.classList.remove("is-open");
    ddToggle.setAttribute("aria-expanded", "false");
    openedByHover = false;
  }
  function isDropdownOpen() {
    return ddToggle && ddToggle.getAttribute("aria-expanded") === "true";
  }

  if (ddToggle && ddMenu && ddWrap) {
    ddToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      if (isDropdownOpen() && !openedByHover) closeDropdown();
      else openDropdown(false);
    });

    // Hover support on devices with a mouse
    ddWrap.addEventListener("mouseenter", () => {
      if (window.matchMedia("(hover: none)").matches || window.innerWidth <= 900) return;
      clearTimeout(hoverTimer);
      if (!isDropdownOpen()) openDropdown(true);
    });
    ddWrap.addEventListener("mouseleave", () => {
      if (window.matchMedia("(hover: none)").matches || window.innerWidth <= 900) return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => {
        if (openedByHover) closeDropdown();
      }, 180);
    });

    // Keyboard: Escape closes and returns focus; ArrowDown opens
    ddToggle.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        openDropdown(false);
        const first = $("[role='menuitem']", ddMenu);
        if (first) first.focus();
      }
    });
    ddMenu.addEventListener("keydown", (e) => {
      const items = $$("[role='menuitem']", ddMenu);
      const i = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (isDropdownOpen()) {
        closeDropdown();
        ddToggle.focus();
      }
      if (hamburger && hamburger.getAttribute("aria-expanded") === "true") {
        closeMobileNav();
        hamburger.focus();
      }
    });

    document.addEventListener("click", (e) => {
      if (isDropdownOpen() && !ddWrap.contains(e.target)) closeDropdown();
      if (nav && hamburger && nav.classList.contains("is-open") &&
          !nav.contains(e.target) && !hamburger.contains(e.target)) {
        closeMobileNav();
      }
    });

    ddMenu.addEventListener("focusout", (e) => {
      if (!ddWrap.contains(e.relatedTarget) && e.relatedTarget !== ddToggle) {
        // allow click on item to proceed; close after focus leaves
        setTimeout(() => {
          if (!ddWrap.contains(document.activeElement)) closeDropdown();
        }, 0);
      }
    });
  }

  /* ---------- 1. Magnetic buttons ---------- */
  function initMagnetic() {
    $$(".magnetic-btn").forEach((el) => {
      let raf = null;
      let tx = 0, ty = 0, cx = 0, cy = 0;
      const strength = el.classList.contains("back-to-top") ? 0.45 : 0.32;

      function render() {
        cx += (tx - cx) * 0.18;
        cy += (ty - cy) * 0.18;
        el.style.setProperty("--mx", cx.toFixed(2) + "px");
        el.style.setProperty("--my", cy.toFixed(2) + "px");
        if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) {
          raf = requestAnimationFrame(render);
        } else {
          cx = tx; cy = ty;
          el.style.setProperty("--mx", tx + "px");
          el.style.setProperty("--my", ty + "px");
          raf = null;
          if (tx === 0 && ty === 0) el.classList.remove("is-magnetic");
        }
      }
      function kick() { if (!raf) raf = requestAnimationFrame(render); }

      el.addEventListener("pointermove", (e) => {
        if (!canHover(e)) return;
        const r = el.getBoundingClientRect();
        // remove current magnetic offset from rect center approximation
        const centerX = r.left + r.width / 2 - cx;
        const centerY = r.top + r.height / 2 - cy;
        tx = (e.clientX - centerX) * strength;
        ty = (e.clientY - centerY) * strength;
        const max = 18;
        tx = Math.max(-max, Math.min(max, tx));
        ty = Math.max(-max, Math.min(max, ty));
        el.classList.add("is-magnetic");
        kick();
      });
      el.addEventListener("pointerleave", () => {
        tx = 0; ty = 0;
        kick();
      });
    });
  }
  initMagnetic();

  /* ---------- 2. Spotlight cards + 3. Tilt cards ---------- */
  function setSpot(card, e) {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    card.style.setProperty("--mouse-x", x + "px");
    card.style.setProperty("--mouse-y", y + "px");
    card.style.setProperty("--gx", ((x / r.width) * 100).toFixed(1) + "%");
    card.style.setProperty("--gy", ((y / r.height) * 100).toFixed(1) + "%");
    return { r, x, y };
  }

  $$(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      setSpot(card, e);
      card.classList.add("is-lit");
    });
    card.addEventListener("pointerleave", () => card.classList.remove("is-lit"));
  });

  $$(".tilt-card").forEach((card) => {
    let raf = null;
    let targetRX = 0, targetRY = 0, rx = 0, ry = 0, lift = 0, targetLift = 0;
    const maxTilt = 9;

    function render() {
      rx += (targetRX - rx) * 0.16;
      ry += (targetRY - ry) * 0.16;
      lift += (targetLift - lift) * 0.16;
      card.style.transform =
        "perspective(900px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateY(" + (-lift).toFixed(2) + "px)";
      if (Math.abs(targetRX - rx) > 0.02 || Math.abs(targetRY - ry) > 0.02 || Math.abs(targetLift - lift) > 0.05) {
        raf = requestAnimationFrame(render);
      } else {
        raf = null;
        if (targetRX === 0 && targetRY === 0 && targetLift === 0) {
          card.style.transform = "";
          card.classList.remove("is-tilting");
        }
      }
    }
    function kick() { if (!raf) raf = requestAnimationFrame(render); }

    card.addEventListener("pointermove", (e) => {
      if (!canHover(e)) return;
      const { r, x, y } = setSpot(card, e);
      const px = x / r.width - 0.5;
      const py = y / r.height - 0.5;
      targetRY = px * maxTilt * 2;
      targetRX = -py * maxTilt * 2;
      targetLift = 6;
      card.classList.add("is-tilting");
      kick();
    });
    card.addEventListener("pointerleave", () => {
      targetRX = 0; targetRY = 0; targetLift = 0;
      kick();
    });
  });

  /* Bento eyes follow the cursor */
  const eyesTile = $(".bento-b");
  if (eyesTile) {
    const pupils = $$(".pupil", eyesTile);
    window.addEventListener("pointermove", (e) => {
      if (!canHover(e)) return;
      pupils.forEach((p) => {
        const eye = p.parentElement.getBoundingClientRect();
        const dx = e.clientX - (eye.left + eye.width / 2);
        const dy = e.clientY - (eye.top + eye.height / 2);
        const dist = Math.hypot(dx, dy) || 1;
        const max = 10;
        const k = Math.min(max, dist / 18);
        p.style.setProperty("--px", ((dx / dist) * k).toFixed(1) + "px");
        p.style.setProperty("--py", ((dy / dist) * k).toFixed(1) + "px");
      });
    }, { passive: true });
  }

  /* ---------- 4. Scroll reveal ---------- */
  const reveals = $$(".reveal");
  reveals.forEach((el) => {
    const d = el.getAttribute("data-delay");
    if (d) el.style.setProperty("--delay", d + "ms");
  });
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- 8. Custom cursor ---------- */
  const dot = $(".cursor-dot");
  const ring = $(".cursor-ring");
  function initCursor() {
    if (!dot || !ring) return;
    if (!finePointer.matches || reduceMotion.matches) return;

    document.body.classList.add("cursor-on");
    let mx = -100, my = -100, rx = -100, ry = -100;
    let shown = false;

    window.addEventListener("pointermove", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mx = e.clientX; my = e.clientY;
      dot.style.transform = "translate3d(" + mx + "px," + my + "px,0)";
      if (!shown) {
        rx = mx; ry = my; shown = true;
        document.body.classList.remove("cursor-hidden");
      }
    }, { passive: true });

    document.addEventListener("mouseleave", () => document.body.classList.add("cursor-hidden"));
    document.addEventListener("mouseenter", () => document.body.classList.remove("cursor-hidden"));
    document.addEventListener("pointerdown", () => document.body.classList.add("cursor-down"));
    document.addEventListener("pointerup", () => document.body.classList.remove("cursor-down"));

    const hoverSel = "a, button, .btn, .nav-link, .dropdown-item, .sticker, summary, [role='button']";
    document.addEventListener("pointerover", (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      const interactive = t.closest(hoverSel);
      const card = t.closest(".tilt-card, .spotlight-card");
      ring.classList.toggle("is-hover", !!interactive);
      dot.classList.toggle("is-hover", !!interactive);
      ring.classList.toggle("is-card", !interactive && !!card);
    });

    function loop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = "translate3d(" + rx.toFixed(2) + "px," + ry.toFixed(2) + "px,0)";
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
  initCursor();

  /* ---------- Footer year ---------- */
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
