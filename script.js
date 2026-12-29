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


  /* ---------- Language switcher (EN default / ID) ---------- */
  const LANG_KEY = "susan-school-lang";
  const I18N = {
    en: {
      title: "Susan School — Storybooks, Activities & Creative Learning for Families",
      description: "Susan School: a family-friendly home for children's storybooks, activity books, and creative learning materials. English Editions on Amazon KDP, Indonesian Editions on Lynk.id.",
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
      aboutLead: "Susan School is a family-friendly home for children's storybooks, activity books, and creative learning materials. We believe reading and playing together is a simple way to grow imagination, language, and family closeness.",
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
      description: "Susan School: platform buku cerita anak, buku aktivitas, dan materi belajar kreatif yang ramah keluarga. Edisi Bahasa Indonesia di Lynk.id, English Edition di Amazon KDP.",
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
      aboutLead: "Susan School adalah platform buku cerita anak, buku aktivitas, dan materi belajar kreatif yang ramah keluarga. Kami percaya waktu membaca dan bermain bersama adalah cara sederhana untuk menumbuhkan imajinasi, bahasa, dan kedekatan keluarga.",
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

  initLanguage();
})();
