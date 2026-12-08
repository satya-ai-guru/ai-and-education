/* ==========================================================================
   Book Shell: Navigation, Slide-Over TOC, Progress Tracking & Theme Controls
   ========================================================================== */

(function () {
  const BOOK_PARTS = [
    {
      part: "Part I",
      title: "Understanding the AI-Driven World",
      chapters: [
        { num: 1, slug: "chapter-01", title: "The Rise of AI & The Arc of Knowledge", sim: "Knowledge Velocity & Agent Autonomy Lab" },
        { num: 2, slug: "chapter-02", title: "The AI-Powered Workforce & Superagency", sim: "2030 Workforce & Superagency Orchestrator" }
      ]
    },
    {
      part: "Part II",
      title: "Reimagining Education for the AI Era",
      chapters: [
        { num: 3, slug: "chapter-03", title: "Rethinking What We Teach: Capability Over Content", sim: "Curriculum Transformation Studio" },
        { num: 4, slug: "chapter-04", title: "Rethinking How We Teach: Project-Based Learning & G5", sim: "G5 PBL Team & AI Agent Builder" },
        { num: 5, slug: "chapter-05", title: "Redesigning Assessment: Measuring What Matters", sim: "Authentic Assessment & Integrity Lab" }
      ]
    },
    {
      part: "Part III",
      title: "Learning with AI: Agents, Ethics & Educators",
      chapters: [
        { num: 6, slug: "chapter-06", title: "Teachers & Students as Co-Learners: Prompt & Provoke", sim: "Prompt & Provoke Multi-Agent Workbench" },
        { num: 7, slug: "chapter-07", title: "The Ethics of AI in Education", sim: "Algorithmic Bias & Governance Audit Lab" },
        { num: 8, slug: "chapter-08", title: "Educators in the AI Age: From Lecturer to Mentor", sim: "Teacher Time-Reclamation & Coaching Lab" }
      ]
    },
    {
      part: "Part IV",
      title: "From Early Childhood to Lifelong Mastery",
      chapters: [
        { num: 9, slug: "chapter-09", title: "Cognitive Development & The Electric Bike Balance", sim: "Cognitive Load & Electric Bike Simulator" },
        { num: 10, slug: "chapter-10", title: "Social-Emotional Growth & Truly Human Leadership", sim: "Human Relations & Empathy Scenario Studio" },
        { num: 11, slug: "chapter-11", title: "Lifelong Learning, Workshops & Reskilling", sim: "21-Day Habit Rewiring & Career Pivot Planner" }
      ]
    },
    {
      part: "Part V",
      title: "Systemic Change & Global Strategies",
      chapters: [
        { num: 12, slug: "chapter-12", title: "Global Policy & Infrastructure: Singapore, Dubai, India & US", sim: "National AI Education Strategy Allocator" },
        { num: 13, slug: "chapter-13", title: "Parents & Communities as Co-Educators", sim: "Family AI Charter & Co-Learning Builder" }
      ]
    },
    {
      part: "Part VI",
      title: "The Human Advantage & Vision 2030",
      chapters: [
        { num: 14, slug: "chapter-14", title: "The Human Advantage: What AI Can Never Replace", sim: "The Human-AI Frontier Compass" },
        { num: 15, slug: "chapter-15", title: "Vision 2030: Scenarios & Call to Action", sim: "2030 Education Future Scenario Simulator" }
      ]
    }
  ];

  const ALL_CHAPTERS = BOOK_PARTS.flatMap((p) =>
    p.chapters.map((c) => ({ ...c, part: p.part, partTitle: p.title }))
  );

  const STORAGE_KEY = "chp_ai_book_state_v1";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { explored: [], simsRun: [], theme: "light", fontSize: "normal" };
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  window.BookState = {
    get: loadState,
    markExplored(chNum) {
      const s = loadState();
      if (!s.explored.includes(chNum)) {
        s.explored.push(chNum);
        saveState(s);
      }
      refreshProgressUI();
    },
    toggleExplored(chNum) {
      const s = loadState();
      const idx = s.explored.indexOf(chNum);
      if (idx >= 0) s.explored.splice(idx, 1);
      else s.explored.push(chNum);
      saveState(s);
      refreshProgressUI();
      return s.explored.includes(chNum);
    },
    markSimRun(chNum) {
      const s = loadState();
      if (!s.simsRun.includes(chNum)) {
        s.simsRun.push(chNum);
        saveState(s);
        refreshProgressUI();
      }
    },
    chapters: ALL_CHAPTERS,
    parts: BOOK_PARTS
  };

  function getBasePath() {
    return document.body.dataset.basePath || ".";
  }

  function getCurrentChapterNum() {
    const raw = document.body.dataset.chapter;
    return raw ? parseInt(raw, 10) : null;
  }

  function applyPreferences() {
    const s = loadState();
    document.documentElement.setAttribute("data-theme", s.theme || "light");
    document.documentElement.setAttribute("data-font-size", s.fontSize || "normal");
  }

  function buildChrome() {
    const base = getBasePath();
    const curCh = getCurrentChapterNum();
    const curPage = document.body.dataset.page || "home";
    const curObj = curCh ? ALL_CHAPTERS.find((c) => c.num === curCh) : null;

    // Progress bar
    const progressRail = document.createElement("div");
    progressRail.className = "reading-progress-bar";
    progressRail.id = "reading-progress-bar";
    document.body.prepend(progressRail);

    // Header
    const header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = `
      <div class="header-inner">
        <div class="header-left">
          <button class="toc-toggle-btn" id="toc-open-btn" aria-label="Open book table of contents" aria-expanded="false">
            <span aria-hidden="true">&#9776;</span>
            <span>Chapters</span>
          </button>
          <a class="brand-link" href="${base}/index.html">
            <span class="brand-title">Cultivating Human Potential</span>
            <span class="brand-subtitle">AI &amp; Education Living Book</span>
          </a>
        </div>
        <div class="header-center" id="header-context">
          ${curObj ? `${curObj.part} &middot; Ch. ${curObj.num}: ${curObj.title}` : (curPage === "toolkit" ? "Appendices & Educator Toolkit" : "15 Interactive Chapters &middot; 6 Parts")}
        </div>
        <div class="header-actions">
          <a class="header-nav-link ${curPage === "home" ? "active" : ""}" href="${base}/index.html">Overview</a>
          <a class="header-nav-link ${curPage === "toolkit" ? "active" : ""}" href="${base}/toolkit.html">Toolkit</a>
          <span class="progress-chip" id="header-progress-chip" title="Chapters explored">0/15</span>
          <button class="icon-btn" id="font-toggle-btn" title="Toggle reading text size" aria-label="Toggle text size">A+</button>
          <button class="icon-btn" id="theme-toggle-btn" title="Toggle dark reading mode" aria-label="Toggle dark or light theme">&#9790;</button>
        </div>
      </div>
    `;
    progressRail.after(header);

    // Backdrop + Slide-over Drawer
    const backdrop = document.createElement("div");
    backdrop.className = "drawer-backdrop";
    backdrop.id = "drawer-backdrop";

    const drawer = document.createElement("aside");
    drawer.className = "toc-drawer";
    drawer.id = "toc-drawer";
    drawer.setAttribute("aria-label", "Book Table of Contents");
    drawer.innerHTML = `
      <div class="drawer-header">
        <div>
          <h2 class="drawer-title">Table of Contents</h2>
          <div style="font-size:0.78rem;color:var(--ink-muted);" id="drawer-progress-text">0 of 15 chapters explored</div>
        </div>
        <button class="icon-btn" id="toc-close-btn" aria-label="Close table of contents">&times;</button>
      </div>
      <div class="drawer-search-wrap">
        <input type="search" id="toc-search-input" class="drawer-search" placeholder="Filter chapters or labs (press /)..." aria-label="Filter chapters" />
      </div>
      <nav class="drawer-body" id="toc-nav-list"></nav>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    renderTocList("");

    // Event wiring
    const openDrawer = () => {
      drawer.classList.add("open");
      backdrop.classList.add("open");
      document.getElementById("toc-open-btn").setAttribute("aria-expanded", "true");
      setTimeout(() => document.getElementById("toc-search-input")?.focus(), 180);
    };
    const closeDrawer = () => {
      drawer.classList.remove("open");
      backdrop.classList.remove("open");
      document.getElementById("toc-open-btn").setAttribute("aria-expanded", "false");
    };

    document.getElementById("toc-open-btn").addEventListener("click", openDrawer);
    document.getElementById("toc-close-btn").addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);

    document.getElementById("toc-search-input").addEventListener("input", (e) => {
      renderTocList(e.target.value.trim().toLowerCase());
    });

    // Theme toggle
    const themeBtn = document.getElementById("theme-toggle-btn");
    const syncThemeIcon = () => {
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      themeBtn.innerHTML = dark ? "&#9728;" : "&#9790;";
    };
    syncThemeIcon();
    themeBtn.addEventListener("click", () => {
      const s = loadState();
      s.theme = s.theme === "dark" ? "light" : "dark";
      saveState(s);
      applyPreferences();
      syncThemeIcon();
      window.dispatchEvent(new CustomEvent("book:themechange", { detail: s.theme }));
    });

    // Font toggle
    const fontBtn = document.getElementById("font-toggle-btn");
    fontBtn.addEventListener("click", () => {
      const s = loadState();
      s.fontSize = s.fontSize === "large" ? "normal" : "large";
      saveState(s);
      applyPreferences();
      fontBtn.textContent = s.fontSize === "large" ? "A-" : "A+";
    });
    if (loadState().fontSize === "large") fontBtn.textContent = "A-";

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      const tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") {
        if (e.key === "Escape") closeDrawer();
        return;
      }
      if (e.key === "Escape") closeDrawer();
      if (e.key === "/") {
        e.preventDefault();
        openDrawer();
      }
      if (curCh && e.key === "ArrowRight" && curCh < 15) {
        const nextSlug = `chapter-${String(curCh + 1).padStart(2, "0")}.html`;
        window.location.href = `${base}/chapters/${nextSlug}`;
      }
      if (curCh && e.key === "ArrowLeft" && curCh > 1) {
        const prevSlug = `chapter-${String(curCh - 1).padStart(2, "0")}.html`;
        window.location.href = `${base}/chapters/${prevSlug}`;
      }
    });

    // Scroll reading progress
    window.addEventListener(
      "scroll",
      () => {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
        progressRail.style.width = pct.toFixed(1) + "%";
      },
      { passive: true }
    );

    // Chapter completion button if present
    const completeBtn = document.getElementById("chapter-complete-btn");
    if (completeBtn && curCh) {
      completeBtn.addEventListener("click", () => {
        const done = window.BookState.toggleExplored(curCh);
        syncCompleteButton(completeBtn, done);
      });
      syncCompleteButton(completeBtn, loadState().explored.includes(curCh));
    }

    refreshProgressUI();
  }

  function syncCompleteButton(btn, done) {
    if (done) {
      btn.className = "btn btn-sage";
      btn.innerHTML = "&#10003; Chapter Explored";
    } else {
      btn.className = "btn btn-primary";
      btn.innerHTML = "Mark Chapter Explored";
    }
  }

  function renderTocList(query) {
    const nav = document.getElementById("toc-nav-list");
    if (!nav) return;
    const base = getBasePath();
    const curCh = getCurrentChapterNum();
    const curPage = document.body.dataset.page || "home";
    const s = loadState();

    let html = `
      <a class="toc-item ${curPage === "home" ? "active" : ""}" href="${base}/index.html">
        <span class="toc-num">00</span>
        <span>Book Cover, Preface &amp; Living Atlas</span>
      </a>
    `;

    BOOK_PARTS.forEach((p) => {
      const matching = p.chapters.filter((c) => {
        if (!query) return true;
        return (
          c.title.toLowerCase().includes(query) ||
          c.sim.toLowerCase().includes(query) ||
          p.title.toLowerCase().includes(query) ||
          String(c.num) === query
        );
      });
      if (!matching.length) return;
      html += `<div class="toc-part-label">${p.part}: ${p.title}</div>`;
      matching.forEach((c) => {
        const done = s.explored.includes(c.num);
        const numStr = String(c.num).padStart(2, "0");
        html += `
          <a class="toc-item ${curCh === c.num ? "active" : ""}" href="${base}/chapters/${c.slug}.html">
            <span class="toc-num">${numStr}</span>
            <span>${c.title}</span>
            ${done ? '<span class="toc-check" title="Explored">&#10003;</span>' : ""}
          </a>
        `;
      });
    });

    if (!query || "toolkit appendices glossary g5 prompt integrity".includes(query)) {
      html += `
        <div class="toc-part-label">Resources &amp; Practice</div>
        <a class="toc-item ${curPage === "toolkit" ? "active" : ""}" href="${base}/toolkit.html">
          <span class="toc-num">TK</span>
          <span>Educator Toolkit, G5 Blueprint &amp; Glossary</span>
        </a>
      `;
    }

    nav.innerHTML = html;
  }

  function refreshProgressUI() {
    const s = loadState();
    const count = s.explored.length;
    const chip = document.getElementById("header-progress-chip");
    if (chip) chip.textContent = `${count}/15`;
    const drawerText = document.getElementById("drawer-progress-text");
    if (drawerText) {
      drawerText.textContent = `${count} of 15 chapters explored · ${s.simsRun.length} labs run`;
    }
    const homeProgressFill = document.getElementById("home-progress-fill");
    const homeProgressLabel = document.getElementById("home-progress-label");
    if (homeProgressFill && homeProgressLabel) {
      const pct = Math.round((count / 15) * 100);
      homeProgressFill.style.width = pct + "%";
      homeProgressLabel.textContent = `${count} of 15 chapters explored (${pct}%) · ${s.simsRun.length} interactive labs completed`;
    }
    // Update chapter card status dots on home page
    document.querySelectorAll("[data-chapter-dot]").forEach((el) => {
      const n = parseInt(el.dataset.chapterDot, 10);
      el.textContent = s.explored.includes(n) ? "✓ Explored" : "";
    });
    const searchVal = document.getElementById("toc-search-input")?.value?.trim().toLowerCase() || "";
    renderTocList(searchVal);
  }

  applyPreferences();
  document.addEventListener("DOMContentLoaded", buildChrome);
})();
