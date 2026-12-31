/* ==========================================================================
   Susan School v6 — Clean Editorial Interactivity & Bilingual Engine
   - Default EN with EN | ID toggle + automatic social ad poster swap
   - Studio Product Spotlight switcher (Milo / Happy Garden)
   - Full articles.js Daily Parenting Library + Reader Modal
   - Accessible sticky header, dropdown, mobile drawer, scroll reveal, back-to-top
   - Refined editorial transitions only
   ========================================================================== */
(function () {
  "use strict";

  var BOOKS_DATA = {
    milo: {
      url: "https://lynk.id/susan_school/j3yjdjl6pkxy",
      posterEn: "assets/poster-milo.jpg",
      posterId: "assets/poster-milo-id.jpg",
      altEn: "Milo's Family Picnic Day — Official Book Poster",
      altId: "Hari Piknik Keluarga Milo — Poster Resmi Buku"
    },
    garden: {
      url: "https://lynk.id/susan_school/7271j1jg876r",
      posterEn: "assets/poster-garden.jpg",
      posterId: "assets/poster-garden-id.jpg",
      altEn: "Trace & Color: Happy Garden Adventure — Official Book Poster",
      altId: "Ayo Mewarnai & Menarik Garis: Petualangan Kebun Ceria — Poster Resmi Buku"
    }
  };

  var I18N = {
    en: {
      pageTitle: "Susan School — Early Childhood Storybooks & Activity Books",
      a11y: { skip: "Skip to main content" },
      brand: { sub: "EARLY CHILDHOOD PRESS" },
      announcement: {
        text: "FREE DIGITAL EDITIONS ON LYNK.ID · ENGLISH PAPERBACKS PREPARING FOR AMAZON KDP",
        link: "Visit Store →"
      },
      nav: {
        catalog: "Catalog",
        library: "Library",
        about: "About",
        contact: "Contact",
        cta: "Explore Free Books",
        dropdown: {
          allKicker: "COLLECTION",
          allTitle: "All Books & Editions",
          idKicker: "INDONESIAN EDITION · FREE",
          idTitle: "Lynk.id Digital Store ↗",
          enKicker: "ENGLISH EDITION · KDP",
          enTitle: "Amazon KDP (Coming Soon)"
        }
      },
      common: {
        freeBadge: "LYNK.ID (ID) · FREE",
        kdpSoon: "Amazon KDP (EN) · Paid Soon",
        top: "Top",
        readArticle: "Read Full Article",
        readShort: "Read Article →",
        todayBadge: "TODAY'S PARENTING READ",
        editorNoteLabel: "EDITORIAL NOTE",
        editorNoteQuote:
          "Small, unhurried moments with a picture book and crayons build warmer memories than any screen ever could.",
        articlesCountSingular: "1 article archived",
        articlesCountPlural: "{n} articles archived"
      },
      hero: {
        kicker: "CURATED FOR PARENTS · AGES 3–6",
        display: "STORIES<br />THAT SPARK<br /><em>JOYFUL</em> MINDS",
        scrollCue: "Explore Editions",
        posterBadge: "FREE ON LYNK.ID · 01 & 02",
        noteKicker: "EDITION 2026 · BILINGUAL PRESS",
        subhead: "Thoughtful books for parents who value <em>warmth</em>.",
        lead:
          "Heartwarming storybooks and playful activity books designed to nurture curiosity, fine-motor confidence, and calm, screen-free family rituals.",
        primaryCta: "Download Free on Lynk.id",
        secondaryCta: "Read Today's Parenting Note →"
      },
      pillars: {
        p1Title: "SCREEN-FREE FAMILY RITUALS",
        p1Desc: "Warm illustrated stories & printable creative play",
        p2Title: "CRAFTED FOR AGES 3–6",
        p2Desc: "Early reading, line tracing, drawing & coloring",
        p3Title: "FREE DIGITAL · KDP UPCOMING",
        p3Desc: "Instant Rp0 download on Lynk.id · Amazon KDP in preparation"
      },
      catalog: {
        kicker: "CURATED COLLECTION",
        title: "Studio <em>Editions</em> for Home",
        miloShort: "Milo's Family Picnic",
        gardenShort: "Happy Garden Adventure",
        visitStore: "All Lynk.id Releases",
        allLabel: "COMPLETE CATALOG · AVAILABLE NOW"
      },
      editions: {
        lynkKicker: "INDONESIAN DIGITAL · LYNK.ID",
        lynkPrice: "FREE / Rp0",
        lynkNote: "Instant PDF download · Ready to print at home",
        kdpKicker: "ENGLISH EDITION · AMAZON KDP",
        kdpPrice: "Paid Global Edition",
        kdpNote: "Paid English paperback & Kindle edition preparing for Amazon KDP"
      },
      books: {
        milo: {
          meta: "EDITION 01 · STORYBOOK + ACTIVITIES",
          cardMeta: "STORYBOOK + ACTIVITIES · AGES 4–6",
          title: "Milo's Family Picnic Day",
          desc:
            "A heartwarming illustrated family story paired with gentle hands-on activities—designed to spark joyful read-aloud conversations and cozy screen-free weekends.",
          shortDesc:
            "A sunny family picnic story paired with playful coloring and drawing pages that turn storytime into warm family bonding.",
          pill1: "AGES 4–6",
          pill2: "STORYBOOK + ACTIVITIES",
          pill3: "PRINTABLE PDF",
          pill4: "SCREEN-FREE",
          ben1Title: "Warm Read-Aloud Story",
          ben1Sub: "Gentle family values & early vocabulary",
          ben2Title: "Creative Play Pages",
          ben2Sub: "Coloring & guided drawing prompts",
          cta: "Get Free on Lynk.id"
        },
        garden: {
          meta: "EDITION 02 · ACTIVITY BOOK",
          cardMeta: "ACTIVITY BOOK · AGES 3–5",
          title: "Trace & Color: Happy Garden Adventure",
          desc:
            "A cheerful garden-themed activity book with big friendly illustrations, gentle line-tracing paths, and coloring pages that build confident early pencil control.",
          shortDesc:
            "Cheerful garden paths, big friendly shapes, and gentle line-tracing exercises built to strengthen pencil control and creative joy.",
          pill1: "AGES 3–5",
          pill2: "ACTIVITY BOOK",
          pill3: "LINE TRACING & COLORING",
          pill4: "PRINTABLE PDF",
          ben1Title: "Fine-Motor Confidence",
          ben1Sub: "Gentle tracing lines sized for small hands",
          ben2Title: "Joyful Garden Scenes",
          ben2Sub: "Friendly nature art ready for crayons",
          cta: "Get Free on Lynk.id"
        },
        pancakeLucu: {
          cardMeta: "PICTURE STORYBOOK · AGES 3–4",
          title: "The Wiggly-Waggly Pancakes",
          shortDesc:
            "Tavi wants a moon-shaped pancake, but the one that comes out of Dad's pan is an odd shape. Join Tavi and Pom's family for a breakfast full of laughter.",
          badge: "LYNK.ID (ID) · Rp9.000",
          edition: "14-page PDF e-book · Indonesian edition only",
          cta: "Buy on Lynk.id"
        },
        kausKaki: {
          cardMeta: "PICTURE STORYBOOK · AGES 3–4",
          title: "Where Is Pom's Other Sock?",
          shortDesc:
            "Pom is looking everywhere for the yellow sock. Invite your little one to join the search and guess where the sock is hiding.",
          badge: "LYNK.ID (ID) · Rp9.000",
          edition: "14-page PDF e-book · Indonesian edition only",
          cta: "Buy on Lynk.id"
        }
      },
      craft: {
        c1Title: "Gentle Storytelling",
        c1Desc: "Warm, reassuring narratives crafted for bedtime reading and meaningful parent-child talks.",
        c2Title: "Fine-Motor Play",
        c2Desc: "Thoughtful line tracing, drawing, and coloring spaces sized for small hands ages 3–6.",
        c3Title: "Global Bilingual Vision",
        c3Desc: "Free Indonesian digital editions on Lynk.id today, with English editions preparing for Amazon KDP."
      },
      library: {
        kicker: "DAILY PARENTING JOURNAL",
        title: "The Parenting <em>Library</em>",
        intro:
          "Fresh, practical early childhood notes published daily—built to inspire calm, joyful learning habits at home.",
        archiveLabel: "LIBRARY ARCHIVE"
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
        desc:
          "Questions about our books, printable editions, school collaborations, or upcoming releases? Reach our official contact person directly on WhatsApp.",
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
      a11y: { skip: "Lompat ke konten utama" },
      brand: { sub: "PENERBIT ANAK USIA DINI" },
      announcement: {
        text: "EDISI DIGITAL GRATIS DI LYNK.ID · EDISI INGGRIS DALAM PERSIAPAN UNTUK AMAZON KDP",
        link: "Kunjungi Toko →"
      },
      nav: {
        catalog: "Katalog",
        library: "Perpustakaan",
        about: "Tentang",
        contact: "Kontak",
        cta: "Lihat Buku Gratis",
        dropdown: {
          allKicker: "KOLEKSI",
          allTitle: "Semua Buku & Edisi",
          idKicker: "EDISI INDONESIA · GRATIS",
          idTitle: "Toko Digital Lynk.id ↗",
          enKicker: "EDISI INGGRIS · KDP",
          enTitle: "Amazon KDP (Segera Hadir)"
        }
      },
      common: {
        freeBadge: "LYNK.ID (ID) · GRATIS",
        kdpSoon: "Amazon KDP (EN) · Berbayar Segera",
        top: "Atas",
        readArticle: "Baca Artikel Lengkap",
        readShort: "Baca Artikel →",
        todayBadge: "BACAAN PARENTING HARI INI",
        editorNoteLabel: "CATATAN REDAKSI",
        editorNoteQuote:
          "Momen hangat tanpa terburu-buru bersama buku cerita dan krayon menciptakan kenangan yang jauh lebih indah dari layar gawai.",
        articlesCountSingular: "1 artikel tersimpan",
        articlesCountPlural: "{n} artikel tersimpan"
      },
      hero: {
        kicker: "KHUSUS UNTUK ORANG TUA · USIA 3–6 TAHUN",
        display: "CERITA<br />YANG MENUMBUHKAN<br /><em>KECERIAAN</em>",
        scrollCue: "Lihat Koleksi",
        posterBadge: "GRATIS DI LYNK.ID · 01 & 02",
        noteKicker: "EDISI 2026 · PENERBIT BILINGUAL",
        subhead: "Buku pilihan untuk orang tua yang menghargai <em>kehangatan</em>.",
        lead:
          "Buku cerita hangat dan buku aktivitas kreatif untuk menumbuhkan rasa ingin tahu, motorik halus, dan momen kebersamaan keluarga bebas gadget.",
        primaryCta: "Unduh Gratis di Lynk.id",
        secondaryCta: "Baca Catatan Parenting Hari Ini →"
      },
      pillars: {
        p1Title: "KEBERSAMAAN BEBAS GADGET",
        p1Desc: "Cerita bergambar hangat & aktivitas cetak di rumah",
        p2Title: "DIRANCANG USIA 3–6 TAHUN",
        p2Desc: "Literasi dini, menarik garis, menggambar & mewarnai",
        p3Title: "DIGITAL GRATIS · KDP SEGERA",
        p3Desc: "Unduh langsung Rp0 di Lynk.id · Edisi Inggris ke Amazon KDP"
      },
      catalog: {
        kicker: "KOLEKSI PILIHAN",
        title: "Edisi <em>Studio</em> untuk Keluarga",
        miloShort: "Hari Piknik Keluarga Milo",
        gardenShort: "Petualangan Kebun Ceria",
        visitStore: "Semua Rilis Lynk.id",
        allLabel: "KATALOG LENGKAP · TERSEDIA SEKARANG"
      },
      editions: {
        lynkKicker: "DIGITAL INDONESIA · LYNK.ID",
        lynkPrice: "GRATIS / Rp0",
        lynkNote: "Unduh PDF langsung · Siap cetak di rumah",
        kdpKicker: "EDISI INGGRIS · AMAZON KDP",
        kdpPrice: "Edisi Global Berbayar",
        kdpNote: "Edisi berbayar bahasa Inggris (Paperback & Kindle) sedang disiapkan di Amazon KDP"
      },
      books: {
        milo: {
          meta: "EDISI 01 · BUKU CERITA + AKTIVITAS",
          cardMeta: "BUKU CERITA + AKTIVITAS · USIA 4–6 TAHUN",
          title: "Hari Piknik Keluarga Milo",
          desc:
            "Kisah piknik keluarga yang hangat dipadukan dengan halaman aktivitas lembut—dirancang untuk menghidupkan obrolan seru dan akhir pekan bebas gadget.",
          shortDesc:
            "Kisah piknik keluarga yang ceria lengkap dengan halaman mewarnai dan menggambar untuk mempererat kebersamaan keluarga.",
          pill1: "USIA 4–6 TAHUN",
          pill2: "BUKU CERITA + AKTIVITAS",
          pill3: "PDF SIAP CETAK",
          pill4: "BEBAS GADGET",
          ben1Title: "Cerita Hangat Dibaca Bersama",
          ben1Sub: "Nilai keluarga lembut & kosakata dini",
          ben2Title: "Halaman Bermain Kreatif",
          ben2Sub: "Aktivitas mewarnai & menggambar terarah",
          cta: "Unduh Gratis di Lynk.id"
        },
        garden: {
          meta: "EDISI 02 · BUKU AKTIVITAS",
          cardMeta: "BUKU AKTIVITAS · USIA 3–5 TAHUN",
          title: "Ayo Mewarnai & Menarik Garis: Petualangan Kebun Ceria",
          desc:
            "Buku aktivitas bertema kebun ceria dengan ilustrasi ramah anak, jalur menarik garis yang lembut, dan halaman mewarnai untuk melatih kontrol pensil si kecil.",
          shortDesc:
            "Jalur kebun yang ceria, bentuk besar yang ramah anak, dan latihan menarik garis untuk melatih motorik halus dengan gembira.",
          pill1: "USIA 3–5 TAHUN",
          pill2: "BUKU AKTIVITAS",
          pill3: "MENARIK GARIS & MEWARNAI",
          pill4: "PDF SIAP CETAK",
          ben1Title: "Percaya Diri Motorik Halus",
          ben1Sub: "Garis latihan lembut untuk tangan kecil",
          ben2Title: "Ilustrasi Kebun yang Ceria",
          ben2Sub: "Gambar alam ramah anak siap diwarnai",
          cta: "Unduh Gratis di Lynk.id"
        },
        pancakeLucu: {
          cardMeta: "BUKU CERITA BERGAMBAR · USIA 3–4 TAHUN",
          title: "Pancake Lucu di Pagi Hari",
          shortDesc:
            "Tavi ingin pancake berbentuk bulan, tetapi yang keluar dari wajan Papa justru berbentuk aneh. Ikuti sarapan keluarga Tavi dan Pom yang penuh tawa.",
          badge: "LYNK.ID (ID) · Rp9.000",
          edition: "E-book PDF 14 halaman · Edisi bahasa Indonesia saja",
          cta: "Beli di Lynk.id"
        },
        kausKaki: {
          cardMeta: "BUKU CERITA BERGAMBAR · USIA 3–4 TAHUN",
          title: "Ke Mana Kaus Kaki Pom?",
          shortDesc:
            "Pom mencari kaus kaki kuningnya ke mana-mana. Ajak si kecil ikut mencari dan menebak di mana kaus kaki itu bersembunyi.",
          badge: "LYNK.ID (ID) · Rp9.000",
          edition: "E-book PDF 14 halaman · Edisi bahasa Indonesia saja",
          cta: "Beli di Lynk.id"
        }
      },
      craft: {
        c1Title: "Cerita yang Lembut",
        c1Desc: "Narasi hangat dan menenangkan untuk waktu membaca sebelum tidur dan obrolan penuh makna.",
        c2Title: "Latihan Motorik Halus",
        c2Desc: "Ruang menarik garis, menggambar, dan mewarnai yang pas untuk tangan anak usia 3–6 tahun.",
        c3Title: "Visi Bilingual Global",
        c3Desc: "Edisi digital Indonesia gratis di Lynk.id hari ini, dengan edisi Inggris dalam persiapan menuju Amazon KDP."
      },
      library: {
        kicker: "JURNAL PARENTING HARIAN",
        title: "Perpustakaan <em>Parenting</em>",
        intro:
          "Catatan praktis pendidikan anak usia dini yang terbit setiap hari—mendukung kebiasaan belajar yang hangat dan ceria di rumah.",
        archiveLabel: "ARSIP PERPUSTAKAAN"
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
        desc:
          "Ada pertanyaan seputar buku kami, edisi cetak, kerja sama sekolah, atau rilis terbaru? Hubungi contact person resmi kami langsung melalui WhatsApp.",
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
  var currentLang = "en";
  var activeBookKey = "milo";
  var activeArticleId = null;

  function lookup(obj, path) {
    if (!path) return null;
    var parts = path.split(".");
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null || typeof cur !== "object") return null;
      cur = cur[parts[i]];
    }
    return typeof cur === "string" ? cur : null;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(isoDate, lang) {
    try {
      var d = new Date(isoDate + "T00:00:00");
      if (isNaN(d.getTime())) return isoDate;
      return d.toLocaleDateString(lang === "id" ? "id-ID" : "en-US", {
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

  /* Update Studio Product Spotlight for Active Book + Current Language */
  function renderBookSpotlight(bookKey) {
    activeBookKey = BOOKS_DATA[bookKey] ? bookKey : "milo";
    var data = BOOKS_DATA[activeBookKey];
    var copy = I18N[currentLang].books[activeBookKey];

    var img = document.getElementById("spotlightPosterImg");
    if (img) {
      img.setAttribute("data-src-en", data.posterEn);
      img.setAttribute("data-src-id", data.posterId);
      img.setAttribute("src", currentLang === "id" ? data.posterId : data.posterEn);
      img.setAttribute("alt", currentLang === "id" ? data.altId : data.altEn);
    }

    var map = {
      spotlightMeta: copy.meta,
      spotlightTitle: copy.title,
      spotlightDesc: copy.desc,
      spotlightBen1Title: copy.ben1Title,
      spotlightBen1Sub: copy.ben1Sub,
      spotlightBen2Title: copy.ben2Title,
      spotlightBen2Sub: copy.ben2Sub,
      spotlightCtaText: copy.cta
    };

    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = map[id];
    });

    var pillsWrap = document.getElementById("spotlightPills");
    if (pillsWrap) {
      pillsWrap.innerHTML = [copy.pill1, copy.pill2, copy.pill3, copy.pill4]
        .map(function (p) {
          return '<span class="feature-pill">' + escapeHtml(p) + "</span>";
        })
        .join("");
    }

    var ctaLink = document.getElementById("spotlightCtaLink");
    if (ctaLink) {
      ctaLink.setAttribute("href", data.url);
    }

    document.querySelectorAll("[data-book-tab]").forEach(function (btn) {
      var isActive = btn.getAttribute("data-book-tab") === activeBookKey;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });
  }

  /* Apply Language Across Entire Site */
  function applyLanguage(lang) {
    currentLang = lang === "id" ? "id" : "en";
    document.documentElement.lang = currentLang;
    document.documentElement.setAttribute("data-lang", currentLang);
    try {
      localStorage.setItem("susan-school-lang", currentLang);
    } catch (e) {
      /* ignore storage errors */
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

    /* Swap all bilingual social media ad posters */
    document.querySelectorAll("img[data-src-en][data-src-id]").forEach(function (img) {
      var target = currentLang === "id" ? img.getAttribute("data-src-id") : img.getAttribute("data-src-en");
      if (target && img.getAttribute("src") !== target) {
        img.setAttribute("src", target);
      }
    });

    /* Sync EN | ID toggle buttons */
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      var isActive = btn.getAttribute("data-lang-btn") === currentLang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    renderBookSpotlight(activeBookKey);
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
    var common = I18N[currentLang].common;

    if (archiveCount) {
      archiveCount.textContent =
        articles.length === 1
          ? common.articlesCountSingular
          : common.articlesCountPlural.replace("{n}", String(articles.length));
    }

    if (!articles.length) {
      featuredMount.innerHTML = "";
      archiveMount.innerHTML = "";
      return;
    }

    var latest = articles[0];
    featuredMount.innerHTML =
      '<article class="featured-article-card">' +
        '<div>' +
          '<div class="featured-kicker-row">' +
            '<span class="today-badge">' + escapeHtml(common.todayBadge) + "</span>" +
            '<span class="article-meta-inline">' +
              escapeHtml(latest.category[currentLang] || latest.category.en) +
              " · " +
              escapeHtml(formatDate(latest.date, currentLang)) +
              " · " +
              escapeHtml(latest.readTime[currentLang] || latest.readTime.en) +
            "</span>" +
          "</div>" +
          '<h3 class="featured-article-title">' + escapeHtml(latest.title[currentLang] || latest.title.en) + "</h3>" +
          '<p class="featured-article-summary">' + escapeHtml(latest.summary[currentLang] || latest.summary.en) + "</p>" +
          '<button type="button" class="btn btn-dark" data-open-article="' + escapeHtml(latest.id) + '">' +
            escapeHtml(common.readArticle) + " →" +
          "</button>" +
        "</div>" +
        '<div class="featured-editorial-box">' +
          '<p class="featured-editorial-label">' + escapeHtml(common.editorNoteLabel) + "</p>" +
          '<p class="featured-editorial-quote">“' + escapeHtml(common.editorNoteQuote) + '”</p>' +
        "</div>" +
      "</article>";

    archiveMount.innerHTML = articles
      .map(function (art) {
        return (
          '<article class="archive-card">' +
            "<div>" +
              '<p class="archive-card-meta">' +
                escapeHtml(art.category[currentLang] || art.category.en) +
                " · " +
                escapeHtml(formatDate(art.date, currentLang)) +
              "</p>" +
              '<h4 class="archive-card-title">' + escapeHtml(art.title[currentLang] || art.title.en) + "</h4>" +
              '<p class="archive-card-summary">' + escapeHtml(art.summary[currentLang] || art.summary.en) + "</p>" +
            "</div>" +
            '<button type="button" class="archive-read-btn" data-open-article="' + escapeHtml(art.id) + '">' +
              escapeHtml(common.readShort) +
            "</button>" +
          "</article>"
        );
      })
      .join("");
  }

  /* Article Reader Modal */
  function renderModalContent(articleId) {
    var articles = getSortedArticles();
    var art = null;
    for (var i = 0; i < articles.length; i++) {
      if (articles[i].id === articleId) {
        art = articles[i];
        break;
      }
    }
    if (!art) return false;

    var catEl = document.getElementById("modalArticleCategory");
    var dateEl = document.getElementById("modalArticleDate");
    var readEl = document.getElementById("modalArticleReadTime");
    var titleEl = document.getElementById("modalArticleTitle");
    var sumEl = document.getElementById("modalArticleSummary");
    var bodyEl = document.getElementById("modalArticleContent");

    if (catEl) catEl.textContent = art.category[currentLang] || art.category.en;
    if (dateEl) dateEl.textContent = formatDate(art.date, currentLang);
    if (readEl) readEl.textContent = art.readTime[currentLang] || art.readTime.en;
    if (titleEl) titleEl.textContent = art.title[currentLang] || art.title.en;
    if (sumEl) sumEl.textContent = art.summary[currentLang] || art.summary.en;

    if (bodyEl) {
      var blocks = (art.body && (art.body[currentLang] || art.body.en)) || [];
      bodyEl.innerHTML = blocks
        .map(function (b) {
          if (b.type === "h") return "<h3>" + escapeHtml(b.text) + "</h3>";
          if (b.type === "tip") return '<div class="modal-tip">' + escapeHtml(b.text) + "</div>";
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
          return "<p>" + escapeHtml(b.text) + "</p>";
        })
        .join("");
    }
    return true;
  }

  function openArticleModal(articleId) {
    var modal = document.getElementById("articleModal");
    if (!modal || !renderModalContent(articleId)) return;
    activeArticleId = articleId;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    var closeBtn = document.getElementById("modalCloseBtn");
    if (closeBtn) closeBtn.focus();
  }

  function closeArticleModal() {
    var modal = document.getElementById("articleModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    activeArticleId = null;
    document.body.classList.remove("modal-open");
  }

  /* Initialization */
  document.addEventListener("DOMContentLoaded", function () {
    /* Language Switcher */
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang-btn"));
      });
    });

    /* Product Spotlight Tabs */
    document.querySelectorAll("[data-book-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        renderBookSpotlight(btn.getAttribute("data-book-tab"));
      });
    });

    /* Delegated Article Open Click */
    document.addEventListener("click", function (e) {
      var trigger = e.target.closest("[data-open-article]");
      if (trigger) {
        openArticleModal(trigger.getAttribute("data-open-article"));
      }
    });

    var closeBtn = document.getElementById("modalCloseBtn");
    var backdrop = document.getElementById("modalBackdrop");
    if (closeBtn) closeBtn.addEventListener("click", closeArticleModal);
    if (backdrop) backdrop.addEventListener("click", closeArticleModal);

    /* Accessible Catalog Dropdown */
    var dropdown = document.getElementById("catalogDropdown");
    var dropdownBtn = document.getElementById("catalogDropdownBtn");
    if (dropdown && dropdownBtn) {
      dropdownBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        var isOpen = dropdown.classList.toggle("is-open");
        dropdownBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
      document.addEventListener("click", function (e) {
        if (!dropdown.contains(e.target)) {
          dropdown.classList.remove("is-open");
          dropdownBtn.setAttribute("aria-expanded", "false");
        }
      });
      dropdown.querySelectorAll(".dropdown-item").forEach(function (item) {
        item.addEventListener("click", function () {
          dropdown.classList.remove("is-open");
          dropdownBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    /* Mobile Navigation Drawer */
    var mobileBtn = document.getElementById("mobileMenuBtn");
    var mobileDrawer = document.getElementById("mobileDrawer");
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", function () {
        var nextHidden = !mobileDrawer.hidden;
        mobileDrawer.hidden = nextHidden;
        mobileBtn.setAttribute("aria-expanded", nextHidden ? "false" : "true");
      });
      mobileDrawer.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          mobileDrawer.hidden = true;
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    /* Escape Key Closes Modal & Dropdown */
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeArticleModal();
        if (dropdown && dropdownBtn) {
          dropdown.classList.remove("is-open");
          dropdownBtn.setAttribute("aria-expanded", "false");
        }
      }
    });

    /* Sticky Header & Back-to-Top Visibility */
    var header = document.getElementById("siteHeader");
    var backToTop = document.getElementById("backToTop");
    function onScroll() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle("is-scrolled", y > 16);
      if (backToTop) backToTop.classList.toggle("is-visible", y > 500);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    /* Subtle Scroll Reveal (with viewport-pass fallback so no section is ever left hidden) */
    var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    function revealVisible() {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      revealEls.forEach(function (el) {
        if (el.classList.contains("is-visible")) return;
        var rect = el.getBoundingClientRect();
        if (rect.top <= vh + 60) {
          el.classList.add("is-visible");
        }
      });
    }
    if ("IntersectionObserver" in window && revealEls.length) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: "60px 0px 60px 0px" }
      );
      revealEls.forEach(function (el) {
        io.observe(el);
      });
      window.addEventListener("scroll", revealVisible, { passive: true });
      revealVisible();
    } else {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }

    /* Default to English (EN) on first load */
    applyLanguage("en");
  });
})();
