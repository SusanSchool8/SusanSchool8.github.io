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
    hamburger.setAttribute("aria-label", t("openMenu"));
  }
  if (hamburger && nav) {
    hamburger.addEventListener("click", () => {
      const open = hamburger.getAttribute("aria-expanded") === "true";
      if (open) {
        closeMobileNav();
      } else {
        nav.classList.add("is-open");
        hamburger.setAttribute("aria-expanded", "true");
        hamburger.setAttribute("aria-label", t("closeMenu"));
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
    $$(".magnetic-btn").forEach(bindMagnetic);
  }
  function bindMagnetic(el) {
    if (el.dataset.magneticBound) return;
    el.dataset.magneticBound = "1";
    {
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
    }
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

    $$(".spotlight-card").forEach(bindSpotlight);
  function bindSpotlight(card) {
    if (card.dataset.spotBound) return;
    card.dataset.spotBound = "1";
    {
    card.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      setSpot(card, e);
      card.classList.add("is-lit");
    });
    card.addEventListener("pointerleave", () => card.classList.remove("is-lit"));
  }
  }

    $$(".tilt-card").forEach(bindTilt);
  function bindTilt(card) {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = "1";
    {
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
  }
  }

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


  /* ---------- Language switcher (EN default / ID) ---------- */
  const LANG_KEY = "susan-school-lang";
  const I18N = {
    en: {
      title: "Susan School — Storybooks, Activities & Creative Learning for Families",
      description: "Susan School creates joyful, heartwarming early childhood storybooks and activity books—covering drawing, coloring, line tracing, and early reading. Thoughtfully crafted to spark curiosity through play and inspire meaningful, screen-free family moments.",
      skip: "Skip to content",
      logoHome: "Susan School — back to top",
      navMain: "Main navigation",
      navHome: "Home",
      navCollections: "Collections",
      ddStory: "Picture Storybooks",
      ddStorySub: "Warm stories to read together",
      ddActivity: "Activity & Coloring Books",
      ddActivitySub: "Learn through play and creativity",
      ddId: "Indonesian Edition",
      ddIdSub: "Available on Lynk.id",
      ddEnSub: "International storefront · Amazon KDP",
      navAbout: "About",
      navWhy: "Why Us",
      navHow: "How to Get",
      navContact: "Contact",
      navLibrary: "Library",
      logoAlt: "Susan School official logo",
      prodKicker: "New <em>Releases</em>",
      prodTitle: "Meet our newest <em>books</em>",
      prodLead: "The Indonesian launch edition is free on Lynk.id. The English Edition on Amazon KDP is coming soon.",
      freeBadge: "FREE",
      freeBadgeSub: "Lynk.id launch",
      getFreeLynk: "Get it FREE on Lynk.id",
      enComingSoon: "English Edition · Coming Soon",
      miloTag: "Picture Storybook",
      miloText: "A warm picture storybook about Milo and a happy family picnic day, made for reading aloud together.",
      miloPosterAlt: "Social media ad poster for Milo's Family Picnic Day",
      miloLynkAria: "Get Milo's Family Picnic Day free on Lynk.id",
      miloKdpAria: "English Edition of Milo's Family Picnic Day on Amazon KDP, coming soon",
      gardenTag: "Trace & Color Activity Book",
      gardenText: "A tracing and coloring activity book that invites little ones to practice lines, colors, and creativity in a cheerful garden.",
      gardenPosterAlt: "Social media ad poster for Trace & Color: Happy Garden Adventure",
      gardenLynkAria: "Get Trace & Color: Happy Garden Adventure free on Lynk.id",
      gardenKdpAria: "English Edition of Trace & Color: Happy Garden Adventure on Amazon KDP, coming soon",
      catHeading: "Browse by <em>category</em>",
      libKicker: "Daily Parenting <em>News</em>",
      libTitle: "Susan School <em>Library</em>",
      libLead: "Warm, practical parenting reads for families with little ones — a new article every day.",
      libToday: "Today's Parenting Read",
      libArchive: "Library Archive",
      libRead: "Read Full Article",
      libReadAria: "Read full article: ",
      libLatest: "Latest",
      libCountOne: "article",
      libCountMany: "articles",
      libEmpty: "New parenting articles are coming soon.",
      readerClose: "Close article",
      tipLabel: "Tip",
      contactKicker: "Official Contact",
      contactTitle: "Say hello to <em>Susan School</em>",
      contactText: "Questions about our books or collaborations? Message us on WhatsApp!",
      contactPerson: "Official contact person",
      contactPhoneAria: "Call Susan School at +62 813-9030-9438",
      waBtn: "Chat on WhatsApp",
      waAria: "Chat on WhatsApp with Susan School at +62 813-9030-9438",
      language: "Language",
      langSwitch: "Language",
      visitLynk: "Visit Lynk.id",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      eyebrow: "Storybooks · Activities · Creative learning",
      heroSub: "A <em>cheerful</em> world of stories and activities for kids and families. Picture storybooks, activity &amp; coloring books, and creative learning materials — in <strong>English</strong> and <strong>Bahasa Indonesia</strong>.",
      shopLynk: "Shop on Lynk.id",
      exploreCollections: "Explore Collections",
      editionsLabel: "Language editions",
      heroIdLink: "🇮🇩 Indonesian Edition · Lynk.id",
      stickerFun: "Fun!",
      stickerKind: "Kid-Friendly!",
      stickerCreative: "Creative!",
      stickerRead: "Read Together!",
      aboutKicker: "About <em>Susan School</em>",
      aboutTitle: "Where stories, colors, and curiosity <em>meet</em>",
      aboutLead: "Susan School creates joyful, heartwarming early childhood storybooks and activity books—covering drawing, coloring, line tracing, and early reading. Thoughtfully crafted to spark curiosity through play and inspire meaningful, screen-free family moments.",
      ap1Title: "Warm stories",
      ap1Text: "Picture storybooks that invite children to imagine.",
      ap2Title: "Joyful activities",
      ap2Text: "Coloring and creative activities for learning through play.",
      ap3Title: "Two languages",
      ap3Text: "English Editions on Amazon KDP and Indonesian Editions on Lynk.id.",
      colKicker: "Collections &amp; <em>Categories</em>",
      colTitle: "Pick today's learning <em>adventure</em>",
      colLead: "Three main Susan School collections to keep children company as they read, create, and learn languages.",
      tagIndonesian: "Indonesian",
      card1Title: "Children's Storybooks",
      card1Text: "Picture storybooks with colorful illustrations, perfect for parents to read aloud at bedtime or to enjoy together.",
      seeLynk: "See on Lynk.id",
      tagActivity: "Creative Activities",
      card2Title: "Activities &amp; Coloring",
      card2Text: "Activity and coloring books that invite children to practice motor skills, focus, and creativity while they play.",
      card3Text: "English-language editions for families who want to enjoy stories and activities in English. Available on Amazon KDP.",
      seeKdp: "See on Amazon KDP",
      whyKicker: "Why <em>Families</em> Love Us",
      whyTitle: "Why Families Love <em>Susan School</em>",
      whyLead: "Made with kid-friendly, cheerful values that are easy to enjoy together at home.",
      badgeSafe: "🛡️ Safe",
      bentoSafeTitle: "Kid-Friendly &amp; Safe",
      bentoSafeText: "Warm content made with children in mind, so parents can join in with peace of mind.",
      bentoLangTitle: "Two Languages<br />ID &amp; EN",
      bentoLangText: "English Editions and Indonesian Editions.",
      bentoIllusTitle: "Colorful Illustrations",
      bentoIllusText: "Cheerful pictures that invite children to look, point, and tell stories.",
      bentoPrintTitle: "Print-Ready &amp; Digital",
      bentoPrintText: "Enjoy the books digitally on a device, or print them for coloring and learning together.",
      bentoFamilyTitle: "Family Time Together",
      bentoFamilyText: "Designed to be read, colored, and played with by parents and children together.",
      howKicker: "How to <em>Get</em> Our Books",
      howTitle: "Three <em>easy</em> steps to get started",
      step1Title: "Choose an Edition",
      step1Text: "Choose the <strong>English Edition</strong> or the <strong>Indonesian Edition</strong>, whichever suits your family.",
      step2Title: "Visit Amazon KDP or Lynk.id",
      step2Text: "English Editions are on <a href=\"https://kdp.amazon.com\" target=\"_blank\" rel=\"noopener noreferrer\">Amazon KDP</a>, and Indonesian Editions are on <a href=\"https://lynk.id/susan_school\" target=\"_blank\" rel=\"noopener noreferrer\">Lynk.id</a>.",
      step3Title: "Read &amp; Play Together as a Family!",
      step3Text: "Open the book, read the story, color the pages, and enjoy happy learning time together.",
      ctaKicker: "Come on, let the <em>adventure</em> begin!",
      ctaTitle: "Ready to read &amp; create with your little one?",
      ctaText: "Find Susan School storybooks, activity books, and creative learning materials on the platform that suits your family.",
      ctaId: "Indonesian Edition · Lynk.id",
      footerBrand: "Children's storybooks, activity books, and creative learning materials for families — in English and Bahasa Indonesia.",
      footerNav: "Footer navigation",
      footerExplore: "Explore",
      footerGet: "Get the Books",
      footerId: "🇮🇩 Indonesian Edition — Lynk.id",
      footerNote: "Amazon KDP is the international storefront for the English Edition.",
      footerCopy: "© <span id=\"year\">2026</span> Susan School. Made with <span aria-hidden=\"true\">💛</span><span class=\"sr-only\">love</span> for families.",
      footerTag: "Kid-Friendly · Creative · ID &amp; EN",
      backTop: "Back to top"
    },
    id: {
      title: "Susan School — Buku Cerita, Aktivitas & Belajar Kreatif untuk Keluarga",
      description: "Susan School menghadirkan buku cerita dan buku aktivitas pendidikan anak usia dini (menggambar, mewarnai, menarik garis, dan literasi dini) yang hangat, ceria, dan penuh makna. Dirancang untuk membantu anak belajar sambil bermain serta menciptakan momen kebersamaan keluarga yang seru tanpa gadget.",
      skip: "Lewati ke konten",
      logoHome: "Susan School — kembali ke atas",
      navMain: "Navigasi utama",
      navHome: "Beranda",
      navCollections: "Koleksi",
      ddStory: "Buku Cerita Bergambar",
      ddStorySub: "Cerita hangat untuk dibaca bersama",
      ddActivity: "Buku Aktivitas & Mewarnai",
      ddActivitySub: "Belajar sambil bermain dan berkarya",
      ddId: "Edisi Bahasa Indonesia",
      ddIdSub: "Tersedia di Lynk.id",
      ddEnSub: "Etalase internasional · Amazon KDP",
      navAbout: "Tentang",
      navWhy: "Keunggulan",
      navHow: "Cara Dapat",
      navContact: "Kontak",
      navLibrary: "Perpustakaan",
      logoAlt: "Logo resmi Susan School",
      prodKicker: "Rilisan <em>Terbaru</em>",
      prodTitle: "Kenalan dengan buku <em>terbaru</em> kami",
      prodLead: "Edisi peluncuran bahasa Indonesia gratis di Lynk.id. English Edition di Amazon KDP segera hadir.",
      freeBadge: "GRATIS",
      freeBadgeSub: "Peluncuran Lynk.id",
      getFreeLynk: "Dapatkan GRATIS di Lynk.id",
      enComingSoon: "English Edition · Segera Hadir",
      miloTag: "Buku Cerita Bergambar",
      miloText: "Buku cerita bergambar yang hangat tentang Milo dan hari piknik keluarga yang menyenangkan, cocok untuk dibacakan bersama.",
      miloPosterAlt: "Poster iklan media sosial Hari Piknik Keluarga Milo",
      miloLynkAria: "Dapatkan Hari Piknik Keluarga Milo gratis di Lynk.id",
      miloKdpAria: "English Edition Hari Piknik Keluarga Milo di Amazon KDP, segera hadir",
      gardenTag: "Buku Aktivitas Mewarnai & Menarik Garis",
      gardenText: "Buku aktivitas menarik garis dan mewarnai yang mengajak si kecil berlatih garis, warna, dan kreativitas di kebun yang ceria.",
      gardenPosterAlt: "Poster iklan media sosial Ayo Mewarnai & Menarik Garis: Petualangan Kebun Ceria",
      gardenLynkAria: "Dapatkan Ayo Mewarnai & Menarik Garis: Petualangan Kebun Ceria gratis di Lynk.id",
      gardenKdpAria: "English Edition Ayo Mewarnai & Menarik Garis: Petualangan Kebun Ceria di Amazon KDP, segera hadir",
      catHeading: "Jelajahi per <em>kategori</em>",
      libKicker: "Berita Parenting <em>Harian</em>",
      libTitle: "<em>Perpustakaan</em> Susan School",
      libLead: "Bacaan parenting yang hangat dan praktis untuk keluarga dengan si kecil — artikel baru setiap hari.",
      libToday: "Berita Parenting Hari Ini",
      libArchive: "Daftar Perpustakaan",
      libRead: "Baca Selengkapnya",
      libReadAria: "Baca selengkapnya: ",
      libLatest: "Terbaru",
      libCountOne: "artikel",
      libCountMany: "artikel",
      libEmpty: "Artikel parenting baru segera hadir.",
      readerClose: "Tutup artikel",
      tipLabel: "Tips",
      contactKicker: "Kontak Resmi",
      contactTitle: "Sapa <em>Susan School</em>",
      contactText: "Ada pertanyaan soal buku atau kerja sama? Hubungi kami lewat WhatsApp!",
      contactPerson: "Narahubung resmi",
      contactPhoneAria: "Telepon Susan School di +62 813-9030-9438",
      waBtn: "Chat di WhatsApp",
      waAria: "Chat di WhatsApp dengan Susan School di +62 813-9030-9438",
      language: "Bahasa",
      langSwitch: "Bahasa",
      visitLynk: "Kunjungi Lynk.id",
      openMenu: "Buka menu",
      closeMenu: "Tutup menu",
      eyebrow: "Buku cerita · Aktivitas · Belajar kreatif",
      heroSub: "Dunia cerita dan aktivitas yang <em>ceria</em> untuk anak dan keluarga. Buku cerita bergambar, buku aktivitas &amp; mewarnai, serta materi belajar kreatif — dalam <strong>Bahasa Indonesia</strong> dan <strong>English</strong>.",
      shopLynk: "Belanja di Lynk.id",
      exploreCollections: "Jelajahi Koleksi",
      editionsLabel: "Edisi bahasa",
      heroIdLink: "🇮🇩 Edisi Bahasa Indonesia · Lynk.id",
      stickerFun: "Seru!",
      stickerKind: "Ramah Anak!",
      stickerCreative: "Kreatif!",
      stickerRead: "Baca Bareng!",
      aboutKicker: "Tentang <em>Susan School</em>",
      aboutTitle: "Tempat cerita, warna, dan rasa ingin tahu <em>bertemu</em>",
      aboutLead: "Susan School menghadirkan buku cerita dan buku aktivitas pendidikan anak usia dini (menggambar, mewarnai, menarik garis, dan literasi dini) yang hangat, ceria, dan penuh makna. Dirancang untuk membantu anak belajar sambil bermain serta menciptakan momen kebersamaan keluarga yang seru tanpa gadget.",
      ap1Title: "Cerita yang hangat",
      ap1Text: "Buku cerita bergambar yang mengajak anak berimajinasi.",
      ap2Title: "Aktivitas yang menyenangkan",
      ap2Text: "Mewarnai dan aktivitas kreatif untuk belajar sambil bermain.",
      ap3Title: "Dua bahasa",
      ap3Text: "Edisi Bahasa Indonesia di Lynk.id dan English Edition di Amazon KDP.",
      colKicker: "Koleksi &amp; <em>Kategori</em>",
      colTitle: "Pilih petualangan <em>belajar</em> hari ini",
      colLead: "Tiga kategori utama Susan School untuk menemani anak membaca, berkarya, dan belajar bahasa.",
      tagIndonesian: "Bahasa Indonesia",
      card1Title: "Buku Cerita Anak",
      card1Text: "Buku cerita bergambar dengan ilustrasi penuh warna, cocok dibacakan orang tua sebelum tidur atau dibaca bersama.",
      seeLynk: "Lihat di Lynk.id",
      tagActivity: "Aktivitas Kreatif",
      card2Title: "Aktivitas &amp; Mewarnai",
      card2Text: "Buku aktivitas dan mewarnai yang mengajak anak berlatih motorik, fokus, dan kreativitas sambil bermain.",
      card3Text: "Edisi bahasa Inggris untuk keluarga yang ingin menikmati cerita dan aktivitas dalam bahasa Inggris. Tersedia di Amazon KDP.",
      seeKdp: "Lihat di Amazon KDP",
      whyKicker: "Kenapa <em>Keluarga</em> Suka",
      whyTitle: "Kenapa Keluarga Suka <em>Susan School</em>",
      whyLead: "Dibuat dengan nilai yang ramah anak, ceria, dan mudah dinikmati bersama di rumah.",
      badgeSafe: "🛡️ Aman",
      bentoSafeTitle: "Ramah Anak &amp; Aman",
      bentoSafeText: "Konten yang hangat dan sesuai untuk anak, sehingga orang tua bisa menemani dengan tenang.",
      bentoLangTitle: "Dua Bahasa<br />ID &amp; EN",
      bentoLangText: "Edisi Bahasa Indonesia dan English Edition.",
      bentoIllusTitle: "Ilustrasi Penuh Warna",
      bentoIllusText: "Gambar ceria yang mengundang anak untuk melihat, menunjuk, dan bercerita.",
      bentoPrintTitle: "Siap Cetak &amp; Digital",
      bentoPrintText: "Nikmati buku secara digital di perangkat, atau cetak untuk aktivitas mewarnai dan belajar bersama.",
      bentoFamilyTitle: "Waktu Bersama Keluarga",
      bentoFamilyText: "Dirancang untuk dibaca, diwarnai, dan dimainkan bersama orang tua dan anak.",
      howKicker: "Cara <em>Mendapatkan</em> Buku",
      howTitle: "Tiga langkah <em>mudah</em> untuk mulai",
      step1Title: "Pilih Edisi",
      step1Text: "Pilih edisi <strong>Bahasa Indonesia</strong> atau <strong>English Edition</strong> sesuai kebutuhan keluarga.",
      step2Title: "Akses di Lynk.id atau Amazon KDP",
      step2Text: "Edisi Indonesia tersedia di <a href=\"https://lynk.id/susan_school\" target=\"_blank\" rel=\"noopener noreferrer\">Lynk.id</a>, English Edition di <a href=\"https://kdp.amazon.com\" target=\"_blank\" rel=\"noopener noreferrer\">Amazon KDP</a>.",
      step3Title: "Baca &amp; Main Bersama Keluarga!",
      step3Text: "Buka bukunya, baca ceritanya, warnai halamannya, dan nikmati waktu belajar yang menyenangkan.",
      ctaKicker: "Yuk, mulai <em>petualangannya!</em>",
      ctaTitle: "Siap membaca &amp; berkarya bersama si kecil?",
      ctaText: "Temukan buku cerita, buku aktivitas, dan materi belajar kreatif Susan School di platform pilihan keluarga.",
      ctaId: "Edisi Indonesia · Lynk.id",
      footerBrand: "Buku cerita anak, buku aktivitas, dan materi belajar kreatif yang ramah keluarga — dalam Bahasa Indonesia dan English.",
      footerNav: "Navigasi footer",
      footerExplore: "Jelajahi",
      footerGet: "Dapatkan Buku",
      footerId: "🇮🇩 Edisi Bahasa Indonesia — Lynk.id",
      footerNote: "Amazon KDP adalah etalase internasional untuk English Edition.",
      footerCopy: "© <span id=\"year\">2026</span> Susan School. Dibuat dengan <span aria-hidden=\"true\">💛</span><span class=\"sr-only\">cinta</span> untuk keluarga.",
      footerTag: "Ramah Anak · Kreatif · ID &amp; EN",
      backTop: "Kembali ke atas"
    }
  };

  let currentLang = "en";

  function t(key) {
    const dict = I18N[currentLang] || I18N.en;
    return dict[key] != null ? dict[key] : (I18N.en[key] || "");
  }

  function readStoredLang() {
    try {
      const v = localStorage.getItem(LANG_KEY);
      return v === "id" || v === "en" ? v : "en";
    } catch (e) {
      return "en";
    }
  }

  function storeLang(lang) {
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* storage unavailable */ }
  }

  function decodeEntities(str) {
    if (str.indexOf("&") === -1) return str;
    const ta = document.createElement("textarea");
    ta.innerHTML = str;
    return ta.value;
  }

  function applyLanguage(lang) {
    currentLang = lang === "id" ? "id" : "en";
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang;
    document.title = dict.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", dict.description);

    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] != null) el.textContent = decodeEntities(dict[key]);
    });
    $$("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] != null) el.innerHTML = dict[key];
    });
    $$("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key] != null) el.setAttribute("aria-label", dict[key]);
    });

    if (hamburger) {
      const open = hamburger.getAttribute("aria-expanded") === "true";
      hamburger.setAttribute("aria-label", open ? dict.closeMenu : dict.openMenu);
    }

    $$(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    const yearEl = $("#year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    applyProductLanguage();
    renderLibrary();
    document.documentElement.classList.remove("i18n-pending");
  }

  function switchLanguage(lang) {
    if (lang !== "en" && lang !== "id") return;
    if (lang === currentLang) return;
    storeLang(lang);
    if (reduceMotion.matches) {
      applyLanguage(lang);
      return;
    }
    document.body.classList.add("lang-switching");
    window.setTimeout(() => {
      applyLanguage(lang);
      document.body.classList.remove("lang-switching");
    }, 160);
  }

  function initLanguage() {
    applyLanguage(readStoredLang());
    $$(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchLanguage(btn.getAttribute("data-lang")));
    });
  }


  /* ---------- Product links (drop exact product URLs here) ---------- */
  const PRODUCT_URLS = {
    milo:   { lynk: "https://lynk.id/susan_school/j3yjdjl6pkxy", kdp: "https://kdp.amazon.com" },
    garden: { lynk: "https://lynk.id/susan_school/7271j1jg876r", kdp: "https://kdp.amazon.com" }
  };
  const PRODUCT_TITLES = {
    milo:   { en: "Milo's Family Picnic Day", id: "Hari Piknik Keluarga Milo" },
    garden: { en: "Trace & Color: Happy Garden Adventure", id: "Ayo Mewarnai & Menarik Garis: Petualangan Kebun Ceria" }
  };
  function applyProductLinks() {
    $$("[data-product-link]").forEach((a) => {
      const p = PRODUCT_URLS[a.getAttribute("data-product-link")];
      const store = a.getAttribute("data-store");
      if (p && p[store]) a.setAttribute("href", p[store]);
    });
  }
  applyProductLinks();

  function applyProductLanguage() {
    $$("[data-product-title]").forEach((el) => {
      const tt = PRODUCT_TITLES[el.getAttribute("data-product-title")];
      if (tt) el.textContent = tt[currentLang] || tt.en;
    });
    $$("[data-poster-en]").forEach((img) => {
      const src = img.getAttribute(currentLang === "id" ? "data-poster-id" : "data-poster-en");
      if (src && img.getAttribute("src") !== src) img.setAttribute("src", src);
    });
    $$("[data-i18n-alt]").forEach((img) => {
      const v = t(img.getAttribute("data-i18n-alt"));
      if (v) img.setAttribute("alt", decodeEntities(v));
    });
  }

  /* Bind magnetic / spotlight / tilt to elements created after load */
  function bindDynamicEffects(root) {
    $$(".magnetic-btn", root).forEach(bindMagnetic);
    $$(".spotlight-card", root).forEach(bindSpotlight);
    $$(".tilt-card", root).forEach(bindTilt);
  }

  /* ---------- Library: daily parenting news + archive ---------- */
  const ARTICLES = (Array.isArray(window.SUSAN_ARTICLES) ? window.SUSAN_ARTICLES.slice() : [])
    .filter((a) => a && a.id && a.title)
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const featuredEl = $("#libraryFeatured");
  const archiveEl = $("#libraryArchive");
  const countEl = $("#libraryCount");
  const reader = $("#articleReader");
  const readerPanel = reader ? $(".reader-panel", reader) : null;
  const readerScroll = $("#readerScroll");
  let openArticleId = null;
  let lastFocus = null;

  function L(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[currentLang] || obj.en || "";
  }
  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function formatDate(iso) {
    const d = new Date(String(iso) + "T00:00:00");
    if (isNaN(d.getTime())) return esc(iso);
    try {
      return d.toLocaleDateString(currentLang === "id" ? "id-ID" : "en-US", { day: "numeric", month: "long", year: "numeric" });
    } catch (e) {
      return esc(iso);
    }
  }
  function metaHtml(a, latest) {
    return (latest ? '<span class="lib-pill lib-pill-latest">' + esc(t("libLatest")) + "</span>" : "") +
      '<time class="lib-date" datetime="' + esc(a.date) + '">' + formatDate(a.date) + "</time>" +
      (a.category ? '<span class="lib-pill lib-pill-cat">' + esc(L(a.category)) + "</span>" : "") +
      (a.readTime ? '<span class="lib-readtime">' + esc(L(a.readTime)) + "</span>" : "");
  }

  function renderLibrary() {
    if (!featuredEl || !archiveEl) return;
    if (!ARTICLES.length) {
      featuredEl.innerHTML = '<p class="lead center">' + esc(t("libEmpty")) + "</p>";
      archiveEl.innerHTML = "";
      if (countEl) countEl.textContent = "";
      return;
    }
    const top = ARTICLES[0];
    featuredEl.innerHTML =
      '<article class="lib-featured-card tilt-card spotlight-card reveal is-visible" data-article="' + esc(top.id) + '">' +
        '<div class="card-glow" aria-hidden="true"></div>' +
        '<div class="card-glare" aria-hidden="true"></div>' +
        '<div class="lib-featured-art" aria-hidden="true">' +
          '<img class="lib-featured-logo" src="assets/logo-susan-school.jpg?v=4" alt="" width="150" height="150" loading="lazy" decoding="async" />' +
          '<span class="lib-featured-emoji">☔ 📚 🖍️</span>' +
        "</div>" +
        '<div class="lib-featured-copy">' +
          '<p class="lib-today-label"><span aria-hidden="true">✨</span> ' + esc(t("libToday")) + "</p>" +
          '<div class="lib-meta">' + metaHtml(top, false) + "</div>" +
          '<h3 class="lib-featured-title">' + esc(L(top.title)) + "</h3>" +
          '<p class="lib-featured-summary">' + esc(L(top.summary)) + "</p>" +
          '<button type="button" class="btn btn-coral magnetic-btn lib-read-btn" data-open-article="' + esc(top.id) + '" aria-label="' + esc(t("libReadAria") + L(top.title)) + '">' +
            "<span>" + esc(t("libRead")) + '</span> <span aria-hidden="true">→</span></button>' +
        "</div>" +
      "</article>";

    archiveEl.innerHTML = ARTICLES.map((a, i) =>
      '<article class="lib-item spotlight-card reveal is-visible" data-article="' + esc(a.id) + '">' +
        '<div class="card-glow" aria-hidden="true"></div>' +
        '<div class="lib-meta">' + metaHtml(a, i === 0) + "</div>" +
        '<h4 class="lib-item-title"><button type="button" class="lib-item-btn" data-open-article="' + esc(a.id) + '" aria-label="' + esc(t("libReadAria") + L(a.title)) + '">' + esc(L(a.title)) + "</button></h4>" +
        '<p class="lib-item-summary">' + esc(L(a.summary)) + "</p>" +
        '<span class="lib-item-more" aria-hidden="true">' + esc(t("libRead")) + " →</span>" +
      "</article>"
    ).join("");

    if (countEl) countEl.textContent = ARTICLES.length + " " + t(ARTICLES.length === 1 ? "libCountOne" : "libCountMany");
    bindDynamicEffects(featuredEl);
    bindDynamicEffects(archiveEl);
    if (openArticleId) renderReader();
  }

  function renderBlock(b) {
    if (!b) return "";
    if (typeof b === "string") return "<p>" + esc(b) + "</p>";
    if (b.type === "h") return "<h3>" + esc(b.text) + "</h3>";
    if (b.type === "list") return "<ul>" + (b.items || []).map((it) => "<li>" + esc(it) + "</li>").join("") + "</ul>";
    if (b.type === "tip") return '<p class="reader-tip"><strong>' + esc(t("tipLabel")) + ":</strong> " + esc(b.text) + "</p>";
    return "<p>" + esc(b.text) + "</p>";
  }
  function renderReader() {
    const a = ARTICLES.find((x) => x.id === openArticleId);
    if (!a || !reader) return;
    $("#readerMeta").innerHTML = metaHtml(a, false);
    $("#readerTitle").textContent = L(a.title);
    const body = (a.body && (a.body[currentLang] || a.body.en)) || [];
    $("#readerBody").innerHTML = body.map(renderBlock).join("");
  }
  function openArticle(id, trigger) {
    if (!reader || !ARTICLES.some((x) => x.id === id)) return;
    openArticleId = id;
    lastFocus = trigger || document.activeElement;
    renderReader();
    reader.hidden = false;
    document.body.classList.add("reader-open");
    if (readerScroll) readerScroll.scrollTop = 0;
    requestAnimationFrame(() => reader.classList.add("is-open"));
    const closeBtn = $("#readerClose");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }
  function closeArticle() {
    if (!reader || reader.hidden) return;
    reader.classList.remove("is-open");
    document.body.classList.remove("reader-open");
    openArticleId = null;
    const finish = () => { if (!openArticleId) reader.hidden = true; };
    if (reduceMotion.matches) finish(); else window.setTimeout(finish, 220);
    if (lastFocus && typeof lastFocus.focus === "function" && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }

  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open-article]");
    if (opener) { openArticle(opener.getAttribute("data-open-article"), opener); return; }
    const item = e.target.closest(".lib-item");
    if (item && !e.target.closest("a")) { openArticle(item.getAttribute("data-article"), $(".lib-item-btn", item)); return; }
    if (reader && !reader.hidden && e.target.closest("[data-reader-close], #readerClose")) closeArticle();
  });
  document.addEventListener("keydown", (e) => {
    if (!reader || reader.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); closeArticle(); return; }
    if (e.key === "Tab" && readerPanel) {
      const f = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', readerPanel).filter((el) => el.offsetParent !== null);
      if (!f.length) { e.preventDefault(); readerPanel.focus(); return; }
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || !readerPanel.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  initLanguage();
})();
