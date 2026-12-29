/* =========================================================
   Susan School — Editorial Website Interactions & i18n (v5)
   ========================================================= */

(function () {
  "use strict";

  /* Configurable Product & Store URLs */
  var PRODUCT_URLS = {
    storeLynk: "https://lynk.id/susan_school",
    miloLynk: "https://lynk.id/susan_school/j3yjdjl6pkxy",
    gardenLynk: "https://lynk.id/susan_school/7271j1jg876r",
    whatsapp: "https://wa.me/6281390309438"
  };

  /* Bilingual Dictionary (EN default, ID toggle) */
  var I18N = {
    en: {
      pageTitle: "Susan School — Early Childhood Storybooks & Activity Books",
      nav: {
        catalog: "Catalog",
        library: "Library",
        about: "About",
        contact: "Contact",
        cta: "Explore Free Books",
        editionsLabel: "EDITIONS",
        dropdown: {
          allKicker: "COLLECTION",
          allTitle: "All Books & Editions",
          idKicker: "INDONESIAN EDITION · FREE",
          idTitle: "Lynk.id Digital Store",
          enKicker: "ENGLISH EDITION · KDP",
          enTitle: "Amazon KDP (Coming Soon)"
        }
      },
      common: {
        free: "FREE",
        top: "Top",
        readArticle: "Read Full Article",
        readShort: "Read",
        todayBadge: "TODAY'S PARENTING READ",
        editorNoteLabel: "EDITORIAL NOTE",
        articlesCountSingular: "1 article archived",
        articlesCountPlural: "{n} articles archived"
      },
      hero: {
        kicker: "EARLY CHILDHOOD PUBLISHING · ID & EN",
        title: "Joyful books for <em>screen-free</em> family moments.",
        subtitle:
          "Warm storybooks and gentle activity books thoughtfully crafted for parents and little learners ages 3–6—sparking curiosity through drawing, coloring, line tracing, and shared reading.",
        primaryCta: "Get Free Books on Lynk.id",
        secondaryCta: "Browse Library",
        note: "Launch edition available free on Lynk.id · English editions preparing for Amazon KDP",
        poster1Tag: "Storybook · Ages 4–6",
        poster2Tag: "Activity Book · Ages 3–5"
      },
      trust: {
        t1Title: "Screen-Free Play",
        t1Desc: "Calm, hands-on curiosity away from gadgets",
        t2Title: "Bilingual Editions",
        t2Desc: "Crafted in both Indonesian & English",
        t3Title: "Warm Family Bonding",
        t3Desc: "Stories & prompts meant to be shared together",
        t4Title: "Print & Digital Ready",
        t4Desc: "Instant printable PDFs & global KDP editions"
      },
      catalog: {
        kicker: "CURATED CATALOG",
        title: "Our Launch <em>Collection</em>",
        lead: "Every title begins with a gentle pace, clear illustrations, and practical activities parents can enjoy alongside their children. Download our Indonesian launch editions free on Lynk.id.",
        freeBadge: "FREE · GRATIS",
        specFocus: "Focus",
        specEditions: "Editions",
        getFreeLynk: "Download Free on Lynk.id (ID)",
        kdpNote: "Amazon KDP (EN) · Preparing Launch",
        p1Type: "STORYBOOK & ACTIVITIES",
        p1Age: "Ages 4–6 · 16 Pages",
        p1Title: "Milo's Family Picnic Day",
        p1Desc:
          "When sudden rain interrupts a planned picnic, little otter Milo and his family turn their living room into a cozy indoor tent adventure. Includes interactive prompts for warm, screen-free read-aloud time.",
        p1Focus: "Early reading, family warmth & imagination",
        p1Editions: "Indonesian PDF (Lynk.id) · English Kindle eBook (KDP)",
        p2Type: "TRACING & COLORING",
        p2Age: "Ages 3–5 · 40 Pages",
        p2Title: "Trace & Color: Happy Garden Adventure",
        p2Desc:
          "A cheerful pre-writing companion filled with smiling bees, sunflowers, butterflies, and garden friends. Designed with thick, bold outlines and one calm activity per page to nurture fine motor confidence.",
        p2Focus: "Line tracing, coloring & fine motor skills",
        p2Editions: "Indonesian PDF (Lynk.id) · English Paperback (KDP)"
      },
      library: {
        kicker: "DAILY PARENTING JOURNAL",
        title: "Parenting Notes &amp; <em>The Library</em>",
        lead: "A fresh, practical parenting read published every day—and archived neatly in our Library so families can revisit gentle habits, reading ideas, and screen-free play anytime.",
        archiveTitle: "Library Archive"
      },
      about: {
        kicker: "ABOUT SUSAN SCHOOL",
        title: "Crafted with warmth for <em>growing minds</em>.",
        description:
          "Susan School creates joyful, heartwarming early childhood storybooks and activity books—covering drawing, coloring, line tracing, and early reading. Thoughtfully crafted to spark curiosity through play and inspire meaningful, screen-free family moments.",
        sigSub: "Early Childhood Publishing · Indonesia & Global"
      },
      contact: {
        kicker: "OFFICIAL CONTACT",
        title: "Speak with Susan School",
        desc: "Questions about our books, printable editions, school collaborations, or upcoming releases? Reach our official contact person directly on WhatsApp.",
        phoneLabel: "Official WhatsApp & Phone",
        waCta: "Chat via WhatsApp",
        lynkCta: "Visit Lynk.id Store"
      },
      footer: {
        tagline: "Joyful storybooks & activity books for warm, screen-free family moments.",
        explore: "EXPLORE",
        platforms: "PLATFORMS",
        contact: "CONTACT",
        kdp: "Amazon KDP (EN)",
        copyright: "© 2026 Susan School. All rights reserved.",
        crafted: "Published for families in English & Bahasa Indonesia."
      }
    },
    id: {
      pageTitle: "Susan School — Buku Cerita & Buku Aktivitas Anak Usia Dini",
      nav: {
        catalog: "Katalog",
        library: "Perpustakaan",
        about: "Tentang",
        contact: "Kontak",
        cta: "Lihat Buku Gratis",
        editionsLabel: "EDISI",
        dropdown: {
          allKicker: "KOLEKSI",
          allTitle: "Semua Buku & Edisi",
          idKicker: "EDISI INDONESIA · GRATIS",
          idTitle: "Toko Digital Lynk.id",
          enKicker: "EDISI INGGRIS · KDP",
          enTitle: "Amazon KDP (Segera Hadir)"
        }
      },
      common: {
        free: "GRATIS",
        top: "Atas",
        readArticle: "Baca Artikel Lengkap",
        readShort: "Baca",
        todayBadge: "BACAAN PARENTING HARI INI",
        editorNoteLabel: "CATATAN REDAKSI",
        articlesCountSingular: "1 artikel tersimpan",
        articlesCountPlural: "{n} artikel tersimpan"
      },
      hero: {
        kicker: "PENERBIT PENDIDIKAN ANAK USIA DINI · ID & EN",
        title: "Buku hangat untuk momen keluarga <em>bebas gadget</em>.",
        subtitle:
          "Buku cerita penuh makna dan buku aktivitas lembut yang dirancang khusus untuk orang tua dan buah hati usia 3–6 tahun—menumbuhkan rasa ingin tahu lewat menggambar, mewarnai, menarik garis, dan membaca bersama.",
        primaryCta: "Unduh Gratis di Lynk.id",
        secondaryCta: "Jelajahi Perpustakaan",
        note: "Edisi peluncuran tersedia gratis di Lynk.id · Edisi Inggris segera hadir di Amazon KDP",
        poster1Tag: "Buku Cerita · Usia 4–6",
        poster2Tag: "Buku Aktivitas · Usia 3–5"
      },
      trust: {
        t1Title: "Bebas Gadget",
        t1Desc: "Aktivitas tenang dan kreatif tanpa layar",
        t2Title: "2 Bahasa ID & EN",
        t2Desc: "Tersedia dalam Bahasa Indonesia & Inggris",
        t3Title: "Pendekatan Keluarga Hangat",
        t3Desc: "Cerita dan aktivitas untuk dinikmati bersama",
        t4Title: "Siap Cetak & Digital",
        t4Desc: "PDF siap cetak & edisi global Amazon KDP"
      },
      catalog: {
        kicker: "KATALOG PILIHAN",
        title: "Koleksi <em>Perdana</em> Kami",
        lead: "Setiap judul dirancang dengan ritme lembut, ilustrasi bersih, dan aktivitas praktis agar orang tua bisa mendampingi anak belajar sambil bermain. Unduh edisi perdana Bahasa Indonesia secara gratis di Lynk.id.",
        freeBadge: "GRATIS · FREE",
        specFocus: "Fokus",
        specEditions: "Edisi",
        getFreeLynk: "Unduh Gratis di Lynk.id (ID)",
        kdpNote: "Amazon KDP (EN) · Persiapan Rilis",
        p1Type: "BUKU CERITA & AKTIVITAS",
        p1Age: "Usia 4–6 Tahun · 16 Halaman",
        p1Title: "Hari Piknik Keluarga Milo",
        p1Desc:
          "Saat hujan mendadak membatalkan piknik, berang-berang kecil Milo dan keluarganya menyulap ruang tamu menjadi petualangan tenda yang hangat. Dilengkapi aktivitas interaktif untuk bonding seru bebas gadget.",
        p1Focus: "Literasi dini, kehangatan keluarga & imajinasi",
        p1Editions: "PDF Indonesia (Lynk.id) · Kindle eBook Inggris (KDP)",
        p2Type: "MEWARNAI & MENARIK GARIS",
        p2Age: "Usia 3–5 Tahun · 40 Halaman",
        p2Title: "Ayo Mewarnai & Menarik Garis: Petualangan Kebun Ceria",
        p2Desc:
          "Teman pra-menulis yang ceria penuh lebah tersenyum, bunga matahari, kupu-kupu, dan sahabat kebun. Garis tebal dan jelas dengan satu aktivitas per halaman untuk melatih percaya diri motorik halus anak.",
        p2Focus: "Menarik garis, mewarnai & motorik halus",
        p2Editions: "PDF Indonesia (Lynk.id) · Paperback Inggris (KDP)"
      },
      library: {
        kicker: "BERITA PARENTING HARIAN",
        title: "Catatan Parenting &amp; <em>Perpustakaan</em>",
        lead: "Artikel parenting praktis terbit setiap hari dan tersimpan rapi di Daftar Perpustakaan agar orang tua dapat membaca ulang tips kebiasaan baik, literasi dini, dan bermain bebas gadget kapan saja.",
        archiveTitle: "Daftar Perpustakaan"
      },
      about: {
        kicker: "TENTANG SUSAN SCHOOL",
        title: "Dirancang hangat untuk <em>tumbuh kembang</em> si kecil.",
        description:
          "Susan School menghadirkan buku cerita dan buku aktivitas pendidikan anak usia dini (menggambar, mewarnai, menarik garis, dan literasi dini) yang hangat, ceria, dan penuh makna. Dirancang untuk membantu anak belajar sambil bermain serta menciptakan momen kebersamaan keluarga yang seru tanpa gadget.",
        sigSub: "Penerbit Pendidikan Anak Usia Dini · Indonesia & Global"
      },
      contact: {
        kicker: "KONTAK RESMI",
        title: "Hubungi Susan School",
        desc: "Ada pertanyaan seputar buku kami, edisi cetak, kerja sama sekolah, atau rilis terbaru? Hubungi contact person resmi kami langsung melalui WhatsApp.",
        phoneLabel: "WhatsApp & Telepon Resmi",
        waCta: "Chat via WhatsApp",
        lynkCta: "Kunjungi Toko Lynk.id"
      },
      footer: {
        tagline: "Buku cerita & buku aktivitas ceria untuk momen kebersamaan keluarga bebas gadget.",
        explore: "JELAJAHI",
        platforms: "PLATFORM",
        contact: "KONTAK",
        kdp: "Amazon KDP (EN)",
        copyright: "© 2026 Susan School. Seluruh hak cipta dilindungi.",
        crafted: "Diterbitkan untuk keluarga dalam Bahasa Indonesia & Inggris."
      }
    }
  };

  /* State */
  var currentLang = document.documentElement.getAttribute("data-lang") === "id" ? "id" : "en";
  var activeArticleId = null;

  function lookup(obj, path) {
    return path.split(".").reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : null;
    }, obj);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDate(isoDate, lang) {
    if (!isoDate) return "";
    var parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    var date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    try {
      return date.toLocaleDateString(lang === "id" ? "id-ID" : "en-US", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    } catch (e) {
      return isoDate;
    }
  }

  function getSortedArticles() {
    var list = Array.isArray(window.SUSAN_ARTICLES) ? window.SUSAN_ARTICLES.slice() : [];
    list.sort(function (a, b) {
      return String(b.date || "").localeCompare(String(a.date || ""));
    });
    return list;
  }

  /* Apply Language */
  function applyLanguage(lang) {
    currentLang = lang === "id" ? "id" : "en";
    document.documentElement.lang = currentLang;
    document.documentElement.setAttribute("data-lang", currentLang);
    try {
      localStorage.setItem("susan-school-lang", currentLang);
    } catch (e) {
      /* ignore storage restrictions */
    }

    var dict = I18N[currentLang];
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var val = lookup(dict, el.getAttribute("data-i18n"));
      if (val !== null) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var val = lookup(dict, el.getAttribute("data-i18n-html"));
      if (val !== null) el.innerHTML = val;
    });

    /* Swap bilingual social ad posters */
    document.querySelectorAll("img[data-src-en][data-src-id]").forEach(function (img) {
      var target = currentLang === "id" ? img.getAttribute("data-src-id") : img.getAttribute("data-src-en");
      if (target && img.getAttribute("src") !== target) {
        img.setAttribute("src", target);
      }
    });

    /* Sync all EN/ID toggle buttons */
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      var isActive = btn.getAttribute("data-lang-btn") === currentLang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    renderLibrary();
    if (activeArticleId) {
      renderModalContent(activeArticleId);
    }
  }

  /* Render Daily Parenting News & Library Archive */
  function renderLibrary() {
    var featuredMount = document.getElementById("featuredArticleMount");
    var archiveMount = document.getElementById("archiveListMount");
    var archiveCount = document.getElementById("archiveCount");
    if (!featuredMount || !archiveMount) return;

    var articles = getSortedArticles();
    var dict = I18N[currentLang].common;

    if (archiveCount) {
      archiveCount.textContent =
        articles.length === 1
          ? dict.articlesCountSingular
          : dict.articlesCountPlural.replace("{n}", String(articles.length));
    }

    if (!articles.length) {
      featuredMount.innerHTML = "";
      archiveMount.innerHTML = "";
      return;
    }

    var latest = articles[0];
    var latestBody = (latest.body && latest.body[currentLang]) || [];
    var tipBlock = latestBody.find(function (b) {
      return b.type === "tip";
    });
    var noteText = tipBlock ? tipBlock.text : latest.summary[currentLang];

    featuredMount.innerHTML =
      '<article class="featured-article-card spotlight-card">' +
      '  <div>' +
      '    <div class="featured-badges">' +
      '      <span class="today-pill">' + escapeHtml(dict.todayBadge) + "</span>" +
      '      <span class="article-meta-text">' +
             escapeHtml(formatDate(latest.date, currentLang)) +
             " · " +
             escapeHtml(latest.category[currentLang]) +
             " · " +
             escapeHtml(latest.readTime[currentLang]) +
      "      </span>" +
      "    </div>" +
      '    <h3 class="featured-article-title">' + escapeHtml(latest.title[currentLang]) + "</h3>" +
      '    <p class="featured-article-summary">' + escapeHtml(latest.summary[currentLang]) + "</p>" +
      '    <button type="button" class="btn btn-primary magnetic" data-open-article="' + escapeHtml(latest.id) + '">' +
      "      <span>" + escapeHtml(dict.readArticle) + "</span>" +
      '      <svg class="btn-arrow" viewBox="0 0 18 18" fill="none" aria-hidden="true">' +
      '        <path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />' +
      "      </svg>" +
      "    </button>" +
      "  </div>" +
      '  <aside class="featured-aside">' +
      '    <p class="featured-aside-label">' + escapeHtml(dict.editorNoteLabel) + "</p>" +
      '    <p class="featured-aside-quote">“' + escapeHtml(noteText) + '”</p>' +
      "  </aside>" +
      "</article>";

    archiveMount.innerHTML = articles
      .map(function (art) {
        return (
          '<button type="button" class="archive-row" data-open-article="' + escapeHtml(art.id) + '">' +
          '  <span class="archive-date">' + escapeHtml(formatDate(art.date, currentLang)) + "</span>" +
          '  <span class="archive-row-main">' +
          '    <span class="archive-row-cat">' + escapeHtml(art.category[currentLang]) + " · " + escapeHtml(art.readTime[currentLang]) + "</span>" +
          '    <span class="archive-row-title">' + escapeHtml(art.title[currentLang]) + "</span>" +
          '    <span class="archive-row-excerpt">' + escapeHtml(art.summary[currentLang]) + "</span>" +
          "  </span>" +
          '  <span class="archive-row-cta">' +
          "    <span>" + escapeHtml(dict.readShort) + "</span>" +
          '    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">' +
          '      <path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />' +
          "    </svg>" +
          "  </span>" +
          "</button>"
        );
      })
      .join("");

    bindSpotlightCards(featuredMount);
    bindMagneticButtons(featuredMount);
  }

  /* Article Reader Modal */
  var modalEl = document.getElementById("articleModal");
  var modalMeta = document.getElementById("modalArticleMeta");
  var modalTitle = document.getElementById("modalArticleTitle");
  var modalSummary = document.getElementById("modalArticleSummary");
  var modalBody = document.getElementById("modalArticleBody");

  function renderModalContent(articleId) {
    var articles = getSortedArticles();
    var art = articles.find(function (a) {
      return a.id === articleId;
    });
    if (!art || !modalTitle || !modalBody) return;

    modalMeta.textContent =
      formatDate(art.date, currentLang) +
      "  ·  " +
      art.category[currentLang] +
      "  ·  " +
      art.readTime[currentLang];
    modalTitle.textContent = art.title[currentLang];
    modalSummary.textContent = art.summary[currentLang];

    var blocks = (art.body && art.body[currentLang]) || [];
    modalBody.innerHTML = blocks
      .map(function (b) {
        if (b.type === "h") return "<h4>" + escapeHtml(b.text) + "</h4>";
        if (b.type === "list" && Array.isArray(b.items)) {
          return (
            "<ul>" +
            b.items
              .map(function (it) {
                return "<li>" + escapeHtml(it) + "</li>";
              })
              .join("") +
            "</ul>"
          );
        }
        if (b.type === "tip") {
          return '<div class="modal-article-tip">' + escapeHtml(b.text) + "</div>";
        }
        return "<p>" + escapeHtml(b.text) + "</p>";
      })
      .join("");
  }

  function openArticleModal(articleId) {
    if (!modalEl) return;
    activeArticleId = articleId;
    renderModalContent(articleId);
    modalEl.classList.add("is-open");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    var closeBtn = document.getElementById("articleModalClose");
    if (closeBtn) closeBtn.focus();
  }

  function closeArticleModal() {
    if (!modalEl) return;
    modalEl.classList.remove("is-open");
    modalEl.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    activeArticleId = null;
  }

  /* Bind Configurable Product Links */
  function bindProductUrls() {
    document.querySelectorAll("[data-product-link]").forEach(function (link) {
      var key = link.getAttribute("data-product-link");
      if (key && PRODUCT_URLS[key]) {
        link.setAttribute("href", PRODUCT_URLS[key]);
      }
    });
  }

  /* Effect 1: Magnetic Pill Buttons (Subtle Editorial Pull) */
  function bindMagneticButtons(root) {
    if (window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
    (root || document).querySelectorAll(".magnetic").forEach(function (btn) {
      if (btn.dataset.magneticBound) return;
      btn.dataset.magneticBound = "1";
      btn.addEventListener("mousemove", function (e) {
        var rect = btn.getBoundingClientRect();
        var dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
        var dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        btn.style.transform = "translate(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* Effect 2: Subtle Warm Spotlight Card Glow */
  function bindSpotlightCards(root) {
    if (window.matchMedia("(hover: none)").matches) return;
    (root || document).querySelectorAll(".spotlight-card").forEach(function (card) {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "1";
      card.addEventListener("mousemove", function (e) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--spot-x", e.clientX - rect.left + "px");
        card.style.setProperty("--spot-y", e.clientY - rect.top + "px");
        card.style.setProperty("--spot-opacity", "1");
      });
      card.addEventListener("mouseleave", function () {
        card.style.setProperty("--spot-opacity", "0");
      });
    });
  }

  /* Effect 3: Gentle 3D Tilt Cards */
  function bindTiltCards() {
    if (window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll(".tilt-card").forEach(function (card) {
      var baseRotate = card.classList.contains("poster-float-back")
        ? 4.2
        : card.classList.contains("poster-float-front")
        ? -3.2
        : 0;

      card.addEventListener("mousemove", function (e) {
        var rect = card.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width - 0.5;
        var py = (e.clientY - rect.top) / rect.height - 0.5;
        var rx = (-py * 5.5).toFixed(2);
        var ry = (px * 5.5).toFixed(2);
        card.style.transform =
          "perspective(900px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) rotate(" + baseRotate + "deg) translateY(-4px)";
      });

      card.addEventListener("mouseleave", function () {
        card.style.transform = baseRotate ? "rotate(" + baseRotate + "deg)" : "";
      });
    });
  }

  /* Effect 4: Silky IntersectionObserver Scroll Reveal */
  function initScrollReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* Effect 5 & 10: Minimalist Sticky Header + Floating Back-to-Top */
  function initScrollChrome() {
    var header = document.getElementById("siteHeader");
    var backToTop = document.getElementById("backToTop");

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-scrolled", y > 24);
      if (backToTop) backToTop.classList.toggle("is-visible", y > 460);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* Effect 7: Accessible Dropdown Menu + Mobile Drawer */
  function initNavigation() {
    var dropdown = document.getElementById("catalogDropdown");
    var trigger = dropdown ? dropdown.querySelector(".dropdown-trigger") : null;

    function setDropdown(open) {
      if (!dropdown || !trigger) return;
      dropdown.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
    }

    if (trigger) {
      trigger.addEventListener("click", function (e) {
        e.stopPropagation();
        setDropdown(!dropdown.classList.contains("is-open"));
      });
      dropdown.addEventListener("mouseenter", function () {
        if (window.matchMedia("(hover: hover)").matches) setDropdown(true);
      });
      dropdown.addEventListener("mouseleave", function () {
        if (window.matchMedia("(hover: hover)").matches) setDropdown(false);
      });
    }

    document.addEventListener("click", function (e) {
      if (dropdown && !dropdown.contains(e.target)) setDropdown(false);
    });

    /* Mobile drawer */
    var drawer = document.getElementById("mobileDrawer");
    var openBtn = document.getElementById("mobileMenuBtn");
    var closeBtn = document.getElementById("mobileCloseBtn");
    var backdrop = document.getElementById("mobileDrawerBackdrop");

    function setDrawer(open) {
      if (!drawer || !openBtn) return;
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      openBtn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("drawer-open", open);
    }

    if (openBtn) openBtn.addEventListener("click", function () { setDrawer(true); });
    if (closeBtn) closeBtn.addEventListener("click", function () { setDrawer(false); });
    if (backdrop) backdrop.addEventListener("click", function () { setDrawer(false); });
    if (drawer) {
      drawer.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () { setDrawer(false); });
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        setDropdown(false);
        setDrawer(false);
        closeArticleModal();
      }
    });
  }

  /* Effect 8: Subtle Editorial Custom Cursor */
  function initCustomCursor() {
    if (window.matchMedia("(hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)").matches) {
      return;
    }
    var dot = document.querySelector(".cursor-dot");
    var ring = document.querySelector(".cursor-ring");
    if (!dot || !ring) return;

    var mx = -100;
    var my = -100;
    var rx = -100;
    var ry = -100;
    var started = false;

    document.addEventListener("mousemove", function (e) {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = "translate3d(" + mx + "px, " + my + "px, 0)";
      if (!started) {
        started = true;
        rx = mx;
        ry = my;
        document.body.classList.add("has-custom-cursor");
      }
    });

    document.addEventListener("mouseleave", function () {
      document.body.classList.remove("has-custom-cursor");
    });

    document.addEventListener("mouseenter", function () {
      if (started) document.body.classList.add("has-custom-cursor");
    });

    document.addEventListener("mouseover", function (e) {
      var interactive = e.target.closest("a, button, .product-card, .poster-float");
      document.body.classList.toggle("cursor-hover", Boolean(interactive));
    });

    function animateRing() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = "translate3d(" + rx.toFixed(1) + "px, " + ry.toFixed(1) + "px, 0)";
      window.requestAnimationFrame(animateRing);
    }
    window.requestAnimationFrame(animateRing);
  }

  /* Effect 9: Smooth Scrolling with Sticky Header Offset */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        var href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        var target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        var offset = href === "#top" ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY - 76);
        window.scrollTo({ top: offset, behavior: "smooth" });
      });
    });
  }

  /* Global Event Delegation */
  function initEvents() {
    document.addEventListener("click", function (e) {
      var langBtn = e.target.closest("[data-lang-btn]");
      if (langBtn) {
        applyLanguage(langBtn.getAttribute("data-lang-btn"));
        return;
      }

      var openBtn = e.target.closest("[data-open-article]");
      if (openBtn) {
        openArticleModal(openBtn.getAttribute("data-open-article"));
        return;
      }
    });

    var modalClose = document.getElementById("articleModalClose");
    var modalBackdrop = document.getElementById("articleModalBackdrop");
    if (modalClose) modalClose.addEventListener("click", closeArticleModal);
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeArticleModal);
  }

  /* Boot */
  bindProductUrls();
  initEvents();
  applyLanguage(currentLang);
  initNavigation();
  initScrollReveal();
  initScrollChrome();
  initSmoothScroll();
  bindMagneticButtons();
  bindSpotlightCards();
  bindTiltCards();
  initCustomCursor();
})();
