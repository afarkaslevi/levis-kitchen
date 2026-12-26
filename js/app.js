/* ==========================================================================
   Levi's kitchen — Client Application Logic (Vanilla JS)
   - Hash routing (#about, #<category>, #seasonal/<season>, #all, #recipe/<id>)
   - Bilingual toggle (EN / HU) persisted in localStorage
   - Light / Dark theme toggle persisted in localStorage
   - Seasonal sub-filter (All / Spring / Summer / Autumn / Winter)
   - Interactive serving scaler & ingredient / step check-off
   ========================================================================== */

(function () {
  "use strict";

  var DATA = window.LEVIS_KITCHEN_DATA;
  var STORAGE_LANG_KEY = "levis_kitchen_lang";
  var STORAGE_THEME_KEY = "levis_kitchen_theme";
  var VALID_SEASONS = ["all", "spring", "summer", "autumn", "winter"];

  var state = {
    lang: getInitialLang(),
    theme: getInitialTheme(),
    view: "about", // 'about' | 'category' | 'recipe' | 'search'
    activeCategory: "wraps", // category id or 'all'
    activeSeason: "all", // 'all' | 'spring' | 'summer' | 'autumn' | 'winter'
    activeRecipeId: null,
    lastCategoryBeforeRecipe: "wraps",
    searchQuery: "",
    hashBeforeSearch: "#about",
    servingsMap: {}, // recipeId -> servings number
    checkedIngredients: {}, // recipeId:idx -> bool
    completedSteps: {} // recipeId:secIdx:stepIdx -> bool
  };

  var els = {
    main: document.getElementById("app-main"),
    menuTabs: document.getElementById("category-menu-tabs"),
    langBtnEn: document.getElementById("lang-btn-en"),
    langBtnHu: document.getElementById("lang-btn-hu"),
    themeBtn: document.getElementById("theme-toggle-btn"),
    footerTagline: document.getElementById("footer-tagline"),
    searchInput: document.getElementById("recipe-search-input"),
    searchClear: document.getElementById("recipe-search-clear")
  };

  function getInitialLang() {
    try {
      var saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === "hu" || saved === "en") return saved;
    } catch (e) {}
    return "en";
  }

  function getInitialTheme() {
    var attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
    return "light";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function padTwo(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function normalizeText(str) {
    var s = String(str || "").toLowerCase();
    if (typeof s.normalize === "function") {
      s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }
    return s;
  }

  function searchRecipes(rawQuery) {
    var trimmed = String(rawQuery || "").trim();
    if (!trimmed) return [];

    var fullNorm = normalizeText(trimmed);
    var tokens = fullNorm.split(/[\s,;]+/).filter(Boolean);
    if (!tokens.length) return [];

    var activeLang = state.lang;
    var otherLang = activeLang === "en" ? "hu" : "en";
    var results = [];

    for (var i = 0; i < DATA.recipes.length; i++) {
      var rec = DATA.recipes[i];
      var copy = rec[activeLang];
      var otherCopy = rec[otherLang];
      var catObj = findCategory(rec.category);
      var catActive = catObj ? normalizeText(catObj[activeLang].name) : "";
      var catOther = catObj ? normalizeText(catObj[otherLang].name) : "";

      var titleActive = normalizeText(copy.title);
      var titleOther = normalizeText(otherCopy.title);
      var excerptActive = normalizeText(copy.excerpt);
      var highlightsActive = normalizeText((copy.highlights || []).join(" "));

      var ingActiveNorms = [];
      var ingOtherNorms = [];
      for (var k = 0; k < copy.ingredients.length; k++) {
        ingActiveNorms.push(normalizeText(copy.ingredients[k].name));
      }
      for (var m = 0; m < otherCopy.ingredients.length; m++) {
        ingOtherNorms.push(normalizeText(otherCopy.ingredients[m].name));
      }

      var corpus =
        titleActive +
        " " +
        titleOther +
        " " +
        excerptActive +
        " " +
        highlightsActive +
        " " +
        catActive +
        " " +
        catOther +
        " " +
        ingActiveNorms.join(" ") +
        " " +
        ingOtherNorms.join(" ");

      var allMatched = true;
      for (var tIdx = 0; tIdx < tokens.length; tIdx++) {
        if (corpus.indexOf(tokens[tIdx]) === -1) {
          allMatched = false;
          break;
        }
      }
      if (!allMatched) continue;

      var score = 0;
      if (titleActive.indexOf(fullNorm) !== -1) score += 100;
      else if (titleOther.indexOf(fullNorm) !== -1) score += 60;

      var matchedIngredients = [];
      for (var ti = 0; ti < tokens.length; ti++) {
        var tok = tokens[ti];
        if (titleActive.indexOf(tok) !== -1) score += 32;
        else if (titleOther.indexOf(tok) !== -1) score += 18;
        if (catActive.indexOf(tok) !== -1 || catOther.indexOf(tok) !== -1) score += 10;
        if (excerptActive.indexOf(tok) !== -1 || highlightsActive.indexOf(tok) !== -1) score += 8;
      }

      for (var ii = 0; ii < copy.ingredients.length; ii++) {
        var ingNorm = ingActiveNorms[ii];
        var otherIngNorm = ii < ingOtherNorms.length ? ingOtherNorms[ii] : "";
        var ingHit = false;
        for (var tk = 0; tk < tokens.length; tk++) {
          if (ingNorm.indexOf(tokens[tk]) !== -1) {
            score += 22;
            ingHit = true;
          } else if (otherIngNorm && otherIngNorm.indexOf(tokens[tk]) !== -1) {
            score += 15;
            ingHit = true;
          }
        }
        if (ingHit && matchedIngredients.length < 3) {
          matchedIngredients.push(copy.ingredients[ii].name);
        }
      }

      results.push({
        recipe: rec,
        score: score,
        matchedIngredients: matchedIngredients
      });
    }

    results.sort(function (a, b) {
      return b.score - a.score;
    });
    return results;
  }

  /* ------------------------------------------------------------------------
     SVG Helpers: 5 Stars, 3 Dollar Signs, Clock & Theme Icons
     ------------------------------------------------------------------------ */
  function renderFiveStars(score, labelPrefix) {
    var html = '<span class="rating-stars" role="img" aria-label="' + escapeHtml(labelPrefix + ": " + score + " / 5") + '">';
    for (var i = 1; i <= 5; i++) {
      var filled = i <= score;
      html +=
        '<svg class="star-icon ' +
        (filled ? "is-filled" : "is-empty") +
        '" viewBox="0 0 20 20" aria-hidden="true">' +
        '<path fill="currentColor" d="M10 1.6l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.22l-4.94 2.59.94-5.5-4-3.9 5.53-.8L10 1.6z"/>' +
        "</svg>";
    }
    html += "</span>";
    return html;
  }

  function renderThreeDollars(cost, labelPrefix) {
    var html = '<span class="rating-dollars" role="img" aria-label="' + escapeHtml(labelPrefix + ": " + cost + " / 3") + '">';
    for (var i = 1; i <= 3; i++) {
      var active = i <= cost;
      html += '<span class="dollar-sign ' + (active ? "is-active" : "is-inactive") + '" aria-hidden="true">$</span>';
    }
    html += "</span>";
    return html;
  }

  function renderClockIcon() {
    return (
      '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
      '<circle cx="10" cy="10" r="7.5"></circle>' +
      '<path stroke-linecap="round" stroke-linejoin="round" d="M10 5.8V10l2.8 1.8"></path>' +
      "</svg>"
    );
  }

  function renderThemeIcon(theme) {
    if (theme === "dark") {
      return (
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<circle cx="12" cy="12" r="4.5"></circle>' +
        '<path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"></path>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"></path>' +
      "</svg>"
    );
  }

  function formatQuantity(qty, ratio) {
    var scaled = qty * ratio;
    var rounded = Math.round(scaled * 100) / 100;
    if (Math.abs(rounded - 0.25) < 0.01) return "¼";
    if (Math.abs(rounded - 0.5) < 0.01) return "½";
    if (Math.abs(rounded - 0.75) < 0.01) return "¾";
    if (Math.abs(rounded - 1.5) < 0.01) return "1.5";
    if (Math.abs(rounded - 2.5) < 0.01) return "2.5";
    if (Number.isInteger(rounded)) return String(rounded);
    return String(Math.round(rounded * 10) / 10);
  }

  /* ------------------------------------------------------------------------
     Routing
     ------------------------------------------------------------------------ */
  function parseHash() {
    var raw = (window.location.hash || "").replace(/^#/, "").trim();

    if (raw === "search") {
      if (state.searchQuery.trim()) {
        state.view = "search";
        state.activeRecipeId = null;
        return;
      }
      state.view = "about";
      state.activeRecipeId = null;
      return;
    }

    if (raw.indexOf("recipe/") === 0) {
      var recId = raw.slice("recipe/".length);
      var found = findRecipe(recId);
      if (found) {
        state.view = "recipe";
        state.activeRecipeId = found.id;
        return;
      }
    }

    // Navigating to About or any Category clears active search query
    state.searchQuery = "";

    if (!raw || raw === "about") {
      state.view = "about";
      state.activeRecipeId = null;
      return;
    }

    if (raw.indexOf("seasonal/") === 0) {
      var subSeason = raw.slice("seasonal/".length);
      state.view = "category";
      state.activeCategory = "seasonal";
      state.activeSeason = VALID_SEASONS.indexOf(subSeason) !== -1 ? subSeason : "all";
      state.lastCategoryBeforeRecipe = "seasonal";
      state.activeRecipeId = null;
      return;
    }

    if (raw === "all") {
      state.view = "category";
      state.activeCategory = "all";
      state.lastCategoryBeforeRecipe = "all";
      state.activeRecipeId = null;
      return;
    }

    var cat = findCategory(raw);
    if (cat) {
      state.view = "category";
      state.activeCategory = cat.id;
      if (cat.id === "seasonal") {
        state.activeSeason = "all";
      }
      state.lastCategoryBeforeRecipe = cat.id;
      state.activeRecipeId = null;
      return;
    }

    state.view = "about";
    state.activeRecipeId = null;
  }

  function findCategory(id) {
    for (var i = 0; i < DATA.categories.length; i++) {
      if (DATA.categories[i].id === id) return DATA.categories[i];
    }
    return null;
  }

  function findRecipe(id) {
    for (var i = 0; i < DATA.recipes.length; i++) {
      if (DATA.recipes[i].id === id) return DATA.recipes[i];
    }
    return null;
  }

  function formatCategoryEyebrow(rec, t) {
    var recCat = findCategory(rec.category);
    var base = recCat ? recCat[state.lang].name : "";
    if (rec.season && t.seasons && t.seasons[rec.season]) {
      return base + " · " + t.seasons[rec.season];
    }
    return base;
  }

  /* ------------------------------------------------------------------------
     Header & Global Chrome Rendering
     ------------------------------------------------------------------------ */
  function renderChrome() {
    var t = DATA.ui[state.lang];
    document.documentElement.setAttribute("lang", state.lang);
    document.documentElement.setAttribute("data-theme", state.theme);
    document.title = t.siteTitle;

    els.langBtnEn.classList.toggle("is-active", state.lang === "en");
    els.langBtnHu.classList.toggle("is-active", state.lang === "hu");
    if (els.langBtnEn.parentElement) {
      els.langBtnEn.parentElement.setAttribute("aria-label", t.langSelectorAria);
    }

    if (els.searchInput) {
      els.searchInput.setAttribute("placeholder", t.searchPlaceholder);
      els.searchInput.setAttribute("aria-label", t.searchAria);
      if (document.activeElement !== els.searchInput && els.searchInput.value !== state.searchQuery) {
        els.searchInput.value = state.searchQuery;
      }
    }
    if (els.searchClear) {
      els.searchClear.setAttribute("aria-label", t.clearSearchAria);
      els.searchClear.setAttribute("title", t.clearSearchAria);
      els.searchClear.hidden = !state.searchQuery.trim();
    }

    var themeLabel = state.theme === "dark" ? t.themeToLight : t.themeToDark;
    els.themeBtn.setAttribute("aria-label", themeLabel);
    els.themeBtn.setAttribute("title", themeLabel);
    els.themeBtn.innerHTML = renderThemeIcon(state.theme);

    els.footerTagline.textContent = t.footerTagline;
    els.menuTabs.setAttribute("aria-label", t.navAria);

    var activeTabId = "about";
    if (state.view === "search") {
      activeTabId = "";
    } else if (state.view === "category") {
      activeTabId = state.activeCategory;
    } else if (state.view === "recipe" && state.activeRecipeId) {
      if (state.lastCategoryBeforeRecipe === "search" && state.searchQuery.trim()) {
        activeTabId = "";
      } else {
        var rec = findRecipe(state.activeRecipeId);
        activeTabId = state.lastCategoryBeforeRecipe === "all" ? "all" : (rec ? rec.category : "about");
      }
    }

    var tabsHtml =
      '<a href="#about" id="tab-about" class="menu-tab ' +
      (activeTabId === "about" ? "is-active" : "") +
      '">' +
      escapeHtml(t.aboutTab) +
      "</a>";

    for (var i = 0; i < DATA.categories.length; i++) {
      var cat = DATA.categories[i];
      var catCopy = cat[state.lang];
      var veganTabClass = cat.id === "vegan" ? " menu-tab--vegan" : "";
      tabsHtml +=
        '<a href="#' +
        escapeHtml(cat.id) +
        '" id="tab-' +
        escapeHtml(cat.id) +
        '" class="menu-tab' +
        veganTabClass +
        " " +
        (activeTabId === cat.id ? "is-active" : "") +
        '">' +
        escapeHtml(catCopy.name) +
        "</a>";
    }

    tabsHtml +=
      '<a href="#all" id="tab-all" class="menu-tab ' +
      (activeTabId === "all" ? "is-active" : "") +
      '">' +
      escapeHtml(t.allTab) +
      "</a>";

    els.menuTabs.innerHTML = tabsHtml;

    // On mobile horizontal scroll bars, keep the active category tab centered in view
    if (activeTabId && els.menuTabs.scrollWidth > els.menuTabs.clientWidth) {
      var activeTabEl = document.getElementById("tab-" + activeTabId);
      if (activeTabEl) {
        var targetLeft =
          activeTabEl.offsetLeft - els.menuTabs.clientWidth / 2 + activeTabEl.clientWidth / 2;
        els.menuTabs.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
      }
    }
  }

  function renderInstagramLogoSvg() {
    return (
      '<svg class="social-app-logo" viewBox="0 0 24 24" aria-hidden="true">' +
      '<defs>' +
      '<radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">' +
      '<stop offset="0%" stop-color="#fdf497" />' +
      '<stop offset="5%" stop-color="#fdf497" />' +
      '<stop offset="45%" stop-color="#fd5949" />' +
      '<stop offset="60%" stop-color="#d6249f" />' +
      '<stop offset="90%" stop-color="#285AEB" />' +
      "</radialGradient>" +
      "</defs>" +
      '<rect width="24" height="24" rx="6" fill="url(#ig-grad)" />' +
      '<rect x="4.5" y="4.5" width="15" height="15" rx="4.2" fill="none" stroke="#ffffff" stroke-width="1.75" />' +
      '<circle cx="12" cy="12" r="3.6" fill="none" stroke="#ffffff" stroke-width="1.75" />' +
      '<circle cx="16.5" cy="7.5" r="1.05" fill="#ffffff" />' +
      "</svg>"
    );
  }

  function renderLinkedInLogoSvg() {
    return (
      '<svg class="social-app-logo" viewBox="0 0 24 24" aria-hidden="true">' +
      '<rect width="24" height="24" rx="5" fill="#0A66C2" />' +
      '<circle cx="7.4" cy="7.5" r="1.45" fill="#ffffff" />' +
      '<rect x="6.15" y="10.1" width="2.5" height="8" rx="0.4" fill="#ffffff" />' +
      '<path d="M11.1 10.1h2.38v1.12h.04c.33-.63 1.15-1.3 2.37-1.3 2.53 0 3 1.66 3 3.83v4.35h-2.5v-3.86c0-.92-.02-2.1-1.28-2.1-1.29 0-1.48 1-1.48 2.04v3.92H11.1v-8z" fill="#ffffff" />' +
      "</svg>"
    );
  }

  function renderMailLogoSvg() {
    return (
      '<svg class="social-app-logo" viewBox="0 0 24 24" aria-hidden="true">' +
      '<rect x="0.75" y="0.75" width="22.5" height="22.5" rx="5" fill="#ffffff" stroke="#e2ddd5" stroke-width="1.2" />' +
      '<path d="M4.5 8.2V17c0 .55.45 1 1 1h2.1v-6.45L4.5 9.2v-1z" fill="#4285F4" />' +
      '<path d="M19.5 8.2V17c0 .55-.45 1-1 1h-2.1v-6.45l3.1-2.35v-1z" fill="#34A853" />' +
      '<path d="M16.4 6.7v4.85l3.1-2.35V7.9c0-1.15-1.3-1.82-2.22-1.12l-.88.67z" fill="#FBBC04" />' +
      '<path d="M7.6 11.55V6.7L12 10.02 16.4 6.7v4.85L12 14.85 7.6 11.55z" fill="#EA4335" />' +
      '<path d="M4.5 7.9v1.3l3.1 2.35V6.7l-.88-.67C5.8 6.08 4.5 6.75 4.5 7.9z" fill="#C5221F" />' +
      "</svg>"
    );
  }

  /* ------------------------------------------------------------------------
     View 1: Initial Front Page ("Levi's kitchen" + Description About the Page)
     ------------------------------------------------------------------------ */
  function renderAboutView() {
    var t = DATA.ui[state.lang];

    var storyHtml = "";
    for (var i = 0; i < t.storyParagraphs.length; i++) {
      storyHtml += "<p>" + escapeHtml(t.storyParagraphs[i]) + "</p>";
    }

    var guideHtml = "";
    for (var g = 0; g < t.guideItems.length; g++) {
      var item = t.guideItems[g];
      var symbolHtml = "";
      if (item.type === "time") {
        symbolHtml =
          '<span class="time-pill">' + renderClockIcon() + "<span>" + escapeHtml(item.sample) + "</span></span>";
      } else if (item.type === "stars") {
        symbolHtml = renderFiveStars(3, t.complexityLabel);
      } else if (item.type === "price") {
        symbolHtml = renderThreeDollars(2, t.priceLabel);
      }

      guideHtml +=
        '<div class="guide-item">' +
        '<div class="guide-symbol">' +
        symbolHtml +
        "</div>" +
        '<h3 class="guide-title">' +
        escapeHtml(item.title) +
        "</h3>" +
        '<p class="guide-desc">' +
        escapeHtml(item.desc) +
        "</p>" +
        "</div>";
    }

    var directoryRowsHtml = "";
    for (var c = 0; c < DATA.categories.length; c++) {
      var cat = DATA.categories[c];
      var catCopy = cat[state.lang];
      var count = DATA.recipes.filter(function (r) {
        return r.category === cat.id;
      }).length;
      var indexLabel = padTwo(c + 1);
      var veganRowClass = cat.id === "vegan" ? " directory-row--vegan" : "";

      directoryRowsHtml +=
        '<a href="#' +
        escapeHtml(cat.id) +
        '" id="dir-cat-' +
        escapeHtml(cat.id) +
        '" class="directory-row' +
        veganRowClass +
        '">' +
        '<div class="directory-row-left">' +
        '<span class="directory-index">' +
        indexLabel +
        "</span>" +
        '<span class="directory-name">' +
        escapeHtml(catCopy.name) +
        "</span>" +
        '<span class="directory-note">' +
        count +
        " " +
        escapeHtml(t.recipesCountSuffix) +
        "</span>" +
        "</div>" +
        '<span class="directory-arrow">' +
        escapeHtml(t.viewCategoryAction) +
        "</span>" +
        "</a>";
    }

    var founderAlt =
      state.lang === "hu"
        ? "Farkas Levente — a Levi's kitchen alapítója"
        : "Levente Farkas — Founder of Levi's kitchen";
    var founderName = state.lang === "hu" ? "Farkas Levente" : "Levente Farkas";
    var founderUni =
      state.lang === "hu" ? "Budapesti Corvinus Egyetem" : "Corvinus University of Budapest";
    var socialsAria =
      state.lang === "hu" ? "Farkas Levente közösségi oldalai" : "Levente Farkas social profiles";

    els.main.innerHTML =
      '<div class="view-fade">' +
      '<section class="container about-hero">' +
      '<span class="eyebrow">' +
      escapeHtml(t.heroEyebrow) +
      "</span>" +
      '<h1 class="hero-title">' +
      escapeHtml(t.heroTitle) +
      "</h1>" +
      '<p class="hero-lead">' +
      escapeHtml(t.heroLead) +
      "</p>" +
      '<figure class="hero-figure">' +
      '<img src="./images/levis-kitchen-hero.jpg" alt="Levi\'s kitchen fresh herbs, olive oil, and seasonal produce on linen" />' +
      "</figure>" +
      '<div class="about-story">' +
      '<div class="about-story-aside">' +
      '<h2 class="section-heading">' +
      escapeHtml(t.storyHeading) +
      "</h2>" +
      '<div class="founder-card">' +
      '<figure class="founder-photo-wrap">' +
      '<img src="./images/levente-farkas.jpg" alt="' +
      escapeHtml(founderAlt) +
      '" class="founder-photo" />' +
      "</figure>" +
      '<div class="founder-identity">' +
      '<span class="founder-name">' +
      escapeHtml(founderName) +
      "</span>" +
      '<span class="founder-uni">' +
      escapeHtml(founderUni) +
      "</span>" +
      "</div>" +
      '<div class="founder-socials" aria-label="' +
      escapeHtml(socialsAria) +
      '">' +
      '<a href="https://www.instagram.com/leventefarkas_/" id="founder-instagram-link" class="social-logo-link" target="_blank" rel="noopener noreferrer" aria-label="Instagram — @leventefarkas_">' +
      renderInstagramLogoSvg() +
      '<span class="social-logo-label">Instagram</span>' +
      "</a>" +
      '<a href="https://www.linkedin.com/in/levente-farkas-700027391/" id="founder-linkedin-link" class="social-logo-link" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn — Levente Farkas">' +
      renderLinkedInLogoSvg() +
      '<span class="social-logo-label">LinkedIn</span>' +
      "</a>" +
      '<a href="https://mail.google.com/mail/?view=cm&fs=1&to=farkas.levente05@gmail.com" id="founder-mail-link" class="social-logo-link" target="_blank" rel="noopener noreferrer" aria-label="Mail — farkas.levente05@gmail.com" title="farkas.levente05@gmail.com">' +
      renderMailLogoSvg() +
      '<span class="social-logo-label">Mail</span>' +
      "</a>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="story-prose">' +
      storyHtml +
      "</div>" +
      "</div>" +
      '<div class="guide-section">' +
      '<div class="guide-header">' +
      '<span class="eyebrow">' +
      escapeHtml(t.guideEyebrow) +
      "</span>" +
      '<h2 class="section-heading">' +
      escapeHtml(t.guideHeading) +
      "</h2>" +
      "</div>" +
      '<div class="guide-grid">' +
      guideHtml +
      "</div>" +
      "</div>" +
      '<div class="category-directory">' +
      '<div class="directory-header">' +
      '<h2 class="section-heading">' +
      escapeHtml(t.directoryHeading) +
      "</h2>" +
      '<p class="directory-sub">' +
      escapeHtml(t.directorySub) +
      "</p>" +
      "</div>" +
      '<div class="directory-list">' +
      directoryRowsHtml +
      "</div>" +
      "</div>" +
      '<div class="main-end-emblem">' +
      '<img src="./images/logo-badge.png" alt="Levi\'s kitchen logo" class="main-end-logo" width="164" height="164" />' +
      "</div>" +
      "</section>" +
      "</div>";
  }

  /* ------------------------------------------------------------------------
     View 2: Category Recipe Grid (+ Seasonal Sub-Filter)
     ------------------------------------------------------------------------ */
  function renderCategoryView() {
    var t = DATA.ui[state.lang];
    var isAll = state.activeCategory === "all";
    var catObj = isAll ? null : findCategory(state.activeCategory);

    var heading = isAll ? t.allTab : catObj[state.lang].name;
    var description = isAll
      ? state.lang === "hu"
        ? "A Levi's kitchen teljes gyűjteménye: friss wrapek, szárnyasok, sovány marhahúsok, négy évszakra hangolt szezonális fogások, tálak, tojásos és tésztás ételek, vegán fogások, edzés utáni tányérok, hétköznapi kedvencek és egészséges desszertek."
        : "Every healthy home-made recipe in Levi's kitchen — spanning fresh wraps, clean poultry, lean beef, four-season harvest plates, grain & fish bowls, egg and pasta dishes, plant-based vegan meals, post-workout plates, everyday classics, and wholesome desserts."
      : catObj[state.lang].description;

    var categoryRecipes = isAll
      ? DATA.recipes
      : DATA.recipes.filter(function (r) {
          return r.category === state.activeCategory;
        });

    var seasonFilterHtml = "";
    var recipes = categoryRecipes;

    if (state.activeCategory === "seasonal" && t.seasons) {
      var seasonOrder = ["all", "spring", "summer", "autumn", "winter"];
      var btnsHtml = "";
      for (var s = 0; s < seasonOrder.length; s++) {
        var sKey = seasonOrder[s];
        var sCount =
          sKey === "all"
            ? categoryRecipes.length
            : categoryRecipes.filter(function (r) {
                return r.season === sKey;
              }).length;
        var href = sKey === "all" ? "#seasonal" : "#seasonal/" + sKey;
        btnsHtml +=
          '<a href="' +
          href +
          '" id="season-tab-' +
          sKey +
          '" class="season-filter-btn ' +
          (state.activeSeason === sKey ? "is-active" : "") +
          '">' +
          escapeHtml(t.seasons[sKey] + " (" + sCount + ")") +
          "</a>";
      }
      var seasonsAria = state.lang === "hu" ? "Évszakok" : "Seasons";
      seasonFilterHtml = '<div class="season-filter-bar" role="navigation" aria-label="' + seasonsAria + '">' + btnsHtml + "</div>";

      if (state.activeSeason !== "all") {
        recipes = categoryRecipes.filter(function (r) {
          return r.season === state.activeSeason;
        });
      }
    }

    var cardsHtml = "";
    for (var i = 0; i < recipes.length; i++) {
      var rec = recipes[i];
      var copy = rec[state.lang];
      var catLabel = formatCategoryEyebrow(rec, t);

      var veganCardTagClass = rec.category === "vegan" ? " card-category-tag--vegan" : "";

      cardsHtml +=
        '<a href="#recipe/' +
        escapeHtml(rec.id) +
        '" id="recipe-card-' +
        escapeHtml(rec.id) +
        '" class="recipe-card">' +
        '<div class="card-image-wrap">' +
        '<img src="' +
        escapeHtml(rec.image) +
        '" alt="' +
        escapeHtml(copy.title) +
        '" />' +
        "</div>" +
        '<span class="card-category-tag' +
        veganCardTagClass +
        '">' +
        escapeHtml(catLabel) +
        "</span>" +
        '<h2 class="card-title">' +
        escapeHtml(copy.title) +
        "</h2>" +
        '<p class="card-excerpt">' +
        escapeHtml(copy.excerpt) +
        "</p>" +
        '<div class="card-meta">' +
        '<span class="time-pill">' +
        renderClockIcon() +
        "<span>" +
        rec.totalMinutes +
        " " +
        escapeHtml(t.minUnit) +
        "</span>" +
        "</span>" +
        '<div class="card-meta-group">' +
        renderFiveStars(rec.complexity, t.complexityLabel) +
        renderThreeDollars(rec.price, t.priceLabel) +
        "</div>" +
        "</div>" +
        "</a>";
    }

    var veganHeaderClass = state.activeCategory === "vegan" ? " category-header--vegan" : "";

    els.main.innerHTML =
      '<div class="view-fade">' +
      '<section class="container category-page">' +
      '<header class="category-header' +
      veganHeaderClass +
      '">' +
      '<span class="eyebrow">Levi\'s kitchen</span>' +
      '<h1 class="category-title">' +
      escapeHtml(heading) +
      "</h1>" +
      '<p class="category-description">' +
      escapeHtml(description) +
      "</p>" +
      seasonFilterHtml +
      "</header>" +
      '<div class="recipes-grid">' +
      cardsHtml +
      "</div>" +
      "</section>" +
      "</div>";
  }

  /* ------------------------------------------------------------------------
     View 2b: Live Dish & Ingredient Search Results View
     ------------------------------------------------------------------------ */
  function renderSearchView() {
    var t = DATA.ui[state.lang];
    var query = state.searchQuery.trim();
    var matches = searchRecipes(query);

    var countDesc =
      matches.length === 1
        ? t.searchCountOne
        : t.searchCountMany.replace("{count}", String(matches.length));

    var bodyHtml = "";
    if (matches.length === 0) {
      bodyHtml =
        '<div class="search-empty-state">' +
        '<h2 class="search-empty-title">' +
        escapeHtml(t.searchNoResultsTitle) +
        "</h2>" +
        '<p class="search-empty-hint">' +
        escapeHtml(t.searchNoResultsHint) +
        "</p>" +
        '<button type="button" class="search-reset-btn" data-clear-search="true">' +
        escapeHtml(t.clearSearchAction) +
        "</button>" +
        "</div>";
    } else {
      var cardsHtml = "";
      for (var i = 0; i < matches.length; i++) {
        var item = matches[i];
        var rec = item.recipe;
        var copy = rec[state.lang];
        var catLabel = formatCategoryEyebrow(rec, t);
        var veganCardTagClass = rec.category === "vegan" ? " card-category-tag--vegan" : "";

        var matchedIngHtml = "";
        if (item.matchedIngredients.length > 0) {
          matchedIngHtml =
            '<p class="card-matched-ingredients"><strong>' +
            escapeHtml(t.matchedIngredientsPrefix) +
            "</strong> " +
            escapeHtml(item.matchedIngredients.join(" · ")) +
            "</p>";
        }

        cardsHtml +=
          '<a href="#recipe/' +
          escapeHtml(rec.id) +
          '" id="recipe-card-' +
          escapeHtml(rec.id) +
          '" class="recipe-card">' +
          '<div class="card-image-wrap">' +
          '<img src="' +
          escapeHtml(rec.image) +
          '" alt="' +
          escapeHtml(copy.title) +
          '" />' +
          "</div>" +
          '<span class="card-category-tag' +
          veganCardTagClass +
          '">' +
          escapeHtml(catLabel) +
          "</span>" +
          '<h2 class="card-title">' +
          escapeHtml(copy.title) +
          "</h2>" +
          '<p class="card-excerpt">' +
          escapeHtml(copy.excerpt) +
          "</p>" +
          matchedIngHtml +
          '<div class="card-meta">' +
          '<span class="time-pill">' +
          renderClockIcon() +
          "<span>" +
          rec.totalMinutes +
          " " +
          escapeHtml(t.minUnit) +
          "</span>" +
          "</span>" +
          '<div class="card-meta-group">' +
          renderFiveStars(rec.complexity, t.complexityLabel) +
          renderThreeDollars(rec.price, t.priceLabel) +
          "</div>" +
          "</div>" +
          "</a>";
      }
      bodyHtml = '<div class="recipes-grid">' + cardsHtml + "</div>";
    }

    els.main.innerHTML =
      '<div class="view-fade">' +
      '<section class="container category-page">' +
      '<header class="category-header">' +
      '<span class="eyebrow">' +
      escapeHtml(t.searchEyebrow) +
      "</span>" +
      '<h1 class="category-title">' +
      escapeHtml(t.searchHeadingPrefix + " “" + query + "”") +
      "</h1>" +
      '<p class="category-description">' +
      escapeHtml(countDesc) +
      "</p>" +
      "</header>" +
      bodyHtml +
      "</section>" +
      "</div>";
  }

  /* ------------------------------------------------------------------------
     View 3: Detailed Single Recipe View
     ------------------------------------------------------------------------ */
  function renderRecipeView() {
    var rec = findRecipe(state.activeRecipeId);
    if (!rec) {
      renderAboutView();
      return;
    }

    var t = DATA.ui[state.lang];
    var copy = rec[state.lang];
    var catObj = findCategory(rec.category);
    var fromSearch = state.lastCategoryBeforeRecipe === "search" && !!state.searchQuery.trim();
    var backTarget = fromSearch
      ? "search"
      : state.lastCategoryBeforeRecipe === "all"
        ? "all"
        : rec.category === "seasonal" && state.activeSeason !== "all"
          ? "seasonal/" + state.activeSeason
          : rec.category;
    var backName = fromSearch
      ? t.backToSearch
      : state.lastCategoryBeforeRecipe === "all"
        ? t.allTab
        : catObj[state.lang].name;

    var currentServings = state.servingsMap[rec.id] || rec.defaultServings;
    var ratio = currentServings / rec.defaultServings;

    var descHtml = "";
    for (var d = 0; d < copy.description.length; d++) {
      var cls = d === 0 ? "recipe-description-text" : "recipe-description-secondary";
      descHtml += '<p class="' + cls + '">' + escapeHtml(copy.description[d]) + "</p>";
    }

    var tagsHtml = "";
    for (var h = 0; h < copy.highlights.length; h++) {
      tagsHtml += '<span class="highlight-tag">' + escapeHtml(copy.highlights[h]) + "</span>";
    }

    var sectionTrackHtml = "";
    for (var s = 0; s < copy.sections.length; s++) {
      var sec = copy.sections[s];
      var secNum = String(s + 1);
      sectionTrackHtml +=
        '<div class="section-time-item">' +
        '<span class="section-time-num">' +
        escapeHtml(t.sectionPrefix + " " + secNum) +
        "</span>" +
        '<span class="section-time-name">' +
        escapeHtml(sec.title) +
        "</span>" +
        '<span class="section-time-duration">' +
        sec.minutes +
        " " +
        escapeHtml(t.minUnit) +
        "</span>" +
        "</div>";
    }

    var ingredientsHtml = "";
    for (var ingIdx = 0; ingIdx < copy.ingredients.length; ingIdx++) {
      var ing = copy.ingredients[ingIdx];
      var ingKey = rec.id + ":" + ingIdx;
      var isChecked = !!state.checkedIngredients[ingKey];
      ingredientsHtml +=
        '<li class="ingredient-item ' +
        (isChecked ? "is-checked" : "") +
        '" data-ingredient-key="' +
        escapeHtml(ingKey) +
        '" role="checkbox" aria-checked="' +
        (isChecked ? "true" : "false") +
        '" tabindex="0">' +
        '<span class="ingredient-left">' +
        '<span class="ingredient-check" aria-hidden="true"></span>' +
        '<span class="ingredient-name">' +
        escapeHtml(ing.name) +
        "</span>" +
        "</span>" +
        '<span class="ingredient-qty">' +
        escapeHtml(formatQuantity(ing.qty, ratio) + " " + ing.unit) +
        "</span>" +
        "</li>";
    }

    var globalStepNum = 1;
    var cookingSectionsHtml = "";
    for (var cs = 0; cs < copy.sections.length; cs++) {
      var cSec = copy.sections[cs];
      var cSecNum = String(cs + 1);
      var stepsHtml = "";

      for (var st = 0; st < cSec.steps.length; st++) {
        var step = cSec.steps[st];
        var stepKey = rec.id + ":" + cs + ":" + st;
        var isDone = !!state.completedSteps[stepKey];
        var displayNum = String(globalStepNum);
        globalStepNum++;

        stepsHtml +=
          '<li class="step-item ' +
          (isDone ? "is-done" : "") +
          '" data-step-key="' +
          escapeHtml(stepKey) +
          '" tabindex="0">' +
          '<span class="step-number">' +
          displayNum +
          "</span>" +
          '<div class="step-content">' +
          '<div class="step-top-row">' +
          '<h4 class="step-heading">' +
          escapeHtml(step.heading) +
          "</h4>" +
          '<span class="step-time">' +
          step.minutes +
          " " +
          escapeHtml(t.minUnit) +
          "</span>" +
          "</div>" +
          '<p class="step-instruction">' +
          escapeHtml(step.text) +
          "</p>" +
          "</div>" +
          "</li>";
      }

      cookingSectionsHtml +=
        '<div class="cooking-section">' +
        '<div class="cooking-section-header">' +
        '<div class="cooking-section-title-wrap">' +
        '<span class="cooking-section-index">' +
        escapeHtml(t.sectionPrefix + " " + cSecNum) +
        "</span>" +
        '<h3 class="cooking-section-name">' +
        escapeHtml(cSec.title) +
        "</h3>" +
        "</div>" +
        '<span class="cooking-section-time">' +
        cSec.minutes +
        " " +
        escapeHtml(t.minUnit) +
        "</span>" +
        "</div>" +
        '<ol class="steps-list">' +
        stepsHtml +
        "</ol>" +
        "</div>";
    }

    els.main.innerHTML =
      '<div class="view-fade">' +
      '<article class="container recipe-detail">' +
      '<a href="#' +
      escapeHtml(backTarget) +
      '" id="recipe-back-link" class="back-btn">' +
      escapeHtml(t.backToCategory + " " + backName) +
      "</a>" +
      '<header class="recipe-header">' +
      '<span class="eyebrow' +
      (rec.category === "vegan" ? " eyebrow--vegan" : "") +
      '">' +
      escapeHtml(formatCategoryEyebrow(rec, t)) +
      "</span>" +
      '<h1 class="recipe-title">' +
      escapeHtml(copy.title) +
      "</h1>" +
      "</header>" +
      '<div class="recipe-metrics-bar">' +
      '<div class="metric-cell">' +
      '<span class="metric-label">' +
      escapeHtml(t.totalTimeLabel) +
      "</span>" +
      '<div class="metric-value">' +
      '<span class="time-pill">' +
      renderClockIcon() +
      "<span>" +
      rec.totalMinutes +
      " " +
      escapeHtml(t.minUnit) +
      "</span>" +
      "</span>" +
      "</div>" +
      "</div>" +
      '<div class="metric-cell">' +
      '<span class="metric-label">' +
      escapeHtml(t.complexityLabel) +
      "</span>" +
      '<div class="metric-value">' +
      renderFiveStars(rec.complexity, t.complexityLabel) +
      '<span class="metric-caption">' +
      escapeHtml(t.complexityLevels[rec.complexity]) +
      "</span>" +
      "</div>" +
      "</div>" +
      '<div class="metric-cell">' +
      '<span class="metric-label">' +
      escapeHtml(t.priceLabel) +
      "</span>" +
      '<div class="metric-value">' +
      renderThreeDollars(rec.price, t.priceLabel) +
      '<span class="metric-caption">' +
      escapeHtml(t.priceLevels[rec.price]) +
      "</span>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="recipe-intro-grid">' +
      '<figure class="recipe-photo-frame">' +
      '<img src="' +
      escapeHtml(rec.image) +
      '" alt="' +
      escapeHtml(copy.title) +
      '" />' +
      "</figure>" +
      '<div class="recipe-description-block">' +
      '<h2 class="recipe-description-heading">' +
      escapeHtml(t.aboutDishHeading) +
      "</h2>" +
      descHtml +
      '<div class="nutrition-highlights">' +
      tagsHtml +
      "</div>" +
      "</div>" +
      "</div>" +
      '<section class="section-times-overview" aria-label="' +
      escapeHtml(t.sectionBreakdownTitle) +
      '">' +
      '<div class="section-times-header">' +
      '<h2 class="section-times-title">' +
      escapeHtml(t.sectionBreakdownTitle) +
      "</h2>" +
      '<span class="section-times-total">' +
      escapeHtml(t.totalLabel + ": " + rec.totalMinutes + " " + t.minUnit) +
      "</span>" +
      "</div>" +
      '<div class="section-times-track">' +
      sectionTrackHtml +
      "</div>" +
      "</section>" +
      '<div class="recipe-body-grid">' +
      '<aside class="ingredients-panel">' +
      '<div class="panel-header">' +
      '<h2 class="panel-title">' +
      escapeHtml(t.ingredientsTitle) +
      "</h2>" +
      '<span class="panel-time-note">' +
      escapeHtml(t.prepTimePrefix + " " + rec.prepMinutes + " " + t.minUnit) +
      "</span>" +
      "</div>" +
      '<div class="servings-bar">' +
      "<span>" +
      escapeHtml(t.servingsLabel) +
      "</span>" +
      '<div class="servings-controls">' +
      '<button type="button" id="servings-minus-btn" class="serving-step-btn" data-serving-delta="-1" aria-label="' +
      escapeHtml(t.decreaseServingsAria) +
      '">−</button>' +
      '<span id="servings-value" class="servings-count">' +
      currentServings +
      "</span>" +
      '<button type="button" id="servings-plus-btn" class="serving-step-btn" data-serving-delta="1" aria-label="' +
      escapeHtml(t.increaseServingsAria) +
      '">+</button>' +
      "</div>" +
      "</div>" +
      '<p class="ingredients-hint">' +
      escapeHtml(t.ingredientsHint) +
      "</p>" +
      '<ul class="ingredients-list">' +
      ingredientsHtml +
      "</ul>" +
      "</aside>" +
      '<section class="process-panel">' +
      '<div class="panel-header">' +
      '<h2 class="panel-title">' +
      escapeHtml(t.processTitle) +
      "</h2>" +
      '<span class="panel-time-note">' +
      escapeHtml(t.processSubtitle) +
      "</span>" +
      "</div>" +
      '<div class="cooking-sections">' +
      cookingSectionsHtml +
      "</div>" +
      "</section>" +
      "</div>" +
      "</article>" +
      "</div>";
  }

  /* ------------------------------------------------------------------------
     Main Render Dispatcher & Event Listeners
     ------------------------------------------------------------------------ */
  function renderApp() {
    renderChrome();
    if (state.view === "about") {
      renderAboutView();
    } else if (state.view === "category") {
      renderCategoryView();
    } else if (state.view === "search") {
      renderSearchView();
    } else if (state.view === "recipe") {
      renderRecipeView();
    }
  }

  function clearSearchAndRestore(focusInput) {
    state.searchQuery = "";
    if (els.searchInput) {
      els.searchInput.value = "";
      if (focusInput) els.searchInput.focus();
    }
    if (els.searchClear) {
      els.searchClear.hidden = true;
    }
    var targetHash =
      state.hashBeforeSearch && state.hashBeforeSearch !== "#search" ? state.hashBeforeSearch : "#about";
    if (window.location.hash !== targetHash) {
      history.replaceState(null, "", targetHash);
    }
    parseHash();
    renderApp();
  }

  function handleSearchInput() {
    var val = els.searchInput ? els.searchInput.value : "";
    state.searchQuery = val;
    if (els.searchClear) {
      els.searchClear.hidden = !val.trim();
    }

    if (val.trim().length > 0) {
      if (state.view !== "search" && (window.location.hash || "#about") !== "#search") {
        state.hashBeforeSearch = window.location.hash || "#about";
      }
      state.view = "search";
      state.activeRecipeId = null;
      state.lastCategoryBeforeRecipe = "search";
      if (window.location.hash !== "#search") {
        history.replaceState(null, "", "#search");
      }
      renderChrome();
      renderSearchView();
    } else {
      clearSearchAndRestore(true);
    }
  }

  function setLanguage(lang) {
    if (lang !== "en" && lang !== "hu") return;
    state.lang = lang;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch (e) {}
    renderApp();
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(STORAGE_THEME_KEY, state.theme);
    } catch (e) {}
    renderChrome();
  }

  els.langBtnEn.addEventListener("click", function () {
    setLanguage("en");
  });

  els.langBtnHu.addEventListener("click", function () {
    setLanguage("hu");
  });

  els.themeBtn.addEventListener("click", function () {
    toggleTheme();
  });

  if (els.searchInput) {
    els.searchInput.addEventListener("input", handleSearchInput);
    els.searchInput.addEventListener("keydown", function (evt) {
      if (evt.key === "Escape" && state.searchQuery) {
        evt.preventDefault();
        clearSearchAndRestore(true);
      }
    });
  }

  if (els.searchClear) {
    els.searchClear.addEventListener("click", function () {
      clearSearchAndRestore(true);
    });
  }

  els.main.addEventListener("click", function (evt) {
    var clearSearchBtn = evt.target.closest("[data-clear-search]");
    if (clearSearchBtn) {
      clearSearchAndRestore(true);
      return;
    }

    var servingBtn = evt.target.closest("[data-serving-delta]");
    if (servingBtn && state.activeRecipeId) {
      var rec = findRecipe(state.activeRecipeId);
      var current = state.servingsMap[rec.id] || rec.defaultServings;
      var delta = parseInt(servingBtn.getAttribute("data-serving-delta"), 10);
      var next = Math.max(1, Math.min(12, current + delta));
      state.servingsMap[rec.id] = next;
      renderRecipeView();
      return;
    }

    var ingRow = evt.target.closest("[data-ingredient-key]");
    if (ingRow) {
      var ingKey = ingRow.getAttribute("data-ingredient-key");
      state.checkedIngredients[ingKey] = !state.checkedIngredients[ingKey];
      ingRow.classList.toggle("is-checked", !!state.checkedIngredients[ingKey]);
      ingRow.setAttribute("aria-checked", state.checkedIngredients[ingKey] ? "true" : "false");
      return;
    }

    var stepRow = evt.target.closest("[data-step-key]");
    if (stepRow) {
      var stepKey = stepRow.getAttribute("data-step-key");
      state.completedSteps[stepKey] = !state.completedSteps[stepKey];
      stepRow.classList.toggle("is-done", !!state.completedSteps[stepKey]);
    }
  });

  els.main.addEventListener("keydown", function (evt) {
    if (evt.key === "Enter" || evt.key === " ") {
      var ingRow = evt.target.closest("[data-ingredient-key]");
      if (ingRow) {
        evt.preventDefault();
        ingRow.click();
        return;
      }
      var stepRow = evt.target.closest("[data-step-key]");
      if (stepRow) {
        evt.preventDefault();
        stepRow.click();
      }
    }
  });

  window.addEventListener("hashchange", function () {
    var prevView = state.view;
    var prevRecipe = state.activeRecipeId;
    var prevCat = state.activeCategory;
    var prevSeason = state.activeSeason;
    parseHash();
    renderApp();
    if (
      prevView !== state.view ||
      prevRecipe !== state.activeRecipeId ||
      prevCat !== state.activeCategory ||
      prevSeason !== state.activeSeason
    ) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  });

  parseHash();
  renderApp();
})();
