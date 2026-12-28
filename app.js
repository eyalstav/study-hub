(function () {
  'use strict';

  const STORAGE_KEY = 'linear_algebra_20109_hub_v1';
  const CHAPTER_DATA = window.CHAPTER_DATA || {};
  const SYLLABUS = window.SYLLABUS || [];

  // =============================
  // State Persistence
  // =============================
  const defaultState = {
    chapterId: 'ch01',
    slideIndex: 0,
    completedSlides: {}, // { 'ch01:0': true }
    exerciseStatus: {},  // { 'ch01-ex1': 'solved' | 'review' }
    quickChecks: {},     // { 'ch01-qc1': true }
    flaggedCards: {},    // { 'ch01:1.2.1:שדה (Field)': true }
    tfStatus: {},        // { 'tf-01': 'correct' | 'wrong' }
    tfReview: {},        // { 'tf-01': true }
    ttsRate: 1,
    ttsVoiceURI: '',
    theme: 'light'
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        completedSlides: parsed.completedSlides || {},
        exerciseStatus: parsed.exerciseStatus || {},
        quickChecks: parsed.quickChecks || {},
        flaggedCards: parsed.flaggedCards || {},
        tfStatus: parsed.tfStatus || {},
        tfReview: parsed.tfReview || {},
        ttsRate: Number(parsed.ttsRate) || 1,
        ttsVoiceURI: typeof parsed.ttsVoiceURI === 'string' ? parsed.ttsVoiceURI : ''
      };
    } catch {
      return { ...defaultState };
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  // Apply theme
  document.documentElement.setAttribute('data-theme', state.theme);

  // =============================
  // DOM References
  // =============================
  const appShell = document.querySelector('.app-shell');
  const sidebarNav = document.getElementById('sidebarNav');
  const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
  const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
  const sidebarBackdrop = document.getElementById('sidebarBackdrop');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const resetProgressBtn = document.getElementById('resetProgressBtn');
  const markCompleteBtn = document.getElementById('markCompleteBtn');
  const crumbChapter = document.getElementById('crumbChapter');
  const crumbSlide = document.getElementById('crumbSlide');
  const slideDots = document.getElementById('slideDots');
  const slideProgressFill = document.getElementById('slideProgressFill');
  const slideScroll = document.getElementById('slideScroll');
  const slideContainer = document.getElementById('slideContainer');
  const prevSlideBtn = document.getElementById('prevSlideBtn');
  const nextSlideBtn = document.getElementById('nextSlideBtn');
  const slideCounter = document.getElementById('slideCounter');
  const overallProgressText = document.getElementById('overallProgressText');
  const overallProgressFill = document.getElementById('overallProgressFill');
  const overallProgressSub = document.getElementById('overallProgressSub');

  // Auto-collapse sidebar on narrow viewports
  if (window.innerWidth <= 900) {
    appShell.classList.add('sidebar-collapsed');
  }

  // =============================
  // KaTeX Helper
  // =============================
  function fixSvgHebrewBidi(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('svg text').forEach((el) => {
      if (/[\u0590-\u05FF]/.test(el.textContent || '')) {
        el.setAttribute('direction', 'rtl');
        el.style.unicodeBidi = 'isolate';
      }
    });
  }

  function renderMath(el) {
    if (typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false,
        strict: false
      });
    } catch (err) {
      console.warn('KaTeX render error:', err);
    }
  }

  // =============================
  // Progress Helpers
  // =============================
  function getSlidesForChapter(chapterId) {
    const ch = CHAPTER_DATA[chapterId];
    return ch && Array.isArray(ch.slides) ? ch.slides : null;
  }

  function countChapterProgress(chapterId) {
    const slides = getSlidesForChapter(chapterId);
    if (!slides) return { done: 0, total: 0 };
    let done = 0;
    for (let i = 0; i < slides.length; i++) {
      if (state.completedSlides[`${chapterId}:${i}`]) done++;
    }
    return { done, total: slides.length };
  }

  function updateOverallProgress() {
    let totalDone = 0;
    let totalSlides = 0;
    SYLLABUS.forEach((item) => {
      if (item.id === 'review_hub') return;
      const p = countChapterProgress(item.id);
      totalDone += p.done;
      totalSlides += p.total;
    });
    const pct = totalSlides ? Math.round((totalDone / totalSlides) * 100) : 0;
    overallProgressText.textContent = `${pct}%`;
    overallProgressFill.style.width = `${pct}%`;
    overallProgressSub.textContent = `${totalDone} מתוך ${totalSlides} שקפים הושלמו (בפרקים הפעילים)`;
  }

  function makeCardKey(chapterId, item) {
    return `${chapterId}:${item.ref || ''}:${item.title || ''}`;
  }

  function collectReviewItems() {
    const exercises = [];
    const cards = [];
    const tfItems = [];
    SYLLABUS.forEach((meta) => {
      if (meta.id === 'review_hub') return;
      const ch = CHAPTER_DATA[meta.id];
      if (!ch || !Array.isArray(ch.slides)) return;
      ch.slides.forEach((slide, slideIdx) => {
        (slide.blocks || []).forEach((block) => {
          if (block.type === 'exercises') {
            (block.items || []).forEach((ex) => {
              if (state.exerciseStatus[ex.id] === 'review') {
                exercises.push({ ex, chapterId: meta.id, chapterLabel: meta.shortLabel || meta.title, slideIdx });
              }
            });
          } else if (block.type === 'definitions_deck') {
            (block.items || []).forEach((item) => {
              const key = makeCardKey(meta.id, item);
              if (state.flaggedCards[key]) {
                cards.push({ item, key, chapterId: meta.id, chapterLabel: meta.shortLabel || meta.title, slideIdx });
              }
            });
          } else if (block.type === 'tf_arena') {
            (block.items || []).forEach((tf) => {
              if (state.tfStatus[tf.id] === 'wrong' || state.tfReview[tf.id]) {
                tfItems.push({ tf, chapterId: meta.id, chapterLabel: meta.shortLabel || meta.title, slideIdx });
              }
            });
          }
        });
      });
    });
    return { exercises, cards, tfItems, total: exercises.length + cards.length + tfItems.length };
  }

  // =============================
  // Sidebar Rendering
  // =============================
  function renderSidebar() {
    const groups = [];
    const groupMap = {};
    SYLLABUS.forEach((ch) => {
      if (!groupMap[ch.group]) {
        groupMap[ch.group] = [];
        groups.push(ch.group);
      }
      groupMap[ch.group].push(ch);
    });

    sidebarNav.innerHTML = '';
    groups.forEach((groupName) => {
      const lbl = document.createElement('div');
      lbl.className = 'nav-group-label';
      lbl.textContent = groupName;
      sidebarNav.appendChild(lbl);

      groupMap[groupName].forEach((ch) => {
        const slides = getSlidesForChapter(ch.id);
        const prog = countChapterProgress(ch.id);
        const btn = document.createElement('button');
        btn.className = 'chapter-item';
        if (ch.id === state.chapterId) btn.classList.add('active');
        if (!slides) btn.classList.add('planned');

        let statusHtml = '';
        if (ch.id === 'review_hub') {
          const revCount = collectReviewItems().total;
          statusHtml = revCount > 0
            ? `<span class="chapter-status status-review">⭐ ${revCount}</span>`
            : `<span class="chapter-status status-done">✓ נקי</span>`;
        } else if (!slides) {
          statusHtml = `<span class="chapter-status status-planned">שלב הבא</span>`;
        } else if (prog.done === prog.total && prog.total > 0) {
          statusHtml = `<span class="chapter-status status-done">✓ הושלם</span>`;
        } else {
          statusHtml = `<span class="chapter-status status-ready">${prog.done}/${prog.total}</span>`;
        }

        btn.innerHTML = `
          <span class="chapter-num">${ch.badge}</span>
          <span class="chapter-info">
            <div class="chapter-title">${ch.title}</div>
            <div class="chapter-meta">${ch.subtitle || ''}</div>
          </span>
          ${statusHtml}
        `;
        btn.addEventListener('click', () => {
          state.chapterId = ch.id;
          state.slideIndex = 0;
          saveState();
          renderAll();
          if (window.innerWidth <= 900) {
            appShell.classList.add('sidebar-collapsed');
          }
        });
        sidebarNav.appendChild(btn);
      });
    });

    updateOverallProgress();
  }

  // =============================
  // Block Renderers
  // =============================
  function renderConceptVisual(visual) {
    if (!visual || (!visual.svg && !visual.html)) return '';
    const dir = visual.dir || 'ltr';
    return `
      <figure class="concept-visual">
        ${visual.title ? `<div class="concept-visual-title">👁️ ${visual.title}</div>` : ''}
        <div class="concept-visual-body" dir="${dir}">${visual.svg || visual.html || ''}</div>
        ${visual.caption ? `<figcaption class="concept-visual-caption">${visual.caption}</figcaption>` : ''}
      </figure>
    `;
  }

  function renderVideosBlock(block) {
    const isFile = window.location.protocol === 'file:';
    const bannerHtml = isFile
      ? `<div class="file-protocol-banner">
           💡 <strong>כדי לנגן את הסרטונים בתוך הדף (ללא Error 153):</strong> YouTube חוסם נגנים מוטמעים מקובץ מקומי (<code>file://</code>).
           כרגע מוצגות תמונות ממוזערות שנפתחות בלחיצה ישירה ביוטיוב. לניגון ישירות בתוך האתר, הפעל לחיצה כפולה על <code>start-study-hub.bat</code> שבתיקיית <code>study-hub</code>!
         </div>`
      : '';

    const cards = block.items.map((v) => {
      const langClass = v.lang === 'he' ? 'lang-he' : 'lang-en';
      const langLabel = v.lang === 'he' ? 'עברית' : 'אנגלית + כתוביות';
      const mediaHtml = isFile
        ? `<a class="yt-thumb-link" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer" aria-label="צפה ב-${escapeAttr(v.title)}">
             <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${escapeAttr(v.title)}" loading="lazy">
             <span class="yt-play-btn">▶</span>
           </a>`
        : `<iframe
             src="https://www.youtube-nocookie.com/embed/${v.id}?rel=0"
             title="${escapeAttr(v.title)}"
             referrerpolicy="strict-origin-when-cross-origin"
             loading="lazy"
             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
             allowfullscreen>
           </iframe>`;

      return `
        <div class="video-card">
          <div class="video-embed-wrap">${mediaHtml}</div>
          <div class="video-meta">
            <div class="video-badges">
              <span class="lang-pill ${langClass}">${langLabel}</span>
              <span class="video-channel">${v.channel}</span>
            </div>
            <div class="video-title">${v.title}</div>
            <div class="video-note">${v.note}</div>
            <a class="video-link-btn" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer">
              פתח ביוטיוב ↗
            </a>
          </div>
        </div>
      `;
    }).join('');

    return `
      <section class="videos-section">
        <h3>${block.heading || '🎬 סרטוני יוטיוב מומלצים לפרק'}</h3>
        ${block.intro ? `<p style="color:var(--text-muted);font-size:0.9rem;margin-top:-4px;">${block.intro}</p>` : ''}
        ${bannerHtml}
        <div class="videos-grid">${cards}</div>
      </section>
    `;
  }

  function renderDefinitionsDeck(block, container) {
    const wrap = document.createElement('div');
    const toolbar = document.createElement('div');
    toolbar.className = 'deck-toolbar';
    toolbar.innerHTML = `
      <div class="deck-filters">
        <button class="filter-chip active" data-filter="all">הכל (${block.items.length})</button>
        <button class="filter-chip" data-filter="def">הגדרות</button>
        <button class="filter-chip" data-filter="thm">משפטים וטענות</button>
        <button class="filter-chip" data-filter="cor">מסקנות ולמות</button>
        <button class="filter-chip" data-filter="flagged">⭐ לחזרה</button>
      </div>
      <div style="display:flex;gap:6px;">
        <button class="secondary-btn" data-action="hide-all">הסתר הכל לבחינה עצמית</button>
        <button class="secondary-btn" data-action="show-all">הצג הכל</button>
      </div>
    `;
    wrap.appendChild(toolbar);

    const grid = document.createElement('div');
    grid.className = 'flashcards-grid';
    let currentFilter = 'all';

    function applyFilter() {
      let flaggedCount = 0;
      grid.querySelectorAll('.flashcard').forEach((card) => {
        const isFlagged = !!state.flaggedCards[card.dataset.cardKey];
        if (isFlagged) flaggedCount++;
        const show = currentFilter === 'all'
          || (currentFilter === 'flagged' ? isFlagged : card.dataset.kind === currentFilter);
        card.style.display = show ? '' : 'none';
      });
      const flaggedChip = toolbar.querySelector('[data-filter="flagged"]');
      if (flaggedChip) flaggedChip.textContent = flaggedCount ? `⭐ לחזרה (${flaggedCount})` : '⭐ לחזרה';
    }

    block.items.forEach((item) => {
      const kindMap = {
        def: { cls: 'kind-def', label: 'הגדרה' },
        thm: { cls: 'kind-thm', label: 'משפט / טענה' },
        cor: { cls: 'kind-cor', label: 'מסקנה / למה' }
      };
      const k = kindMap[item.kind] || kindMap.def;
      const cardKey = makeCardKey(state.chapterId, item);
      const isFlagged = !!state.flaggedCards[cardKey];
      const card = document.createElement('div');
      card.className = `flashcard ${isFlagged ? 'is-flagged' : ''}`;
      card.dataset.kind = item.kind;
      card.dataset.cardKey = cardKey;
      card.innerHTML = `
        <div class="flashcard-head">
          <div class="flashcard-title">${item.title}</div>
          <div class="flashcard-head-actions">
            <button type="button" class="card-star-btn ${isFlagged ? 'active' : ''}" title="סמן כרטיסייה לחזרה" aria-label="סמן לחזרה">${isFlagged ? '⭐' : '☆'}</button>
            <span class="flashcard-kind ${k.cls}">${item.ref ? item.ref : k.label}</span>
          </div>
        </div>
        <div class="flashcard-body">${item.body}</div>
        <div class="flashcard-prompt">👆 לחץ כדי לחשוף את הניסוח המלא מהספר</div>
      `;
      const starBtn = card.querySelector('.card-star-btn');
      starBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.flaggedCards[cardKey]) delete state.flaggedCards[cardKey];
        else state.flaggedCards[cardKey] = true;
        saveState();
        const now = !!state.flaggedCards[cardKey];
        card.classList.toggle('is-flagged', now);
        starBtn.classList.toggle('active', now);
        starBtn.textContent = now ? '⭐' : '☆';
        applyFilter();
        renderSidebar();
      });
      card.addEventListener('click', () => {
        card.classList.toggle('hidden-body');
      });
      grid.appendChild(card);
    });
    wrap.appendChild(grid);

    toolbar.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        toolbar.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        currentFilter = chip.dataset.filter;
        applyFilter();
      });
    });
    toolbar.querySelector('[data-action="hide-all"]').addEventListener('click', () => {
      grid.querySelectorAll('.flashcard').forEach((c) => c.classList.add('hidden-body'));
    });
    toolbar.querySelector('[data-action="show-all"]').addEventListener('click', () => {
      grid.querySelectorAll('.flashcard').forEach((c) => c.classList.remove('hidden-body'));
    });

    applyFilter();
    container.appendChild(wrap);
  }

  function buildExerciseCard(ex, idx, options = {}) {
    const levelInfo = {
      1: { cls: 'level-1', label: '🟢 רמה 1 · בסיס' },
      2: { cls: 'level-2', label: '🟡 רמה 2 · בינוני / טכני' },
      3: { cls: 'level-3', label: '🟠 רמה 3 · ממ״ן אמיתי' },
      4: { cls: 'level-4', label: '🔴 רמה 4 · רמת מבחן' }
    };
    const lvl = levelInfo[ex.level] || levelInfo[1];
    const curStatus = state.exerciseStatus[ex.id] || '';
    const hints = Array.isArray(ex.hints) && ex.hints.length
      ? ex.hints
      : (ex.hint ? [ex.hint] : []);
    const isMultiHint = hints.length > 1;

    const card = document.createElement('div');
    card.className = `exercise-card ${curStatus}`;
    card.dataset.level = String(ex.level);

    const hintBtnLabel = isMultiHint
      ? `💡 רמז 1 מתוך ${hints.length}`
      : '💡 הצג רמז';

    const hintsHtml = hints.length
      ? hints.map((h, hi) => `
          <div class="ex-panel ex-hint-panel ex-hint-step" data-hint-step="${hi}" style="display:none;">
            <div class="ex-panel-label">💡 רמז${isMultiHint ? ` · שלב ${hi + 1} מתוך ${hints.length}` : ''}</div>
            <div>${h}</div>
          </div>
        `).join('')
      : '';

    card.innerHTML = `
      <div class="ex-head">
        <div class="ex-badges">
          <span class="level-badge ${lvl.cls}">${lvl.label}</span>
          ${options.chapterLabel ? `<span class="source-badge">${options.chapterLabel}</span>` : ''}
          ${ex.source ? `<span class="source-badge">${ex.source}</span>` : ''}
          ${typeof idx === 'number' ? `<span style="font-size:0.82rem;color:var(--text-soft);font-weight:600;">שאלה ${idx + 1}</span>` : ''}
        </div>
        <div class="ex-status-btns">
          ${options.jumpFn ? `<button type="button" class="ex-stat-btn" data-action="jump" title="עבור לשקף המקור">↗ לפרק</button>` : ''}
          <button class="ex-stat-btn ${curStatus === 'solved' ? 'active-solved' : ''}" data-status="solved">✓ הצלחתי</button>
          <button class="ex-stat-btn ${curStatus === 'review' ? 'active-review' : ''}" data-status="review">↺ לחזרה</button>
        </div>
      </div>
      <div class="ex-question">${ex.question}</div>
      <div class="ex-actions">
        ${hints.length ? `<button class="secondary-btn" data-toggle="hint">${hintBtnLabel}</button>` : ''}
        <button class="primary-btn" data-toggle="sol">📝 הצג פתרון מלא מוסבר</button>
      </div>
      ${hintsHtml}
      <div class="ex-panel ex-sol-panel" data-panel="sol" style="display:none;">
        <div class="ex-panel-label">✅ פתרון מלא מוסבר</div>
        <div>${ex.solution}</div>
      </div>
    `;

    const hintBtn = card.querySelector('[data-toggle="hint"]');
    if (hintBtn && hints.length) {
      let revealed = 0;
      const stepPanels = card.querySelectorAll('[data-hint-step]');
      hintBtn.addEventListener('click', () => {
        if (revealed < hints.length) {
          stepPanels[revealed].style.display = 'block';
          revealed++;
          if (revealed < hints.length) {
            hintBtn.textContent = `💡 רמז ${revealed + 1} מתוך ${hints.length}`;
          } else {
            hintBtn.textContent = isMultiHint ? '💡 הסתר רמזים' : '💡 הסתר רמז';
          }
        } else {
          stepPanels.forEach((p) => { p.style.display = 'none'; });
          revealed = 0;
          hintBtn.textContent = hintBtnLabel;
        }
      });
    }

    const solBtn = card.querySelector('[data-toggle="sol"]');
    const solPanel = card.querySelector('[data-panel="sol"]');
    solBtn.addEventListener('click', () => {
      const show = solPanel.style.display === 'none';
      solPanel.style.display = show ? 'block' : 'none';
      solBtn.textContent = show ? '📝 הסתר פתרון' : '📝 הצג פתרון מלא מוסבר';
    });

    const jumpBtn = card.querySelector('[data-action="jump"]');
    if (jumpBtn && options.jumpFn) {
      jumpBtn.addEventListener('click', options.jumpFn);
    }

    card.querySelectorAll('.ex-stat-btn[data-status]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const st = btn.dataset.status;
        if (state.exerciseStatus[ex.id] === st) {
          delete state.exerciseStatus[ex.id];
        } else {
          state.exerciseStatus[ex.id] = st;
        }
        saveState();
        const now = state.exerciseStatus[ex.id] || '';
        card.classList.remove('solved', 'review');
        if (now) card.classList.add(now);
        card.querySelectorAll('.ex-stat-btn[data-status]').forEach((b) => {
          b.classList.toggle('active-solved', b.dataset.status === 'solved' && now === 'solved');
          b.classList.toggle('active-review', b.dataset.status === 'review' && now === 'review');
        });
        if (options.onStatusChange) options.onStatusChange(now);
        renderSidebar();
      });
    });

    return card;
  }

  function renderExercisesBlock(block, container) {
    const wrap = document.createElement('div');
    const toolbar = document.createElement('div');
    toolbar.className = 'exercises-toolbar';
    toolbar.innerHTML = `
      <div class="deck-filters">
        <button class="filter-chip active" data-lvl="all">כל הרמות (${block.items.length})</button>
        <button class="filter-chip" data-lvl="1">🟢 בסיס</button>
        <button class="filter-chip" data-lvl="2">🟡 בינוני</button>
        <button class="filter-chip" data-lvl="3">🟠 ממ״ן</button>
        <button class="filter-chip" data-lvl="4">🔴 מבחן</button>
      </div>
      <div class="ex-progress-summary" style="font-size:0.84rem;font-weight:700;color:var(--text-muted);"></div>
    `;
    wrap.appendChild(toolbar);

    const list = document.createElement('div');
    list.className = 'exercise-list';

    function updateSummary() {
      let solved = 0;
      let review = 0;
      block.items.forEach((ex) => {
        const s = state.exerciseStatus[ex.id];
        if (s === 'solved') solved++;
        else if (s === 'review') review++;
      });
      toolbar.querySelector('.ex-progress-summary').textContent =
        `✓ הצלחת: ${solved}/${block.items.length} · ↺ לחזרה: ${review}`;
    }

    block.items.forEach((ex, idx) => {
      list.appendChild(buildExerciseCard(ex, idx, { onStatusChange: updateSummary }));
    });

    wrap.appendChild(list);

    toolbar.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        toolbar.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        const lvl = chip.dataset.lvl;
        list.querySelectorAll('.exercise-card').forEach((c) => {
          c.style.display = (lvl === 'all' || c.dataset.level === lvl) ? '' : 'none';
        });
      });
    });

    updateSummary();
    container.appendChild(wrap);
  }

  // =============================
  // True / False ("הוכח או הפרך") Arena
  // =============================
  function buildTFCard(tf, options = {}) {
    const status = state.tfStatus[tf.id] || '';
    const isFlagged = !!state.tfReview[tf.id];
    const card = document.createElement('div');
    card.className = `tf-card ${status ? `tf-${status}` : ''} ${isFlagged ? 'is-flagged' : ''}`;
    card.dataset.chapter = tf.chapter || '';
    card.dataset.id = tf.id;

    card.innerHTML = `
      <div class="tf-head">
        <div class="ex-badges">
          <span class="source-badge">${tf.chapter}</span>
          ${status === 'correct' ? '<span class="cv-badge-ok">✓ נכון</span>' : ''}
          ${status === 'wrong' ? '<span class="cv-badge-no">✗ טעית — לחזרה</span>' : ''}
        </div>
        <div class="ex-status-btns">
          ${options.jumpFn ? `<button type="button" class="ex-stat-btn" data-action="jump">↗ לזירה</button>` : ''}
          <button type="button" class="card-star-btn ${isFlagged ? 'active' : ''}" data-action="star" title="סמן טענה לחזרה" aria-label="סמן טענה לחזרה">${isFlagged ? '⭐' : '☆'}</button>
        </div>
      </div>
      <div class="tf-statement">${tf.statement}</div>
      <div class="tf-actions">
        <button type="button" class="tf-btn tf-btn-true" data-choice="true">✅ אמת</button>
        <button type="button" class="tf-btn tf-btn-false" data-choice="false">❌ שקר</button>
        <button type="button" class="ghost-btn tf-retry-btn" data-action="retry" style="${status ? '' : 'display:none;'}">↺ נסה שוב</button>
      </div>
      <div class="tf-explanation" style="display:${status ? 'block' : 'none'};">${tf.explanation}</div>
    `;

    function syncVisual() {
      const st = state.tfStatus[tf.id] || '';
      const fl = !!state.tfReview[tf.id];
      card.className = `tf-card ${st ? `tf-${st}` : ''} ${fl ? 'is-flagged' : ''}`;
      const exp = card.querySelector('.tf-explanation');
      const retry = card.querySelector('[data-action="retry"]');
      const star = card.querySelector('[data-action="star"]');
      const badges = card.querySelector('.ex-badges');
      badges.innerHTML = `<span class="source-badge">${tf.chapter}</span>`
        + (st === 'correct' ? ' <span class="cv-badge-ok">✓ נכון</span>' : '')
        + (st === 'wrong' ? ' <span class="cv-badge-no">✗ טעית — לחזרה</span>' : '');
      exp.style.display = st ? 'block' : 'none';
      retry.style.display = st ? '' : 'none';
      star.classList.toggle('active', fl);
      star.textContent = fl ? '⭐' : '☆';
    }

    card.querySelectorAll('.tf-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.dataset.choice === 'true';
        const ok = chosen === tf.answer;
        state.tfStatus[tf.id] = ok ? 'correct' : 'wrong';
        saveState();
        syncVisual();
        if (options.onChange) options.onChange();
        renderSidebar();
      });
    });

    card.querySelector('[data-action="retry"]').addEventListener('click', () => {
      delete state.tfStatus[tf.id];
      saveState();
      syncVisual();
      if (options.onChange) options.onChange();
      renderSidebar();
    });

    card.querySelector('[data-action="star"]').addEventListener('click', () => {
      if (state.tfReview[tf.id]) delete state.tfReview[tf.id];
      else state.tfReview[tf.id] = true;
      saveState();
      syncVisual();
      if (options.onChange) options.onChange();
      renderSidebar();
    });

    const jumpBtn = card.querySelector('[data-action="jump"]');
    if (jumpBtn && options.jumpFn) jumpBtn.addEventListener('click', options.jumpFn);

    return card;
  }

  function renderTFArenaBlock(block, container) {
    const wrap = document.createElement('div');
    const items = block.items || [];
    const chapters = [...new Set(items.map((x) => x.chapter))];

    const toolbar = document.createElement('div');
    toolbar.className = 'exercises-toolbar tf-toolbar';
    toolbar.innerHTML = `
      <div class="deck-filters">
        <button class="filter-chip active" data-tff="all">הכל (${items.length})</button>
        <button class="filter-chip" data-tff="unanswered">לא נפתרו</button>
        <button class="filter-chip" data-tff="flagged">טעויות + ⭐</button>
        <select class="tf-chapter-select" aria-label="סינון לפי פרק">
          <option value="all">כל הפרקים</option>
          ${chapters.map((c) => `<option value="${c}">${c}</option>`).join('')}
        </select>
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        <span class="tf-summary" style="font-size:0.84rem;font-weight:700;color:var(--text-muted);"></span>
        <button type="button" class="secondary-btn" data-action="reset-tf">↺ אפס אמת/שקר</button>
      </div>
    `;
    wrap.appendChild(toolbar);

    const list = document.createElement('div');
    list.className = 'tf-list';
    wrap.appendChild(list);

    let modeFilter = 'all';
    let chFilter = 'all';

    function updateSummaryAndFilter() {
      let correct = 0;
      let wrong = 0;
      items.forEach((tf) => {
        const s = state.tfStatus[tf.id];
        if (s === 'correct') correct++;
        else if (s === 'wrong') wrong++;
      });
      toolbar.querySelector('.tf-summary').textContent = `✓ נכון: ${correct}/${items.length} · ✗ טעויות: ${wrong}`;

      list.querySelectorAll('.tf-card').forEach((card) => {
        const id = card.dataset.id;
        const st = state.tfStatus[id] || '';
        const isFlagged = !!state.tfReview[id];
        const okMode = modeFilter === 'all'
          || (modeFilter === 'unanswered' && !st)
          || (modeFilter === 'flagged' && (st === 'wrong' || isFlagged));
        const okCh = chFilter === 'all' || card.dataset.chapter === chFilter;
        card.style.display = (okMode && okCh) ? '' : 'none';
      });
    }

    items.forEach((tf) => {
      list.appendChild(buildTFCard(tf, { onChange: updateSummaryAndFilter }));
    });

    toolbar.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        toolbar.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        modeFilter = chip.dataset.tff;
        updateSummaryAndFilter();
      });
    });

    toolbar.querySelector('.tf-chapter-select').addEventListener('change', (e) => {
      chFilter = e.target.value;
      updateSummaryAndFilter();
    });

    toolbar.querySelector('[data-action="reset-tf"]').addEventListener('click', () => {
      if (!confirm('לאפס את כל תשובות האמת/שקר והסימונים בזירה?')) return;
      items.forEach((tf) => {
        delete state.tfStatus[tf.id];
        delete state.tfReview[tf.id];
      });
      saveState();
      renderSlide();
      renderSidebar();
    });

    updateSummaryAndFilter();
    container.appendChild(wrap);
  }

  // =============================
  // Weakness Review Hub ("מרתון חיזוק חולשות")
  // =============================
  function jumpToSlide(chapterId, slideIdx) {
    state.chapterId = chapterId;
    state.slideIndex = slideIdx || 0;
    saveState();
    renderAll();
    if (window.innerWidth <= 900) appShell.classList.add('sidebar-collapsed');
  }

  function renderReviewHubBlock(block, container) {
    const data = collectReviewItems();
    const wrap = document.createElement('div');
    wrap.className = 'review-hub';

    if (data.total === 0) {
      wrap.innerHTML = `
        <div class="review-empty">
          <div style="font-size:2.4rem;margin-bottom:8px;">🎉</div>
          <h3 style="margin:0 0 8px;">אין כרגע חולשות מסומנות!</h3>
          <p style="margin:0 auto;max-width:440px;color:var(--text-muted);line-height:1.6;">
            בזמן הלמידה תוכל ללחוץ על <strong>↺ לחזרה</strong> בכל תרגיל, על <strong>☆</strong> בכרטיסיות ההגדרות, או לטעות/לסמן כוכב בזירת ה<strong>אמת/שקר</strong> — וכל מה שצריך חיזוק ייאסף כאן אוטומטית למרתון מרוכז.
          </p>
          <div style="margin-top:16px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="primary-btn" data-jump="tf_arena">⚖️ עבור לזירת אמת/שקר</button>
            <button type="button" class="secondary-btn" data-jump="exams">★ עבור למבחנים אמיתיים</button>
          </div>
        </div>
      `;
      wrap.querySelectorAll('[data-jump]').forEach((b) => {
        b.addEventListener('click', () => jumpToSlide(b.dataset.jump, 0));
      });
      container.appendChild(wrap);
      return;
    }

    const summary = document.createElement('div');
    summary.className = 'review-summary-grid';
    summary.innerHTML = `
      <div class="review-stat-card"><strong>${data.total}</strong><span>סה״כ פריטים לחיזוק</span></div>
      <div class="review-stat-card"><strong>${data.exercises.length}</strong><span>תרגילים (↺ לחזרה)</span></div>
      <div class="review-stat-card"><strong>${data.cards.length}</strong><span>כרטיסיות הגדרה (⭐)</span></div>
      <div class="review-stat-card"><strong>${data.tfItems.length}</strong><span>טענות אמת/שקר</span></div>
    `;
    wrap.appendChild(summary);

    const tabs = document.createElement('div');
    tabs.className = 'deck-filters';
    tabs.style.marginBottom = '14px';
    tabs.innerHTML = `
      <button class="filter-chip active" data-rtab="all">הכל (${data.total})</button>
      ${data.exercises.length ? `<button class="filter-chip" data-rtab="exercises">תרגילים (${data.exercises.length})</button>` : ''}
      ${data.cards.length ? `<button class="filter-chip" data-rtab="cards">כרטיסיות (${data.cards.length})</button>` : ''}
      ${data.tfItems.length ? `<button class="filter-chip" data-rtab="tf">אמת/שקר (${data.tfItems.length})</button>` : ''}
    `;
    wrap.appendChild(tabs);

    const sectionsWrap = document.createElement('div');
    wrap.appendChild(sectionsWrap);

    if (data.exercises.length) {
      const sec = document.createElement('section');
      sec.className = 'review-section';
      sec.dataset.rsec = 'exercises';
      sec.innerHTML = `<h3 class="review-section-title">📝 תרגילים לחזרה (${data.exercises.length})</h3>`;
      const list = document.createElement('div');
      list.className = 'exercise-list';
      data.exercises.forEach(({ ex, chapterId, chapterLabel, slideIdx }) => {
        list.appendChild(buildExerciseCard(ex, undefined, {
          chapterLabel,
          jumpFn: () => jumpToSlide(chapterId, slideIdx),
          onStatusChange: (now) => { if (now !== 'review') renderSlide(); }
        }));
      });
      sec.appendChild(list);
      sectionsWrap.appendChild(sec);
    }

    if (data.cards.length) {
      const sec = document.createElement('section');
      sec.className = 'review-section';
      sec.dataset.rsec = 'cards';
      sec.innerHTML = `<h3 class="review-section-title">⭐ כרטיסיות הגדרה ומשפטים (${data.cards.length})</h3>`;
      const grid = document.createElement('div');
      grid.className = 'flashcards-grid';
      data.cards.forEach(({ item, key, chapterId, chapterLabel, slideIdx }) => {
        const card = document.createElement('div');
        card.className = 'flashcard is-flagged';
        card.innerHTML = `
          <div class="flashcard-head">
            <div class="flashcard-title">${item.title}</div>
            <div class="flashcard-head-actions">
              <button type="button" class="ex-stat-btn" data-action="jump" title="עבור לפרק">↗ ${chapterLabel}</button>
              <button type="button" class="card-star-btn active" data-action="unstar" title="הסר מחיזוק חולשות">⭐</button>
            </div>
          </div>
          <div class="flashcard-body">${item.body}</div>
          <div class="flashcard-prompt">👆 לחץ להסתרה / חשיפה</div>
        `;
        card.querySelector('[data-action="jump"]').addEventListener('click', (e) => {
          e.stopPropagation();
          jumpToSlide(chapterId, slideIdx);
        });
        card.querySelector('[data-action="unstar"]').addEventListener('click', (e) => {
          e.stopPropagation();
          delete state.flaggedCards[key];
          saveState();
          renderAll();
        });
        card.addEventListener('click', () => card.classList.toggle('hidden-body'));
        grid.appendChild(card);
      });
      sec.appendChild(grid);
      sectionsWrap.appendChild(sec);
    }

    if (data.tfItems.length) {
      const sec = document.createElement('section');
      sec.className = 'review-section';
      sec.dataset.rsec = 'tf';
      sec.innerHTML = `<h3 class="review-section-title">⚖️ טענות אמת/שקר לחזרה (${data.tfItems.length})</h3>`;
      const list = document.createElement('div');
      list.className = 'tf-list';
      data.tfItems.forEach(({ tf, chapterId, slideIdx }) => {
        list.appendChild(buildTFCard(tf, {
          jumpFn: () => jumpToSlide(chapterId, slideIdx),
          onChange: () => renderSidebar()
        }));
      });
      sec.appendChild(list);
      sectionsWrap.appendChild(sec);
    }

    tabs.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        tabs.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        const t = chip.dataset.rtab;
        sectionsWrap.querySelectorAll('[data-rsec]').forEach((s) => {
          s.style.display = (t === 'all' || s.dataset.rsec === t) ? '' : 'none';
        });
      });
    });

    container.appendChild(wrap);
  }

  // =============================
  // Widget 1: Exact Gaussian Elimination Sandbox (R and Z_5)
  // =============================
  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b !== 0) { const t = a % b; a = b; b = t; }
    return a || 1;
  }

  function makeField(mod) {
    if (mod === 0) {
      // Exact Rational numbers Q (displayed cleanly for R)
      const norm = (n, d = 1) => {
        if (n === 0) return { n: 0, d: 1 };
        if (d < 0) { n = -n; d = -d; }
        const g = gcd(n, d);
        return { n: n / g, d: d / g };
      };
      return {
        isFinite: false,
        name: 'ℝ',
        fromNum: (x) => norm(x, 1),
        parse: (s) => {
          s = String(s).trim();
          if (!s) return null;
          if (s.includes('/')) {
            const parts = s.split('/');
            if (parts.length !== 2) return null;
            const n = parseInt(parts[0].trim(), 10);
            const d = parseInt(parts[1].trim(), 10);
            if (!Number.isFinite(n) || !Number.isFinite(d) || d === 0) return null;
            return norm(n, d);
          }
          const n = Number(s);
          if (!Number.isFinite(n)) return null;
          // Handle simple decimals
          if (!Number.isInteger(n)) {
            const str = String(n);
            const dec = str.split('.')[1] || '';
            const scale = Math.pow(10, dec.length);
            return norm(Math.round(n * scale), scale);
          }
          return norm(n, 1);
        },
        isZero: (a) => a.n === 0,
        isOne: (a) => a.n === 1 && a.d === 1,
        add: (a, b) => norm(a.n * b.d + b.n * a.d, a.d * b.d),
        sub: (a, b) => norm(a.n * b.d - b.n * a.d, a.d * b.d),
        mul: (a, b) => norm(a.n * b.n, a.d * b.d),
        inv: (a) => norm(a.d, a.n),
        neg: (a) => norm(-a.n, a.d),
        fmt: (a) => a.d === 1 ? String(a.n) : `${a.n}/${a.d}`
      };
    } else {
      // Finite field Z_mod (prime, e.g., Z_5)
      const fix = (x) => ((x % mod) + mod) % mod;
      const invTable = {};
      for (let i = 1; i < mod; i++) {
        for (let j = 1; j < mod; j++) {
          if ((i * j) % mod === 1) invTable[i] = j;
        }
      }
      return {
        isFinite: true,
        order: mod,
        name: `ℤ${mod === 5 ? '₅' : mod}`,
        fromNum: (x) => fix(x),
        parse: (s) => {
          const n = parseInt(String(s).trim(), 10);
          if (!Number.isFinite(n)) return null;
          return fix(n);
        },
        isZero: (a) => a === 0,
        isOne: (a) => a === 1,
        add: (a, b) => fix(a + b),
        sub: (a, b) => fix(a - b),
        mul: (a, b) => fix(a * b),
        inv: (a) => invTable[a],
        neg: (a) => fix(-a),
        fmt: (a) => String(a)
      };
    }
  }

  function renderRowReducerWidget(container) {
    const presets = [
      {
        id: 'unique',
        label: 'פתרון יחיד (3×3)',
        mod: 0,
        vars: ['x', 'y', 'z'],
        mat: [
          [1, 2, -1, 3],
          [2, 5, -1, 8],
          [-1, -1, 2, 1]
        ]
      },
      {
        id: 'infinite',
        label: 'אינסוף פתרונות (משתנה חופשי)',
        mod: 0,
        vars: ['x', 'y', 'z', 'w'],
        mat: [
          [1, 2, -3, -2, 3],
          [2, -2, -12, -10, -6],
          [0, 1, 1, 1, 2]
        ]
      },
      {
        id: 'none',
        label: 'מערכת סותרת (אין פתרון)',
        mod: 0,
        vars: ['x', 'y', 'z'],
        mat: [
          [1, 1, 1, 2],
          [2, 3, 1, 5],
          [1, 2, 0, 7]
        ]
      },
      {
        id: 'z5',
        label: 'מעל ℤ₅ (ממ״ן 11)',
        mod: 5,
        vars: ['x', 'y', 'z', 'w'],
        mat: [
          [2, 3, 3, 0, 4],
          [1, 2, 2, 3, 3],
          [1, 2, 2, 3, 3]
        ]
      }
    ];

    let activePreset = presets[0];
    let F = makeField(activePreset.mod);
    let mat = [];
    let history = [];
    let stack = [];

    function cloneMat(m) {
      return m.map((row) => row.map((v) => (typeof v === 'object' ? { ...v } : v)));
    }

    function loadPreset(p) {
      activePreset = p;
      F = makeField(p.mod);
      mat = p.mat.map((row) => row.map((x) => F.fromNum(x)));
      history = [];
      stack = [];
      draw();
    }

    function pushUndo() {
      stack.push(cloneMat(mat));
    }

    function analyzeMatrix() {
      const m = mat.length;
      const nCols = mat[0].length;
      const nVars = nCols - 1;
      const pivots = []; // { r, c }
      let prevC = -1;
      let isEchelon = true;
      let seenZeroRow = false;
      let contradictionRow = -1;

      for (let r = 0; r < m; r++) {
        let lead = -1;
        for (let c = 0; c < nVars; c++) {
          if (!F.isZero(mat[r][c])) { lead = c; break; }
        }
        const rhsZero = F.isZero(mat[r][nVars]);
        if (lead === -1) {
          if (!rhsZero) {
            contradictionRow = r;
            isEchelon = false;
          } else {
            seenZeroRow = true;
          }
        } else {
          if (seenZeroRow || lead <= prevC) isEchelon = false;
          prevC = lead;
          pivots.push({ r, c: lead });
        }
      }

      // Check RREF
      let isRref = isEchelon && contradictionRow === -1;
      if (isRref) {
        for (const p of pivots) {
          if (!F.isOne(mat[p.r][p.c])) { isRref = false; break; }
          for (let r = 0; r < m; r++) {
            if (r !== p.r && !F.isZero(mat[r][p.c])) { isRref = false; break; }
          }
        }
      }

      const pivotCols = new Set(pivots.map((p) => p.c));
      const boundVars = [];
      const freeVars = [];
      for (let c = 0; c < nVars; c++) {
        if (pivotCols.has(c)) boundVars.push(activePreset.vars[c]);
        else freeVars.push(activePreset.vars[c]);
      }

      return { m, nCols, nVars, pivots, isEchelon, isRref, contradictionRow, boundVars, freeVars };
    }

    function nextAutoStep() {
      const m = mat.length;
      const nVars = mat[0].length - 1;
      let rPivot = 0;

      for (let c = 0; c < nVars && rPivot < m; c++) {
        // Find non-zero in column c at or below rPivot
        let found = -1;
        for (let r = rPivot; r < m; r++) {
          if (!F.isZero(mat[r][c])) { found = r; break; }
        }
        if (found === -1) continue;

        if (found !== rPivot) {
          pushUndo();
          const tmp = mat[rPivot]; mat[rPivot] = mat[found]; mat[found] = tmp;
          history.unshift(`החלפת שורות: R${rPivot + 1} ↔ R${found + 1} (כדי להביא איבר פותח לעמודה ${c + 1})`);
          draw();
          return;
        }
        if (!F.isOne(mat[rPivot][c])) {
          const factor = F.inv(mat[rPivot][c]);
          pushUndo();
          mat[rPivot] = mat[rPivot].map((val) => F.mul(val, factor));
          history.unshift(`נרמול איבר פותח ל-1: R${rPivot + 1} ← (${F.fmt(factor)})·R${rPivot + 1}`);
          draw();
          return;
        }
        // Eliminate below first, then above (Gauss-Jordan)
        for (let r = 0; r < m; r++) {
          if (r === rPivot) continue;
          if (!F.isZero(mat[r][c])) {
            const k = F.neg(mat[r][c]);
            pushUndo();
            mat[r] = mat[r].map((val, j) => F.add(val, F.mul(k, mat[rPivot][j])));
            const sign = (typeof k === 'object' ? (k.n >= 0 ? `+${F.fmt(k)}` : F.fmt(k)) : `+${F.fmt(k)}`);
            history.unshift(`איפוס בעמודה ${c + 1}: R${r + 1} ← R${r + 1} ${sign}·R${rPivot + 1}`);
            draw();
            return;
          }
        }
        rPivot++;
      }
      history.unshift('✓ המטריצה כבר בהצגה קנונית (RREF) מלאה!');
      draw();
    }

    const card = document.createElement('div');
    card.className = 'widget-card';
    container.appendChild(card);

    function draw() {
      const info = analyzeMatrix();
      const pivotSet = new Set(info.pivots.map((p) => `${p.r},${p.c}`));
      const colTemplate = `auto repeat(${info.nCols}, minmax(54px, auto))`;

      let matrixHtml = `<div class="rr-matrix" style="grid-template-columns:${colTemplate};">`;
      // Column headers
      matrixHtml += `<div class="rr-header-cell"></div>`;
      for (let c = 0; c < info.nVars; c++) {
        matrixHtml += `<div class="rr-header-cell">${activePreset.vars[c]}</div>`;
      }
      matrixHtml += `<div class="rr-header-cell">b</div>`;

      for (let r = 0; r < info.m; r++) {
        matrixHtml += `<div class="rr-row-label">R${r + 1}</div>`;
        for (let c = 0; c < info.nCols; c++) {
          const isPivot = pivotSet.has(`${r},${c}`);
          const isAug = c === info.nVars;
          const isContra = r === info.contradictionRow && isAug;
          const classes = ['rr-cell'];
          if (isPivot) classes.push('pivot');
          if (isAug) classes.push('aug');
          if (isContra) classes.push('contradiction');
          matrixHtml += `<div class="${classes.join(' ')}">${F.fmt(mat[r][c])}</div>`;
        }
      }
      matrixHtml += `</div>`;

      let statusCls = '';
      let statusMsg = '';
      if (info.contradictionRow !== -1) {
        statusCls = 'bad';
        statusMsg = `⚠ שורת סתירה בשורה R${info.contradictionRow + 1} (איבר פותח בעמודה האחרונה) ← <strong>אין פתרון</strong>`;
      } else if (info.isEchelon) {
        statusCls = 'good';
        const solText = info.freeVars.length === 0
          ? 'פתרון יחיד'
          : (F.isFinite
            ? `${Math.pow(F.order, info.freeVars.length)} פתרונות (${F.order}^${info.freeVars.length})`
            : 'אינסוף פתרונות');
        statusMsg = `${info.isRref ? '✅ הצגה קנונית (RREF)' : '✅ מטריצת מדרגות'} · <strong>${solText}</strong>`;
      } else {
        statusMsg = `עדיין לא מדורגת · לחץ על "צעד דירוג הבא" או בצע פעולת שורה ידנית`;
      }

      const rowOpts = Array.from({ length: info.m }, (_, i) => `<option value="${i}">R${i + 1}</option>`).join('');

      card.innerHTML = `
        <div class="widget-header">
          <div class="widget-title">🧮 מעבדת דירוג גאוס-ז׳ורדן (חישוב שברים מדויק · שדה ${F.name})</div>
          <div class="widget-presets">
            ${presets.map((p) => `<button class="preset-btn ${p.id === activePreset.id ? 'active' : ''}" data-preset="${p.id}">${p.label}</button>`).join('')}
          </div>
        </div>
        <div class="rr-matrix-wrap">${matrixHtml}</div>
        <div class="rr-status-bar ${statusCls}">
          <div>${statusMsg}</div>
          <div>
            קשורים: <strong>${info.boundVars.length ? info.boundVars.join(', ') : 'אין'}</strong> ·
            חופשיים: <strong>${info.freeVars.length ? info.freeVars.join(', ') : 'אין'}</strong>
          </div>
        </div>
        <div class="rr-controls">
          <button class="primary-btn" data-act="step">⏭ צעד דירוג הבא (אוטומטי)</button>
          <button class="secondary-btn" data-act="undo" ${stack.length === 0 ? 'disabled' : ''}>↶ ביטול צעד</button>
          <button class="secondary-btn" data-act="reset">↺ אתחול</button>
        </div>
        <div class="rr-manual">
          <strong>פעולה ידנית:</strong>
          <select id="rrOpType">
            <option value="add">Ri ← Ri + c·Rj</option>
            <option value="scale">Ri ← c·Ri</option>
            <option value="swap">Ri ↔ Rj</option>
          </select>
          <span>i:</span><select id="rrRowI">${rowOpts}</select>
          <span id="rrRowJWrap"><span>j:</span><select id="rrRowJ">${rowOpts}</select></span>
          <span id="rrScalarWrap"><span>c:</span><input type="text" id="rrScalar" value="-2" placeholder="למשל 1/2"></span>
          <button class="secondary-btn" data-act="apply">בצע</button>
        </div>
        ${history.length ? `
          <div class="rr-history">
            ${history.slice(0, 6).map((h) => `<div class="rr-history-item">${h}</div>`).join('')}
          </div>
        ` : ''}
      `;

      // Bind preset buttons
      card.querySelectorAll('.preset-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const found = presets.find((p) => p.id === btn.dataset.preset);
          if (found) loadPreset(found);
        });
      });

      card.querySelector('[data-act="step"]').addEventListener('click', nextAutoStep);
      card.querySelector('[data-act="undo"]').addEventListener('click', () => {
        if (!stack.length) return;
        mat = stack.pop();
        history.shift();
        draw();
      });
      card.querySelector('[data-act="reset"]').addEventListener('click', () => loadPreset(activePreset));

      const opSel = card.querySelector('#rrOpType');
      const rjSel = card.querySelector('#rrRowJ');
      if (rjSel && info.m > 1) rjSel.value = '1';
      const syncOpFields = () => {
        const op = opSel.value;
        card.querySelector('#rrRowJWrap').style.display = (op === 'scale') ? 'none' : 'inline-flex';
        card.querySelector('#rrScalarWrap').style.display = (op === 'swap') ? 'none' : 'inline-flex';
      };
      opSel.addEventListener('change', syncOpFields);
      syncOpFields();

      card.querySelector('[data-act="apply"]').addEventListener('click', () => {
        const op = opSel.value;
        const ri = parseInt(card.querySelector('#rrRowI').value, 10);
        const rj = parseInt(card.querySelector('#rrRowJ').value, 10);
        const rawC = card.querySelector('#rrScalar').value;

        if (op === 'swap') {
          if (ri === rj) return;
          pushUndo();
          const tmp = mat[ri]; mat[ri] = mat[rj]; mat[rj] = tmp;
          history.unshift(`החלפת שורות ידנית: R${ri + 1} ↔ R${rj + 1}`);
        } else if (op === 'scale') {
          const c = F.parse(rawC);
          if (c === null || F.isZero(c)) {
            alert('יש להזין סקלר חוקי השונה מ-0 (כפל שורה ב-0 אינו פעולה אלמנטרית!).');
            return;
          }
          pushUndo();
          mat[ri] = mat[ri].map((val) => F.mul(val, c));
          history.unshift(`כפל שורה בסקלר: R${ri + 1} ← (${F.fmt(c)})·R${ri + 1}`);
        } else {
          if (ri === rj) {
            alert('בפעולת חיבור כפולה יש לבחור שתי שורות שונות (i ≠ j).');
            return;
          }
          const c = F.parse(rawC);
          if (c === null) {
            alert('סקלר לא תקין. אפשר להזין שלמים או שברים כמו -1/2.');
            return;
          }
          pushUndo();
          mat[ri] = mat[ri].map((val, col) => F.add(val, F.mul(c, mat[rj][col])));
          history.unshift(`הוספת כפולה: R${ri + 1} ← R${ri + 1} + (${F.fmt(c)})·R${rj + 1}`);
        }
        draw();
      });
    }

    loadPreset(presets[0]);
  }

  // =============================
  // Widget 2: R^2 Linear Combination & Dependence Explorer
  // =============================
  function renderSpan2DWidget(container) {
    const presets = [
      { id: 'std', label: 'בסיס סטנדרטי', v1: [1, 0], v2: [0, 1], s: 2, t: 3 },
      { id: 'gen', label: 'בסיס כללי (בת״ל)', v1: [2, 1], v2: [-1, 2], s: 1.5, t: 1 },
      { id: 'dep', label: 'תלויים (על ישר)', v1: [2, 1], v2: [-4, -2], s: 1.5, t: 0.5 },
      { id: 'zero', label: 'וקטור אפס (תמיד ת״ל)', v1: [2, 1], v2: [0, 0], s: 1.5, t: 2 }
    ];

    let cur = { v1: [2, 1], v2: [-1, 2], s: 1.5, t: 1, preset: 'gen' };

    const card = document.createElement('div');
    card.className = 'widget-card';
    card.innerHTML = `
      <div class="widget-header">
        <div class="widget-title">📐 חוקר צירופים לינאריים ותלות ב-ℝ²</div>
        <div class="widget-presets">
          ${presets.map((p) => `<button class="preset-btn ${p.id === cur.preset ? 'active' : ''}" data-p="${p.id}">${p.label}</button>`).join('')}
        </div>
      </div>
      <div class="span2d-layout">
        <div class="span2d-canvas-wrap">
          <canvas id="span2dCanvas" width="420" height="420"></canvas>
        </div>
        <div class="span2d-controls">
          <div class="ctrl-group">
            <div class="ctrl-group-title">וקטורים בסיסיים</div>
            <div class="vec-input-row">
              <span class="vec-swatch" style="background:#2563eb;"></span>
              <strong style="direction:ltr;">v₁ =</strong>
              <input type="number" step="0.5" min="-5" max="5" id="v1x" value="${cur.v1[0]}">
              <span>,</span>
              <input type="number" step="0.5" min="-5" max="5" id="v1y" value="${cur.v1[1]}">
            </div>
            <div class="vec-input-row">
              <span class="vec-swatch" style="background:#059669;"></span>
              <strong style="direction:ltr;">v₂ =</strong>
              <input type="number" step="0.5" min="-5" max="5" id="v2x" value="${cur.v2[0]}">
              <span>,</span>
              <input type="number" step="0.5" min="-5" max="5" id="v2y" value="${cur.v2[1]}">
            </div>
          </div>

          <div class="ctrl-group">
            <div class="ctrl-group-title">מקדמי הצירוף הלינארי (סקלרים)</div>
            <div class="slider-row">
              <strong style="color:#2563eb;direction:ltr;min-width:46px;">s = <span id="sVal">${cur.s}</span></strong>
              <input type="range" id="sSlider" min="-3" max="3" step="0.25" value="${cur.s}">
            </div>
            <div class="slider-row">
              <strong style="color:#059669;direction:ltr;min-width:46px;">t = <span id="tVal">${cur.t}</span></strong>
              <input type="range" id="tSlider" min="-3" max="3" step="0.25" value="${cur.t}">
            </div>
          </div>

          <div class="span2d-readout" id="span2dReadout"></div>
        </div>
      </div>
    `;
    container.appendChild(card);

    const canvas = card.querySelector('#span2dCanvas');
    const ctx = canvas.getContext('2d');
    const readout = card.querySelector('#span2dReadout');

    function drawArrow(cx, cy, scale, x1, y1, x2, y2, color, width, label, dashed) {
      const px1 = cx + x1 * scale, py1 = cy - y1 * scale;
      const px2 = cx + x2 * scale, py2 = cy - y2 * scale;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = width;
      if (dashed) ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(px1, py1);
      ctx.lineTo(px2, py2);
      ctx.stroke();

      const dx = px2 - px1, dy = py2 - py1;
      const len = Math.hypot(dx, dy);
      if (len > 8 && !dashed) {
        ctx.setLineDash([]);
        const angle = Math.atan2(dy, dx);
        const head = 10;
        ctx.beginPath();
        ctx.moveTo(px2, py2);
        ctx.lineTo(px2 - head * Math.cos(angle - Math.PI / 6), py2 - head * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(px2 - head * Math.cos(angle + Math.PI / 6), py2 - head * Math.sin(angle + Math.PI / 6));
        ctx.closePath();
        ctx.fill();
      }
      if (label) {
        ctx.font = 'bold 13px Heebo, sans-serif';
        ctx.fillText(label, px2 + 8, py2 - 6);
      }
      ctx.restore();
    }

    function fmtNum(n) {
      return Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/\.?0+$/, '');
    }

    function renderCanvas() {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const W = canvas.width, H = canvas.height;
      const range = 6;
      const scale = W / (range * 2);
      const cx = W / 2, cy = H / 2;

      const [x1, y1] = cur.v1;
      const [x2, y2] = cur.v2;
      const s = cur.s, t = cur.t;
      const rx = s * x1 + t * x2;
      const ry = s * y1 + t * y2;
      const det = x1 * y2 - y1 * x2;
      const isIndep = Math.abs(det) > 1e-9;
      const bothZero = Math.hypot(x1, y1) < 1e-9 && Math.hypot(x2, y2) < 1e-9;

      // Background
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = isDark ? '#111827' : '#ffffff';
      ctx.fillRect(0, 0, W, H);

      // Shade span
      if (isIndep) {
        ctx.fillStyle = isDark ? 'rgba(59, 91, 219, 0.08)' : 'rgba(59, 91, 219, 0.05)';
        ctx.fillRect(0, 0, W, H);
      } else if (!bothZero) {
        const ref = Math.hypot(x1, y1) >= Math.hypot(x2, y2) ? [x1, y1] : [x2, y2];
        const norm = Math.hypot(ref[0], ref[1]);
        const ux = ref[0] / norm, uy = ref[1] / norm;
        ctx.save();
        ctx.strokeStyle = isDark ? 'rgba(251, 191, 36, 0.35)' : 'rgba(217, 119, 6, 0.28)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx - ux * W, cy + uy * W);
        ctx.lineTo(cx + ux * W, cy - uy * W);
        ctx.stroke();
        ctx.restore();
      }

      // Grid
      ctx.strokeStyle = isDark ? '#24304a' : '#edf0f5';
      ctx.lineWidth = 1;
      for (let i = -range; i <= range; i++) {
        ctx.beginPath();
        ctx.moveTo(cx + i * scale, 0); ctx.lineTo(cx + i * scale, H);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, cy - i * scale); ctx.lineTo(W, cy - i * scale);
        ctx.stroke();
      }

      // Axes
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();

      // Parallelogram dashed helpers
      const sx = s * x1, sy = s * y1;
      const tx = t * x2, ty = t * y2;
      drawArrow(cx, cy, scale, sx, sy, rx, ry, '#059669', 1.6, '', true);
      drawArrow(cx, cy, scale, tx, ty, rx, ry, '#2563eb', 1.6, '', true);

      // Scaled vectors
      drawArrow(cx, cy, scale, 0, 0, sx, sy, 'rgba(37, 99, 235, 0.45)', 3.5, '', false);
      drawArrow(cx, cy, scale, 0, 0, tx, ty, 'rgba(5, 150, 105, 0.45)', 3.5, '', false);

      // Base vectors v1, v2
      drawArrow(cx, cy, scale, 0, 0, x1, y1, '#2563eb', 2.8, 'v₁', false);
      drawArrow(cx, cy, scale, 0, 0, x2, y2, '#059669', 2.8, 'v₂', false);

      // Resultant s*v1 + t*v2
      drawArrow(cx, cy, scale, 0, 0, rx, ry, '#e11d48', 3.4, 's·v₁+t·v₂', false);

      // Origin dot
      ctx.fillStyle = isDark ? '#e8ecf6' : '#1b2234';
      ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();

      // Algebraic readout
      const spanDesc = isIndep
        ? 'כל המישור ℝ² (מהווה בסיס ל-ℝ²)'
        : (bothZero ? 'רק הראשית {(0,0)}' : 'ישר יחיד דרך הראשית');

      readout.innerHTML = `
        <div style="direction:ltr;text-align:center;font-family:'JetBrains Mono',monospace;font-size:0.86rem;background:var(--surface-alt);padding:8px;border-radius:7px;">
          ${fmtNum(s)}(${fmtNum(x1)}, ${fmtNum(y1)}) + ${fmtNum(t)}(${fmtNum(x2)}, ${fmtNum(y2)}) = <strong>(${fmtNum(rx)}, ${fmtNum(ry)})</strong>
        </div>
        <div>
          סטטוס קבוצה:
          <span class="status-pill-inline ${isIndep ? 'status-indep' : 'status-dep'}">
            ${isIndep ? 'בלתי תלויה לינארית (בת״ל)' : 'תלויה לינארית (ת״ל)'}
          </span>
        </div>
        <div>מה נפרש (Sp): <strong>${spanDesc}</strong></div>
        <div style="font-size:0.8rem;color:var(--text-soft);">
          בדיקה מהירה: ${isIndep
            ? 'שני הווקטורים אינם מונחים על אותו ישר (x₁y₂ − y₁x₂ ≠ 0) ← כל וקטור במישור ניתן להצגה יחידה!'
            : (bothZero
              ? 'קבוצה המכילה את וקטור האפס היא תמיד תלויה לינארית.'
              : 'אחד הווקטורים הוא כפולה של השני ← לא ניתן לצאת מהישר.')}
        </div>
      `;
    }

    function syncInputs() {
      card.querySelector('#v1x').value = cur.v1[0];
      card.querySelector('#v1y').value = cur.v1[1];
      card.querySelector('#v2x').value = cur.v2[0];
      card.querySelector('#v2y').value = cur.v2[1];
      card.querySelector('#sSlider').value = cur.s;
      card.querySelector('#tSlider').value = cur.t;
      card.querySelector('#sVal').textContent = cur.s;
      card.querySelector('#tVal').textContent = cur.t;
    }

    card.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = presets.find((x) => x.id === btn.dataset.p);
        if (!p) return;
        cur = { v1: [...p.v1], v2: [...p.v2], s: p.s, t: p.t, preset: p.id };
        card.querySelectorAll('.preset-btn').forEach((b) => b.classList.toggle('active', b === btn));
        syncInputs();
        renderCanvas();
      });
    });

    ['v1x', 'v1y', 'v2x', 'v2y'].forEach((id) => {
      card.querySelector(`#${id}`).addEventListener('input', (e) => {
        const v = parseFloat(e.target.value) || 0;
        if (id === 'v1x') cur.v1[0] = v;
        if (id === 'v1y') cur.v1[1] = v;
        if (id === 'v2x') cur.v2[0] = v;
        if (id === 'v2y') cur.v2[1] = v;
        renderCanvas();
      });
    });
    card.querySelector('#sSlider').addEventListener('input', (e) => {
      cur.s = parseFloat(e.target.value);
      card.querySelector('#sVal').textContent = cur.s;
      renderCanvas();
    });
    card.querySelector('#tSlider').addEventListener('input', (e) => {
      cur.t = parseFloat(e.target.value);
      card.querySelector('#tVal').textContent = cur.t;
      renderCanvas();
    });

    renderCanvas();
    // Redraw on theme change
    card._redraw = renderCanvas;
  }

  // =============================
  // Widget 3: Matrix Lab (Multiplication AB vs BA + Gauss-Jordan Inverter)
  // =============================
  function renderMatrixLabWidget(container) {
    let tab = 'mult'; // 'mult' | 'inv'
    let A = [[1, 2], [3, 4]];
    let B = [[0, 1], [1, 0]];
    let sel = { side: 'AB', r: 0, c: 0 };

    // Inverter state (exact rational)
    const Q = makeField(0);
    let invStart = [[2, 1, 0], [1, 1, 1], [0, 1, 2]];
    let invMat = [];
    let invHist = [];

    function resetInv(m) {
      invStart = m.map((r) => [...r]);
      const n = m.length;
      invMat = m.map((row, i) => [
        ...row.map((x) => Q.fromNum(x)),
        ...Array.from({ length: n }, (_, j) => Q.fromNum(i === j ? 1 : 0))
      ]);
      invHist = [];
    }
    resetInv(invStart);

    function mul2(X, Y) {
      return [
        [X[0][0] * Y[0][0] + X[0][1] * Y[1][0], X[0][0] * Y[0][1] + X[0][1] * Y[1][1]],
        [X[1][0] * Y[0][0] + X[1][1] * Y[1][0], X[1][0] * Y[0][1] + X[1][1] * Y[1][1]]
      ];
    }

    const card = document.createElement('div');
    card.className = 'widget-card';
    container.appendChild(card);

    function draw() {
      if (tab === 'mult') {
        const AB = mul2(A, B);
        const BA = mul2(B, A);
        const same = AB[0][0] === BA[0][0] && AB[0][1] === BA[0][1] && AB[1][0] === BA[1][0] && AB[1][1] === BA[1][1];
        const L = sel.side === 'AB' ? A : B;
        const R = sel.side === 'AB' ? B : A;
        const r = sel.r, c = sel.c;
        const term1 = L[r][0] * R[0][c];
        const term2 = L[r][1] * R[1][c];
        const sum = term1 + term2;

        const renderInputGrid = (mat, name, hlRow, hlCol) => `
          <div class="ml-mat-box">
            <div class="ml-mat-label">${name}</div>
            <div class="ml-bracket" style="grid-template-columns:repeat(2,48px);">
              ${[0, 1].map((i) => [0, 1].map((j) => {
                const cls = ['ml-input'];
                if (i === hlRow) cls.push('hl-row');
                if (j === hlCol) cls.push('hl-col');
                return `<input class="${cls.join(' ')}" type="number" data-mat="${name}" data-r="${i}" data-c="${j}" value="${mat[i][j]}">`;
              }).join('')).join('')}
            </div>
          </div>
        `;
        const renderOutGrid = (mat, side) => `
          <div class="ml-mat-box">
            <div class="ml-mat-label">${side}</div>
            <div class="ml-bracket" style="grid-template-columns:repeat(2,50px);">
              ${[0, 1].map((i) => [0, 1].map((j) => {
                const isSel = sel.side === side && sel.r === i && sel.c === j;
                return `<div class="ml-out-cell ${isSel ? 'selected' : ''}" data-out="${side}" data-r="${i}" data-c="${j}">${mat[i][j]}</div>`;
              }).join('')).join('')}
            </div>
          </div>
        `;

        card.innerHTML = `
          <div class="widget-header">
            <div class="widget-title">🔢 מעבדת מטריצות אינטראקטיבית</div>
            <div class="widget-tabs" style="margin:0;">
              <button class="wtab-btn active" data-tab="mult">כפל מטריצות AB ≠ BA</button>
              <button class="wtab-btn" data-tab="inv">הפיכת מטריצה [A | I]</button>
            </div>
          </div>
          <div class="widget-presets" style="margin-bottom:10px;">
            <button class="preset-btn" data-mp="noncomm">דוגמה לא מתחלפת</button>
            <button class="preset-btn" data-mp="comm">דוגמה מתחלפת</button>
            <button class="preset-btn" data-mp="nilp">AB = 0 (מחלקי אפס!)</button>
          </div>
          <div class="ml-grid-row">
            ${renderInputGrid(A, 'A', sel.side === 'AB' ? r : -1, sel.side === 'BA' ? c : -1)}
            <span class="ml-op-sym">·</span>
            ${renderInputGrid(B, 'B', sel.side === 'BA' ? r : -1, sel.side === 'AB' ? c : -1)}
            <span class="ml-op-sym">=</span>
            ${renderOutGrid(AB, 'AB')}
            <span style="width:18px;"></span>
            ${renderOutGrid(BA, 'BA')}
          </div>
          <div class="ml-explain">
            <div>לחץ על כל תא ב-<strong>AB</strong> או <strong>BA</strong> כדי לראות את חישוב השורה × העמודה:</div>
            <div style="direction:ltr;font-family:'JetBrains Mono',monospace;margin-top:6px;">
              (${sel.side})<sub>${r + 1},${c + 1}</sub> = (${L[r][0]})·(${R[0][c]}) + (${L[r][1]})·(${R[1][c]}) = ${term1} + (${term2}) = <strong>${sum}</strong>
            </div>
            <div style="margin-top:6px;">
              <span class="status-pill-inline ${same ? 'status-indep' : 'status-dep'}">
                ${same ? 'AB = BA (מתחלפות!)' : 'AB ≠ BA (לא מתחלפות!)'}
              </span>
            </div>
          </div>
        `;

        card.querySelectorAll('.wtab-btn').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.tab; draw(); }));
        card.querySelectorAll('.ml-input').forEach((inp) => {
          inp.addEventListener('input', () => {
            const val = parseFloat(inp.value) || 0;
            const m = inp.dataset.mat === 'A' ? A : B;
            m[+inp.dataset.r][+inp.dataset.c] = val;
            draw();
          });
        });
        card.querySelectorAll('.ml-out-cell').forEach((cell) => {
          cell.addEventListener('click', () => {
            sel = { side: cell.dataset.out, r: +cell.dataset.r, c: +cell.dataset.c };
            draw();
          });
        });
        card.querySelectorAll('[data-mp]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const k = btn.dataset.mp;
            if (k === 'noncomm') { A = [[1, 2], [3, 4]]; B = [[0, 1], [1, 0]]; }
            else if (k === 'comm') { A = [[2, 1], [1, 2]]; B = [[3, -1], [-1, 3]]; }
            else { A = [[1, 0], [0, 0]]; B = [[0, 0], [0, 1]]; }
            draw();
          });
        });
      } else {
        const n = invMat.length;
        const leftIsI = invMat.every((row, i) => row.slice(0, n).every((v, j) => i === j ? Q.isOne(v) : Q.isZero(v)));
        const hasZeroRow = invMat.some((row) => row.slice(0, n).every((v) => Q.isZero(v)));
        let matHtml = `<div class="rr-matrix" style="grid-template-columns:repeat(${2 * n}, minmax(48px, auto));">`;
        invMat.forEach((row) => {
          row.forEach((val, c) => {
            matHtml += `<div class="rr-cell ${c === n ? 'aug' : ''}">${Q.fmt(val)}</div>`;
          });
        });
        matHtml += `</div>`;

        card.innerHTML = `
          <div class="widget-header">
            <div class="widget-title">🔢 מעבדת מטריצות אינטראקטיבית</div>
            <div class="widget-tabs" style="margin:0;">
              <button class="wtab-btn" data-tab="mult">כפל מטריצות AB ≠ BA</button>
              <button class="wtab-btn active" data-tab="inv">הפיכת מטריצה [A | I]</button>
            </div>
          </div>
          <div class="widget-presets" style="margin-bottom:10px;">
            <button class="preset-btn" data-ip="reg">3×3 הפיכה</button>
            <button class="preset-btn" data-ip="sing">3×3 לא הפיכה (שורת אפסים!)</button>
          </div>
          <div class="rr-matrix-wrap">${matHtml}</div>
          <div class="rr-status-bar ${hasZeroRow ? 'bad' : (leftIsI ? 'good' : '')}">
            <div>${hasZeroRow ? '⚠ הופיעה שורת אפסים בצד שמאל ← A <strong>אינה הפיכה</strong>!' : (leftIsI ? '✅ בצד שמאל התקבלה I ← בצד ימין נמצאת <strong>A⁻¹</strong>!' : 'לחץ על "צעד דירוג הבא" להבאת [A | I] לצורה [I | A⁻¹]')}</div>
          </div>
          <div class="rr-controls">
            <button class="primary-btn" data-iact="step" ${(leftIsI || hasZeroRow) ? 'disabled' : ''}>⏭ צעד דירוג הבא</button>
            <button class="secondary-btn" data-iact="reset">↺ אתחול</button>
          </div>
          ${invHist.length ? `<div class="rr-history">${invHist.slice(0, 6).map((h) => `<div class="rr-history-item">${h}</div>`).join('')}</div>` : ''}
        `;

        card.querySelectorAll('.wtab-btn').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.tab; draw(); }));
        card.querySelectorAll('[data-ip]').forEach((b) => {
          b.addEventListener('click', () => {
            if (b.dataset.ip === 'reg') resetInv([[2, 1, 0], [1, 1, 1], [0, 1, 2]]);
            else resetInv([[1, 2, 3], [4, 5, 6], [7, 8, 9]]);
            draw();
          });
        });
        card.querySelector('[data-iact="reset"]').addEventListener('click', () => { resetInv(invStart); draw(); });
        card.querySelector('[data-iact="step"]').addEventListener('click', () => {
          for (let c = 0; c < n; c++) {
            let found = -1;
            for (let r = c; r < n; r++) {
              if (!Q.isZero(invMat[r][c])) { found = r; break; }
            }
            if (found === -1) continue;
            if (found !== c) {
              const t = invMat[c]; invMat[c] = invMat[found]; invMat[found] = t;
              invHist.unshift(`R${c + 1} ↔ R${found + 1}`);
              draw(); return;
            }
            if (!Q.isOne(invMat[c][c])) {
              const f = Q.inv(invMat[c][c]);
              invMat[c] = invMat[c].map((v) => Q.mul(v, f));
              invHist.unshift(`R${c + 1} ← (${Q.fmt(f)})·R${c + 1}`);
              draw(); return;
            }
            for (let r = 0; r < n; r++) {
              if (r === c || Q.isZero(invMat[r][c])) continue;
              const k = Q.neg(invMat[r][c]);
              invMat[r] = invMat[r].map((v, j) => Q.add(v, Q.mul(k, invMat[c][j])));
              invHist.unshift(`R${r + 1} ← R${r + 1} + (${Q.fmt(k)})·R${c + 1}`);
              draw(); return;
            }
          }
          draw();
        });
      }
    }

    draw();
  }

  // =============================
  // Widget 4: 3×3 Determinant Explorer (Laplace Expansion + Row Ops)
  // =============================
  function renderDetExplorerWidget(container) {
    let tab = 'expand'; // 'expand' | 'rowops'
    let baseMat = [[2, 1, -1], [0, 3, 2], [1, -2, 4]];
    let expandKind = 'row'; // 'row' | 'col'
    let expandIdx = 0;
    let activeTerm = 0;

    // Row ops state
    const Q = makeField(0);
    let roMat = baseMat.map((r) => r.map((x) => Q.fromNum(x)));
    let roFactor = Q.fromNum(1);
    let roHist = [];

    function resetRo(m) {
      baseMat = m.map((r) => [...r]);
      roMat = m.map((r) => r.map((x) => Q.fromNum(x)));
      roFactor = Q.fromNum(1);
      roHist = [];
    }

    function det2(a, b, c, d) { return a * d - b * c; }
    function getMinor2(m, r, c) {
      const sub = [];
      for (let i = 0; i < 3; i++) {
        if (i === r) continue;
        const row = [];
        for (let j = 0; j < 3; j++) if (j !== c) row.push(m[i][j]);
        sub.push(row);
      }
      return sub;
    }

    const card = document.createElement('div');
    card.className = 'widget-card';
    container.appendChild(card);

    function draw() {
      if (tab === 'expand') {
        const terms = [0, 1, 2].map((k) => {
          const r = expandKind === 'row' ? expandIdx : k;
          const c = expandKind === 'col' ? expandIdx : k;
          const sign = ((r + c) % 2 === 0) ? 1 : -1;
          const val = baseMat[r][c];
          const sub = getMinor2(baseMat, r, c);
          const minor = det2(sub[0][0], sub[0][1], sub[1][0], sub[1][1]);
          return { k, r, c, sign, val, minor, contrib: sign * val * minor };
        });
        const totalDet = terms.reduce((s, t) => s + t.contrib, 0);
        const selT = terms[activeTerm] || terms[0];

        let gridHtml = `<div class="ml-bracket" style="grid-template-columns:repeat(3,54px);gap:6px;">`;
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            const signCh = ((r + c) % 2 === 0) ? '+' : '−';
            const isActive = r === selT.r && c === selT.c;
            const isCross = (r === selT.r || c === selT.c) && !isActive;
            const isMinor = r !== selT.r && c !== selT.c;
            const cls = ['det-cell-btn'];
            if (isActive) cls.push('hl-active');
            else if (isMinor) cls.push('hl-minor');
            else if (isCross) cls.push('hl-cross');
            gridHtml += `<div class="${cls.join(' ')}"><span class="det-sign-tag">${signCh}</span>${baseMat[r][c]}</div>`;
          }
        }
        gridHtml += `</div>`;

        card.innerHTML = `
          <div class="widget-header">
            <div class="widget-title">🎯 חוקר דטרמיננטות 3×3</div>
            <div class="widget-tabs" style="margin:0;">
              <button class="wtab-btn active" data-tab="expand">פיתוח לפי שורה / עמודה</button>
              <button class="wtab-btn" data-tab="rowops">מעקב פקטור בפעולות שורה</button>
            </div>
          </div>
          <div class="rr-controls" style="justify-content:center;">
            <span style="font-size:0.86rem;font-weight:700;">פתח לפי:</span>
            ${[0, 1, 2].map((i) => `<button class="preset-btn ${expandKind === 'row' && expandIdx === i ? 'active' : ''}" data-exp="row:${i}">שורה ${i + 1}</button>`).join('')}
            ${[0, 1, 2].map((i) => `<button class="preset-btn ${expandKind === 'col' && expandIdx === i ? 'active' : ''}" data-exp="col:${i}">עמודה ${i + 1}</button>`).join('')}
          </div>
          <div class="rr-matrix-wrap">${gridHtml}</div>
          <div class="det-terms-row">
            ${terms.map((t, idx) => `
              <div class="det-term-card ${idx === activeTerm ? 'active' : ''}" data-term="${idx}">
                (${t.sign > 0 ? '+' : '−'})·(${t.val})·(${t.minor}) = <strong>${t.contrib}</strong>
              </div>
            `).join('')}
          </div>
          <div class="ml-explain" style="margin-top:12px;">
            <strong>סה״כ:</strong>
            <span style="direction:ltr;display:inline-block;font-family:'JetBrains Mono',monospace;">
              det(A) = ${terms.map((t) => `(${t.contrib})`).join(' + ')} = <strong>${totalDet}</strong>
            </span>
            <span style="margin-right:10px;" class="status-pill-inline ${totalDet !== 0 ? 'status-indep' : 'status-dep'}">
              ${totalDet !== 0 ? 'הפיכה (det ≠ 0)' : 'לא הפיכה (det = 0)'}
            </span>
          </div>
        `;
        card.querySelectorAll('.wtab-btn').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.tab; draw(); }));
        card.querySelectorAll('[data-exp]').forEach((b) => {
          b.addEventListener('click', () => {
            const [k, idx] = b.dataset.exp.split(':');
            expandKind = k; expandIdx = +idx; activeTerm = 0; draw();
          });
        });
        card.querySelectorAll('[data-term]').forEach((el) => {
          el.addEventListener('click', () => { activeTerm = +el.dataset.term; draw(); });
        });
      } else {
        // Compute current upper-triangular check
        const isUpper = Q.isZero(roMat[1][0]) && Q.isZero(roMat[2][0]) && Q.isZero(roMat[2][1]);
        const diagProd = Q.mul(Q.mul(roMat[0][0], roMat[1][1]), roMat[2][2]);
        const detVal = Q.mul(roFactor, diagProd);

        let matHtml = `<div class="rr-matrix" style="grid-template-columns:auto repeat(3, minmax(54px, auto));">`;
        for (let r = 0; r < 3; r++) {
          matHtml += `<div class="rr-row-label">R${r + 1}</div>`;
          for (let c = 0; c < 3; c++) {
            matHtml += `<div class="rr-cell ${r === c ? 'pivot' : ''}">${Q.fmt(roMat[r][c])}</div>`;
          }
        }
        matHtml += `</div>`;

        card.innerHTML = `
          <div class="widget-header">
            <div class="widget-title">🎯 חוקר דטרמיננטות 3×3</div>
            <div class="widget-tabs" style="margin:0;">
              <button class="wtab-btn" data-tab="expand">פיתוח לפי שורה / עמודה</button>
              <button class="wtab-btn active" data-tab="rowops">מעקב פקטור בפעולות שורה</button>
            </div>
          </div>
          <div class="rr-matrix-wrap">
            <div style="display:flex;align-items:center;gap:14px;">
              <div style="font-family:'JetBrains Mono',monospace;font-size:1.05rem;font-weight:800;color:var(--primary);">
                det(A) = (${Q.fmt(roFactor)}) ·
              </div>
              ${matHtml}
            </div>
          </div>
          <div class="rr-status-bar ${isUpper ? 'good' : ''}">
            <div>${isUpper
              ? `✅ מטריצה משולשית עילית! מכפלת אלכסון = ${Q.fmt(diagProd)} ← <strong>det(A) = ${Q.fmt(roFactor)} · (${Q.fmt(diagProd)}) = ${Q.fmt(detVal)}</strong>`
              : `זכור: Rᵢ↔Rⱼ מכפיל ב-(-1) · Rᵢ←cRᵢ מכפיל ב-(1/c) · Rᵢ←Rᵢ+cRⱼ <strong>לא משנה!</strong>`}</div>
          </div>
          <div class="rr-manual">
            <select id="detOpType">
              <option value="add">Ri ← Ri + c·Rj (×1)</option>
              <option value="swap">Ri ↔ Rj (×-1)</option>
              <option value="scale">Ri ← c·Ri (פיצוי ×1/c)</option>
            </select>
            <span>i:</span><select id="detRI"><option value="0">R1</option><option value="1">R2</option><option value="2" selected>R3</option></select>
            <span id="detRJWrap"><span>j:</span><select id="detRJ"><option value="0" selected>R1</option><option value="1">R2</option><option value="2">R3</option></select></span>
            <span id="detCWrap"><span>c:</span><input type="text" id="detC" value="-1/2"></span>
            <button class="primary-btn" data-dact="apply">בצע</button>
            <button class="secondary-btn" data-dact="reset">↺ אתחול</button>
          </div>
          ${roHist.length ? `<div class="rr-history">${roHist.slice(0, 6).map((h) => `<div class="rr-history-item">${h}</div>`).join('')}</div>` : ''}
        `;

        card.querySelectorAll('.wtab-btn').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.tab; draw(); }));
        const opSel = card.querySelector('#detOpType');
        const sync = () => {
          card.querySelector('#detRJWrap').style.display = opSel.value === 'scale' ? 'none' : 'inline-flex';
          card.querySelector('#detCWrap').style.display = opSel.value === 'swap' ? 'none' : 'inline-flex';
        };
        opSel.addEventListener('change', sync); sync();
        card.querySelector('[data-dact="reset"]').addEventListener('click', () => { resetRo(baseMat); draw(); });
        card.querySelector('[data-dact="apply"]').addEventListener('click', () => {
          const op = opSel.value;
          const ri = +card.querySelector('#detRI').value;
          const rj = +card.querySelector('#detRJ').value;
          const raw = card.querySelector('#detC').value;
          if (op === 'swap') {
            if (ri === rj) return;
            const t = roMat[ri]; roMat[ri] = roMat[rj]; roMat[rj] = t;
            roFactor = Q.neg(roFactor);
            roHist.unshift(`R${ri + 1} ↔ R${rj + 1} ← הפקטור הוכפל ב-(-1)`);
          } else if (op === 'scale') {
            const c = Q.parse(raw);
            if (!c || Q.isZero(c)) { alert('הזן סקלר שונה מ-0'); return; }
            roMat[ri] = roMat[ri].map((v) => Q.mul(v, c));
            roFactor = Q.mul(roFactor, Q.inv(c));
            roHist.unshift(`R${ri + 1} ← (${Q.fmt(c)})·R${ri + 1} ← הפקטור הוכפל ב-(${Q.fmt(Q.inv(c))})`);
          } else {
            if (ri === rj) { alert('בחר שורות שונות'); return; }
            const c = Q.parse(raw);
            if (!c) { alert('סקלר לא תקין'); return; }
            roMat[ri] = roMat[ri].map((v, col) => Q.add(v, Q.mul(c, roMat[rj][col])));
            roHist.unshift(`R${ri + 1} ← R${ri + 1} + (${Q.fmt(c)})·R${rj + 1} ← הדטרמיננטה לא משתנה!`);
          }
          draw();
        });
      }
    }

    draw();
  }

  // =============================
  // Widget 5: Z_n Modular Arithmetic Lab
  // =============================
  function renderZpLabWidget(container) {
    let n = 5;
    let a = 2, b = 3;
    const isPrime = (k) => {
      if (k < 2) return false;
      for (let i = 2; i * i <= k; i++) if (k % i === 0) return false;
      return true;
    };
    const modInv = (x, m) => {
      x = ((x % m) + m) % m;
      for (let i = 1; i < m; i++) if ((x * i) % m === 1) return i;
      return null;
    };

    const card = document.createElement('div');
    card.className = 'widget-card';
    container.appendChild(card);

    function draw() {
      const prime = isPrime(n);
      const fix = (x) => ((x % n) + n) % n;
      const aa = fix(a), bb = fix(b);
      const sum = (aa + bb) % n;
      const prod = (aa * bb) % n;
      const negA = (n - aa) % n;
      const invA = modInv(aa, n);

      let tbl = `<table class="zp-table"><thead><tr><th>·</th>`;
      for (let j = 0; j < n; j++) tbl += `<th>${j}</th>`;
      tbl += `</tr></thead><tbody>`;
      for (let i = 0; i < n; i++) {
        tbl += `<tr><th>${i}</th>`;
        for (let j = 0; j < n; j++) {
          const val = (i * j) % n;
          let cls = '';
          if (i > 0 && j > 0 && val === 0) cls = 'zp-zero-div';
          else if (val === 1) cls = 'zp-inv';
          tbl += `<td class="${cls}">${val}</td>`;
        }
        tbl += `</tr>`;
      }
      tbl += `</tbody></table>`;

      card.innerHTML = `
        <div class="widget-header">
          <div class="widget-title">⚙️ מעבדת חשבון מודולרי ב-ℤ<sub>n</sub></div>
          <div class="widget-presets">
            ${[2, 3, 5, 6, 7, 11].map((k) => `<button class="preset-btn ${k === n ? 'active' : ''}" data-zn="${k}">ℤ${k} ${isPrime(k) ? '(שדה)' : '(פריק!)'}</button>`).join('')}
          </div>
        </div>
        <div class="rr-status-bar ${prime ? 'good' : 'bad'}">
          <div>${prime
            ? `✅ <strong>${n} ראשוני</strong> ← ℤ<sub>${n}</sub> היא <strong>שדה</strong>! בכל שורה (≠0) מופיע <strong>1</strong> ירוק (קיים הופכי כפלי יחיד).`
            : `⚠ <strong>${n} פריק</strong> ← ℤ<sub>${n}</sub> <strong>אינה שדה</strong>! יש <strong>מחלקי אפס</strong> באדום (a·b ≡ 0 כש-a,b ≠ 0).`}</div>
        </div>
        <div class="zp-table-wrap">${tbl}</div>
        <div class="zp-calc-row">
          <strong>מחשבון מהיר ב-ℤ<sub>${n}</sub>:</strong>
          <span>a =</span><input type="number" id="zpA" value="${aa}">
          <span>b =</span><input type="number" id="zpB" value="${bb}">
          <span style="direction:ltr;font-family:'JetBrains Mono',monospace;">
            a+b = <strong>${sum}</strong> ·
            a·b = <strong>${prod}</strong> ·
            −a = <strong>${negA}</strong> ·
            a⁻¹ = <strong>${invA === null ? 'לא קיים!' : invA}</strong>
          </span>
        </div>
      `;

      card.querySelectorAll('[data-zn]').forEach((btn) => {
        btn.addEventListener('click', () => { n = +btn.dataset.zn; draw(); });
      });
      card.querySelector('#zpA').addEventListener('input', (e) => { a = parseInt(e.target.value, 10) || 0; draw(); });
      card.querySelector('#zpB').addEventListener('input', (e) => { b = parseInt(e.target.value, 10) || 0; draw(); });
    }

    draw();
  }

  // =============================
  // Widget 6: Complex Plane & n-th Roots Explorer
  // =============================
  function renderComplexRootsWidget(container) {
    const presets = [
      { id: 'one', label: '1 (שורשי היחידה)', r: 1, deg: 0, n: 4 },
      { id: 'minus1', label: '−1', r: 1, deg: 180, n: 3 },
      { id: 'i', label: 'i', r: 1, deg: 90, n: 4 },
      { id: 'm8', label: '−8', r: 8, deg: 180, n: 3 },
      { id: '1pi', label: '1+i', r: Math.SQRT2, deg: 45, n: 3 }
    ];
    let cur = { r: 1, deg: 0, n: 4, preset: 'one' };

    const card = document.createElement('div');
    card.className = 'widget-card';
    card.innerHTML = `
      <div class="widget-header">
        <div class="widget-title">🌀 המישור המרוכב ושורשים מסדר n של w</div>
        <div class="widget-presets">
          ${presets.map((p) => `<button class="preset-btn ${p.id === cur.preset ? 'active' : ''}" data-cp="${p.id}">${p.label}</button>`).join('')}
        </div>
      </div>
      <div class="span2d-layout">
        <div class="span2d-canvas-wrap">
          <canvas id="cxCanvas" width="400" height="400"></canvas>
        </div>
        <div class="span2d-controls">
          <div class="ctrl-group">
            <div class="slider-row">
              <strong style="min-width:68px;">r = <span id="cxRVal">${cur.r.toFixed(2)}</span></strong>
              <input type="range" id="cxR" min="0.5" max="8" step="0.5" value="${cur.r}">
            </div>
            <div class="slider-row">
              <strong style="min-width:68px;">θ = <span id="cxDVal">${cur.deg}°</span></strong>
              <input type="range" id="cxD" min="0" max="355" step="5" value="${cur.deg}">
            </div>
            <div class="slider-row">
              <strong style="min-width:68px;">n = <span id="cxNVal">${cur.n}</span></strong>
              <input type="range" id="cxN" min="2" max="8" step="1" value="${cur.n}">
            </div>
          </div>
          <div class="ctrl-group">
            <div class="ctrl-group-title">הפתרונות של zⁿ = w (קודקודי מצולע משוכלל)</div>
            <div class="cx-roots-list" id="cxList"></div>
          </div>
        </div>
      </div>
    `;
    container.appendChild(card);

    const canvas = card.querySelector('#cxCanvas');
    const ctx = canvas.getContext('2d');
    const list = card.querySelector('#cxList');

    function fmt(x) {
      if (Math.abs(x) < 1e-4) return '0';
      return Number(x.toFixed(2)).toString();
    }

    function renderCanvas() {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const W = canvas.width, H = canvas.height;
      const cx = W / 2, cy = H / 2;
      const rootR = Math.pow(cur.r, 1 / cur.n);
      const maxR = Math.max(2.2, rootR * 1.45, Math.min(cur.r * 1.1, 4));
      const scale = (W * 0.42) / maxR;

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = isDark ? '#111827' : '#ffffff';
      ctx.fillRect(0, 0, W, H);

      // Axes
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 12px Heebo, sans-serif';
      ctx.fillText('Re', W - 24, cy - 8);
      ctx.fillText('Im', cx + 8, 16);

      // Circle of radius r^(1/n)
      ctx.strokeStyle = isDark ? 'rgba(96,165,250,0.4)' : 'rgba(59,91,219,0.28)';
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, rootR * scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Compute roots
      const roots = [];
      for (let k = 0; k < cur.n; k++) {
        const angDeg = (cur.deg + 360 * k) / cur.n;
        const rad = (angDeg * Math.PI) / 180;
        const x = rootR * Math.cos(rad);
        const y = rootR * Math.sin(rad);
        roots.push({ k, angDeg, x, y, px: cx + x * scale, py: cy - y * scale });
      }

      // Draw regular n-gon
      ctx.fillStyle = isDark ? 'rgba(59,91,219,0.16)' : 'rgba(59,91,219,0.09)';
      ctx.strokeStyle = '#3b5bdb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      roots.forEach((p, i) => i === 0 ? ctx.moveTo(p.px, p.py) : ctx.lineTo(p.px, p.py));
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Draw rays & dots
      roots.forEach((p) => {
        ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.35)' : 'rgba(100,116,139,0.25)';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(p.px, p.py); ctx.stroke();

        ctx.fillStyle = '#e11d48';
        ctx.beginPath(); ctx.arc(p.px, p.py, 5.5, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = isDark ? '#f8fafc' : '#1b2234';
        ctx.font = 'bold 12px JetBrains Mono, monospace';
        ctx.fillText(`z${p.k}`, p.px + 8, p.py - 6);
      });

      // Plot w if inside frame
      const wRad = (cur.deg * Math.PI) / 180;
      const wx = cur.r * Math.cos(wRad), wy = cur.r * Math.sin(wRad);
      if (Math.hypot(wx, wy) <= maxR * 1.15) {
        const wpx = cx + wx * scale, wpy = cy - wy * scale;
        ctx.fillStyle = '#059669';
        ctx.beginPath(); ctx.arc(wpx, wpy, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillText('w', wpx + 8, wpy + 14);
      }

      list.innerHTML = roots.map((p) => {
        const imSign = p.y >= -1e-4 ? '+' : '−';
        return `<div class="cx-root-item">
          <strong>z<sub>${p.k}</sub></strong>
          <span>${fmt(rootR)}·cis(${fmt(p.angDeg)}°)</span>
          <span>≈ ${fmt(p.x)} ${imSign} ${fmt(Math.abs(p.y))}i</span>
        </div>`;
      }).join('');
    }

    function syncInputs() {
      card.querySelector('#cxR').value = cur.r;
      card.querySelector('#cxD').value = cur.deg;
      card.querySelector('#cxN').value = cur.n;
      card.querySelector('#cxRVal').textContent = fmt(cur.r);
      card.querySelector('#cxDVal').textContent = `${cur.deg}°`;
      card.querySelector('#cxNVal').textContent = cur.n;
    }

    card.querySelectorAll('[data-cp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = presets.find((x) => x.id === btn.dataset.cp);
        if (!p) return;
        cur = { r: p.r, deg: p.deg, n: p.n, preset: p.id };
        card.querySelectorAll('[data-cp]').forEach((b) => b.classList.toggle('active', b === btn));
        syncInputs();
        renderCanvas();
      });
    });
    card.querySelector('#cxR').addEventListener('input', (e) => {
      cur.r = parseFloat(e.target.value);
      card.querySelector('#cxRVal').textContent = fmt(cur.r);
      renderCanvas();
    });
    card.querySelector('#cxD').addEventListener('input', (e) => {
      cur.deg = parseInt(e.target.value, 10);
      card.querySelector('#cxDVal').textContent = `${cur.deg}°`;
      renderCanvas();
    });
    card.querySelector('#cxN').addEventListener('input', (e) => {
      cur.n = parseInt(e.target.value, 10);
      card.querySelector('#cxNVal').textContent = cur.n;
      renderCanvas();
    });

    renderCanvas();
    card._redraw = renderCanvas;
  }

  // =============================
  // Widget 8: 2×2 Eigenvector & Eigenvalue Explorer (Ch 11)
  // =============================
  function renderEigen2DWidget(container) {
    const presets = [
      { id: 'diag', label: 'לכסינה (ע״ע 3 ו-1)', A: [[2, 1], [1, 2]], deg: 45 },
      { id: 'shear', label: 'גזירה (לא לכסינה!)', A: [[1, 1], [0, 1]], deg: 20 },
      { id: 'rot', label: 'סיבוב 90° (אין ע״ע ב-ℝ)', A: [[0, -1], [1, 0]], deg: 35 },
      { id: 'refl', label: 'שיקוף (ע״ע 1 ו-−1)', A: [[0, 1], [1, 0]], deg: 135 }
    ];
    let cur = { A: [[2, 1], [1, 2]], deg: 45, preset: 'diag' };

    const card = document.createElement('div');
    card.className = 'widget-card';
    card.innerHTML = `
      <div class="widget-header">
        <div class="widget-title">🎯 ציד וקטורים עצמיים ב-ℝ² (סובב את v וראה מתי Av מקביל אליו!)</div>
        <div class="widget-presets">
          ${presets.map((p) => `<button class="preset-btn ${p.id === cur.preset ? 'active' : ''}" data-ep="${p.id}">${p.label}</button>`).join('')}
        </div>
      </div>
      <div class="span2d-layout">
        <div class="span2d-canvas-wrap">
          <canvas id="eigCanvas" width="400" height="400"></canvas>
        </div>
        <div class="span2d-controls">
          <div class="ctrl-group">
            <div class="ctrl-group-title">זווית הווקטור v = (cos θ, sin θ)</div>
            <div class="slider-row">
              <strong style="min-width:66px;direction:ltr;">θ = <span id="eigDegLbl">${cur.deg}°</span></strong>
              <input type="range" id="eigDeg" min="0" max="360" step="1" value="${cur.deg}">
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
              <button class="secondary-btn" data-snap="0">0°</button>
              <button class="secondary-btn" data-snap="45">45°</button>
              <button class="secondary-btn" data-snap="90">90°</button>
              <button class="secondary-btn" data-snap="135">135°</button>
              <button class="secondary-btn" data-snap="180">180°</button>
            </div>
          </div>
          <div class="span2d-readout" id="eigReadout"></div>
        </div>
      </div>
    `;
    container.appendChild(card);

    const canvas = card.querySelector('#eigCanvas');
    const ctx = canvas.getContext('2d');
    const readout = card.querySelector('#eigReadout');

    function fmt(n) { return Math.abs(n) < 1e-4 ? '0' : Number(n.toFixed(2)).toString(); }

    function drawArrow(cx, cy, sc, x, y, color, lw, label) {
      const px = cx + x * sc, py = cy - y * sc;
      ctx.save();
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();
      const len = Math.hypot(px - cx, py - cy);
      if (len > 6) {
        const ang = Math.atan2(py - cy, px - cx);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - 10 * Math.cos(ang - 0.45), py - 10 * Math.sin(ang - 0.45));
        ctx.lineTo(px - 10 * Math.cos(ang + 0.45), py - 10 * Math.sin(ang + 0.45));
        ctx.closePath(); ctx.fill();
      }
      if (label) {
        ctx.font = 'bold 13px Heebo, sans-serif';
        ctx.fillText(label, px + 8, py - 6);
      }
      ctx.restore();
    }

    function renderCanvas() {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const W = canvas.width, H = canvas.height, cx = W / 2, cy = H / 2, sc = W / 8;
      const rad = (cur.deg * Math.PI) / 180;
      const vx = Math.cos(rad), vy = Math.sin(rad);
      const ax = cur.A[0][0] * vx + cur.A[0][1] * vy;
      const ay = cur.A[1][0] * vx + cur.A[1][1] * vy;
      const cross = vx * ay - vy * ax;
      const dot = vx * ax + vy * ay;
      const isEig = Math.abs(cross) < 0.055;

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = isDark ? (isEig ? '#0d261d' : '#111827') : (isEig ? '#ecfdf5' : '#ffffff');
      ctx.fillRect(0, 0, W, H);

      // Grid
      ctx.strokeStyle = isDark ? '#24304a' : '#edf0f5';
      ctx.lineWidth = 1;
      for (let i = -4; i <= 4; i++) {
        ctx.beginPath(); ctx.moveTo(cx + i * sc, 0); ctx.lineTo(cx + i * sc, H); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, cy - i * sc); ctx.lineTo(W, cy - i * sc); ctx.stroke();
      }
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();

      // Unit circle
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.28)' : 'rgba(100,116,139,0.22)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(cx, cy, sc, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);

      // Span line of v
      ctx.strokeStyle = isEig ? 'rgba(5,150,105,0.45)' : 'rgba(37,99,235,0.18)';
      ctx.lineWidth = isEig ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - vx * W, cy + vy * W);
      ctx.lineTo(cx + vx * W, cy - vy * W);
      ctx.stroke();

      drawArrow(cx, cy, sc, ax, ay, isEig ? '#059669' : '#e11d48', 3.4, 'Av');
      drawArrow(cx, cy, sc, vx, vy, '#2563eb', 2.8, 'v');

      const tr = cur.A[0][0] + cur.A[1][1];
      const det = cur.A[0][0] * cur.A[1][1] - cur.A[0][1] * cur.A[1][0];
      const disc = tr * tr - 4 * det;

      readout.innerHTML = `
        <div class="gs-mono" style="text-align:center;background:var(--surface-alt);padding:6px;border-radius:7px;">
          A = [[${cur.A[0][0]}, ${cur.A[0][1]}], [${cur.A[1][0]}, ${cur.A[1][1]}]] · tr=${tr}, det=${det}
        </div>
        <div class="gs-mono" style="text-align:center;">
          v = (${fmt(vx)}, ${fmt(vy)}) → Av = (${fmt(ax)}, ${fmt(ay)})
        </div>
        <div>
          <span class="status-pill-inline ${isEig ? 'status-indep' : 'status-dep'}">
            ${isEig ? `🎯 בינגו! וקטור עצמי עם λ ≈ ${fmt(dot)}` : `עדיין לא מקביל (Av × v ≈ ${fmt(cross)})`}
          </span>
        </div>
        <div style="font-size:0.8rem;color:var(--text-soft);">
          פולינום אופייני: <span class="gs-mono">t² − (${tr})t + (${det})</span>
          ${disc < 0 ? ' · <strong>אין שורשים ממשיים (אין ע״ע ב-ℝ!)</strong>' : ''}
        </div>
      `;
    }

    card.querySelectorAll('[data-ep]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = presets.find((x) => x.id === btn.dataset.ep);
        if (!p) return;
        cur = { A: p.A.map((r) => [...r]), deg: p.deg, preset: p.id };
        card.querySelectorAll('[data-ep]').forEach((b) => b.classList.toggle('active', b === btn));
        card.querySelector('#eigDeg').value = p.deg;
        card.querySelector('#eigDegLbl').textContent = `${p.deg}°`;
        renderCanvas();
      });
    });
    card.querySelectorAll('[data-snap]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cur.deg = +btn.dataset.snap;
        card.querySelector('#eigDeg').value = cur.deg;
        card.querySelector('#eigDegLbl').textContent = `${cur.deg}°`;
        renderCanvas();
      });
    });
    card.querySelector('#eigDeg').addEventListener('input', (e) => {
      cur.deg = +e.target.value;
      card.querySelector('#eigDegLbl').textContent = `${cur.deg}°`;
      renderCanvas();
    });

    renderCanvas();
    card._redraw = renderCanvas;
  }

  // =============================
  // Widget 9: Interactive Gram-Schmidt Step-by-Step Calculator (Ch 12)
  // =============================
  function renderGramSchmidtWidget(container) {
    const presets = [
      { id: 'mmn15', label: 'ממ״ן 15 (ℝ⁴)', vecs: [[2, -2, 1, 0], [2, 0, 5, 4]] },
      { id: 'r3a', label: 'בסיס קלאסי ב-ℝ³', vecs: [[1, 1, 0], [1, 0, 1], [0, 1, 1]] },
      { id: 'r3dep', label: 'וקטור שלישי תלוי!', vecs: [[1, 1, 1], [1, -1, 0], [2, 0, 1]] }
    ];
    let curPreset = presets[0];
    let vecs = curPreset.vecs.map((v) => [...v]);

    const card = document.createElement('div');
    card.className = 'widget-card';
    container.appendChild(card);

    function dot(a, b) { return a.reduce((s, x, i) => s + x * b[i], 0); }
    function normSq(a) { return dot(a, a); }
    function fmt(x) { return Math.abs(x) < 1e-6 ? '0' : Number(x.toFixed(3)).toString(); }
    function fmtVec(v) { return `(${v.map(fmt).join(', ')})`; }

    function draw() {
      const Q = makeField(0);
      const qVecs = vecs.map((v) => v.map((x) => Q.fromNum(x)));
      const qDot = (a, b) => a.reduce((s, x, i) => Q.add(s, Q.mul(x, b[i])), Q.fromNum(0));
      const qFmtVec = (v) => `(${v.map((x) => Q.fmt(x)).join(', ')})`;

      const ortho = [];
      let stepsHtml = '';

      qVecs.forEach((u, i) => {
        let w = u.map((x) => ({ ...x }));
        const subParts = [];
        ortho.forEach((p, j) => {
          const num = qDot(u, p);
          const den = qDot(p, p);
          if (Q.isZero(den)) return;
          const coef = Q.mul(num, Q.inv(den));
          w = w.map((val, k) => Q.sub(val, Q.mul(coef, p[k])));
          subParts.push(`(${Q.fmt(coef)})·u${j + 1}*`);
        });
        const wSq = qDot(w, w);
        if (Q.isZero(wSq)) {
          stepsHtml += `<div class="gs-step-card"><strong>שלב ${i + 1}:</strong> u<sub>${i + 1}</sub> = <span class="gs-mono">${qFmtVec(u)}</span> ← יצא <strong>ווקטור האפס!</strong> (תלוי לינארית בקודמיו — מדלגים עליו).</div>`;
        } else {
          ortho.push(w);
          const idx = ortho.length;
          const wLen = Math.sqrt(wSq.n / wSq.d);
          const unit = w.map((c) => (c.n / c.d) / wLen);
          stepsHtml += `
            <div class="gs-step-card">
              <strong>שלב ${i + 1}:</strong>
              <span class="gs-mono">u<sub>${idx}</sub>* = ${subParts.length ? `u<sub>${i + 1}</sub> − ${subParts.join(' − ')} = ` : ''}<strong>${qFmtVec(w)}</strong></span>
              <div style="font-size:0.82rem;color:var(--text-muted);margin-top:4px;">
                ‖u<sub>${idx}</sub>*‖² = <span class="gs-mono">${Q.fmt(wSq)}</span> (אורך ≈ ${fmt(wLen)}) ·
                מנורמל: <span class="gs-mono">v<sub>${idx}</sub> ≈ ${fmtVec(unit)}</span>
              </div>
            </div>
          `;
        }
      });

      // Verify pairwise orthogonality
      let allOrtho = true;
      for (let i = 0; i < ortho.length; i++) {
        for (let j = i + 1; j < ortho.length; j++) {
          if (!Q.isZero(qDot(ortho[i], ortho[j]))) allOrtho = false;
        }
      }
      stepsHtml += `<div class="gs-step-card ortho-ok"><strong>✅ אימות אורתוגונליות בזוגות:</strong> ${allOrtho ? 'כל המכפלות הסקלריות uᵢ* · uⱼ* (i ≠ j) שוות בדיוק ל-0!' : 'שגיאת עיגול'} · ממד המרחב הנפרש = <strong>${ortho.length}</strong>.</div>`;

      const dim = vecs[0].length;
      const inputsHtml = vecs.map((v, i) => `
        <div class="vec-input-row">
          <strong style="direction:ltr;min-width:34px;">u<sub>${i + 1}</sub> =</strong>
          ${v.map((val, j) => `<input type="number" step="1" data-gi="${i}" data-gj="${j}" value="${val}" style="width:52px;">`).join('')}
        </div>
      `).join('');

      card.innerHTML = `
        <div class="widget-header">
          <div class="widget-title">📏 מחשבון גרם-שמידט שלב-אחר-שלב (חישוב שברים מדויק!)</div>
          <div class="widget-presets">
            ${presets.map((p) => `<button class="preset-btn ${p.id === curPreset.id ? 'active' : ''}" data-gp="${p.id}">${p.label}</button>`).join('')}
          </div>
        </div>
        <div class="ctrl-group" style="margin-bottom:10px;">
          <div class="ctrl-group-title">וקטורי הקלט (ב-ℝ<sup>${dim}</sup>) — ניתן לערוך חופשי:</div>
          ${inputsHtml}
        </div>
        <div class="gs-steps-list">${stepsHtml}</div>
      `;

      card.querySelectorAll('[data-gp]').forEach((btn) => {
        btn.addEventListener('click', () => {
          curPreset = presets.find((p) => p.id === btn.dataset.gp) || presets[0];
          vecs = curPreset.vecs.map((v) => [...v]);
          draw();
        });
      });
      card.querySelectorAll('[data-gi]').forEach((inp) => {
        inp.addEventListener('input', () => {
          vecs[+inp.dataset.gi][+inp.dataset.gj] = parseInt(inp.value, 10) || 0;
          draw();
        });
      });
    }

    draw();
  }

  // =============================
  // Widget 10: Exam Timer & 4-of-5 Score Simulator (Exams)
  // =============================
  function renderExamTimerWidget(container, block) {
    const totalSecInit = (block && block.minutes ? block.minutes : 180) * 60;
    let remaining = totalSecInit;
    let timerId = null;

    const card = document.createElement('div');
    card.className = 'widget-card';
    card.innerHTML = `
      <div class="exam-timer-bar">
        <div>
          <strong style="font-size:1rem;">⏱ טיימר סימולציית מבחן (20109)</strong>
          <div style="font-size:0.82rem;color:var(--text-muted);">זמן בחינה סטנדרטי: 3 שעות · בחירת 4 שאלות מתוך 5 (25 נק׳ לכל שאלה).</div>
        </div>
        <div class="exam-clock" id="exClock">03:00:00</div>
        <div style="display:flex;gap:6px;">
          <button class="primary-btn" id="exStartBtn">התחל</button>
          <button class="secondary-btn" id="exResetBtn">↺ איפוס</button>
        </div>
      </div>
      <div class="exam-score-grid">
        ${[1, 2, 3, 4].map((n) => `
          <div class="exam-score-cell">
            <div>שאלה נבחרת ${n}</div>
            <input type="number" min="0" max="25" value="0" class="ex-q-score" aria-label="ציון שאלה ${n}">
            <div style="font-size:0.72rem;color:var(--text-soft);">מתוך 25</div>
          </div>
        `).join('')}
      </div>
      <div id="exTotalBar" style="margin-top:10px;text-align:center;font-weight:700;font-size:0.93rem;">סה״כ ציון סימולציה: 0 / 100</div>
    `;
    container.appendChild(card);

    const clockEl = card.querySelector('#exClock');
    const startBtn = card.querySelector('#exStartBtn');
    const totalBar = card.querySelector('#exTotalBar');

    function fmtClock(sec) {
      const h = Math.floor(sec / 3600);
      const m = Math.floor((sec % 3600) / 60);
      const s = sec % 60;
      return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
    }

    startBtn.addEventListener('click', () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
        startBtn.textContent = 'המשך';
      } else {
        startBtn.textContent = 'השהה';
        timerId = setInterval(() => {
          if (!document.body.contains(card)) { clearInterval(timerId); return; }
          if (remaining > 0) {
            remaining--;
            clockEl.textContent = fmtClock(remaining);
          } else {
            clearInterval(timerId); timerId = null;
            startBtn.textContent = 'הזמן הסתיים!';
          }
        }, 1000);
      }
    });
    card.querySelector('#exResetBtn').addEventListener('click', () => {
      if (timerId) { clearInterval(timerId); timerId = null; }
      remaining = totalSecInit;
      clockEl.textContent = fmtClock(remaining);
      startBtn.textContent = 'התחל';
    });

    card.querySelectorAll('.ex-q-score').forEach((inp) => {
      inp.addEventListener('input', () => {
        let sum = 0;
        card.querySelectorAll('.ex-q-score').forEach((x) => {
          sum += Math.max(0, Math.min(25, parseInt(x.value, 10) || 0));
        });
        const badge = sum >= 85 ? ' 🏆 מעולה!' : (sum >= 60 ? ' ✅ עובר!' : ' (צריך 60 ומעלה לעבור)');
        totalBar.textContent = `סה״כ ציון סימולציה: ${sum} / 100${badge}`;
      });
    });
  }

  // =============================
  // Inline Mid-Slide Mini-Practice (Quick Check)
  // =============================
  function renderQuickCheckBlock(block, container) {
    const items = block.items || [];
    const box = document.createElement('div');
    box.className = 'qc-box';

    const header = document.createElement('div');
    header.className = 'qc-header';
    const titleEl = document.createElement('div');
    titleEl.className = 'qc-title';
    titleEl.textContent = block.title || '⚡ מיני-תרגול מהיר לבדיקת הבנה';
    const scoreEl = document.createElement('div');
    scoreEl.className = 'qc-score';
    header.appendChild(titleEl);
    header.appendChild(scoreEl);
    box.appendChild(header);

    function updateScore() {
      let ok = 0;
      items.forEach((it) => { if (state.quickChecks[it.id]) ok++; });
      scoreEl.textContent = `✓ ${ok}/${items.length} נכונות`;
      scoreEl.classList.toggle('done', ok === items.length && items.length > 0);
    }

    items.forEach((it) => {
      const itemEl = document.createElement('div');
      itemEl.className = 'qc-item' + (state.quickChecks[it.id] ? ' answered-ok' : '');

      if (it.kind === 'open') {
        const badge = document.createElement('div');
        badge.className = 'qc-open-badge';
        badge.textContent = '✍️ שאלה פתוחה קצרה';
        itemEl.appendChild(badge);

        const promptEl = document.createElement('div');
        promptEl.className = 'qc-prompt';
        promptEl.innerHTML = it.prompt;
        itemEl.appendChild(promptEl);

        const scratch = document.createElement('textarea');
        scratch.className = 'qc-scratch';
        scratch.rows = 2;
        scratch.placeholder = 'כתוב כאן טיוטה / דרך פתרון קצרה לעצמך (אופציונלי)...';
        itemEl.appendChild(scratch);

        const actions = document.createElement('div');
        actions.className = 'qc-open-actions';

        let hintPanel = null;
        if (it.hint) {
          const hintBtn = document.createElement('button');
          hintBtn.className = 'secondary-btn';
          hintBtn.type = 'button';
          hintBtn.textContent = '💡 רמז';
          hintPanel = document.createElement('div');
          hintPanel.className = 'qc-explain wrong-feedback';
          hintPanel.style.display = 'none';
          hintPanel.innerHTML = `<strong>💡 רמז:</strong> ${it.hint}`;
          hintBtn.addEventListener('click', () => {
            const show = hintPanel.style.display === 'none';
            hintPanel.style.display = show ? 'block' : 'none';
            hintBtn.textContent = show ? '💡 הסתר רמז' : '💡 רמז';
            if (show) renderMath(hintPanel);
          });
          actions.appendChild(hintBtn);
        }

        const solBtn = document.createElement('button');
        solBtn.className = 'primary-btn';
        solBtn.type = 'button';
        solBtn.textContent = '👁 הצג פתרון';
        const solPanel = document.createElement('div');
        solPanel.className = 'qc-explain';
        solPanel.style.display = 'none';
        solPanel.innerHTML = `<strong>✅ פתרון:</strong> ${it.solution}`;
        solBtn.addEventListener('click', () => {
          const show = solPanel.style.display === 'none';
          solPanel.style.display = show ? 'block' : 'none';
          solBtn.textContent = show ? '👁 הסתר פתרון' : '👁 הצג פתרון';
          if (show) renderMath(solPanel);
        });
        actions.appendChild(solBtn);

        const selfBtn = document.createElement('button');
        selfBtn.className = 'qc-self-btn' + (state.quickChecks[it.id] ? ' done' : '');
        selfBtn.type = 'button';
        selfBtn.textContent = state.quickChecks[it.id] ? '✓ הצלחתי!' : '○ סימנתי שהצלחתי';
        selfBtn.addEventListener('click', () => {
          if (state.quickChecks[it.id]) {
            delete state.quickChecks[it.id];
          } else {
            state.quickChecks[it.id] = true;
          }
          saveState();
          const ok = !!state.quickChecks[it.id];
          selfBtn.classList.toggle('done', ok);
          selfBtn.textContent = ok ? '✓ הצלחתי!' : '○ סימנתי שהצלחתי';
          itemEl.classList.toggle('answered-ok', ok);
          updateScore();
        });
        actions.appendChild(selfBtn);

        itemEl.appendChild(actions);
        if (hintPanel) itemEl.appendChild(hintPanel);
        itemEl.appendChild(solPanel);
        box.appendChild(itemEl);
        return;
      }

      const promptEl = document.createElement('div');
      promptEl.className = 'qc-prompt';
      promptEl.innerHTML = it.prompt;
      itemEl.appendChild(promptEl);

      const optsWrap = document.createElement('div');
      optsWrap.className = 'qc-options';
      const expEl = document.createElement('div');
      expEl.className = 'qc-explain';
      expEl.style.display = 'none';

      it.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.className = 'qc-opt';
        btn.type = 'button';
        btn.innerHTML = optText;
        btn.addEventListener('click', () => {
          const allBtns = optsWrap.querySelectorAll('.qc-opt');
          allBtns.forEach((b) => { b.classList.remove('correct', 'wrong', 'reveal-correct'); });
          if (idx === it.correct) {
            btn.classList.add('correct');
            state.quickChecks[it.id] = true;
            saveState();
            itemEl.classList.add('answered-ok');
            expEl.className = 'qc-explain';
            expEl.innerHTML = `<strong>✅ נכון!</strong> ${it.explanation}`;
          } else {
            btn.classList.add('wrong');
            if (allBtns[it.correct]) allBtns[it.correct].classList.add('reveal-correct');
            expEl.className = 'qc-explain wrong-feedback';
            expEl.innerHTML = `<strong>❌ לא מדויק — נסה שוב או קרא את ההסבר:</strong> ${it.explanation}`;
          }
          expEl.style.display = 'block';
          renderMath(expEl);
          updateScore();
        });
        optsWrap.appendChild(btn);
      });

      itemEl.appendChild(optsWrap);
      itemEl.appendChild(expEl);
      box.appendChild(itemEl);
    });

    updateScore();
    container.appendChild(box);
  }

  // =============================
  // Widget 7: Change of Basis & Coordinates Explorer (Ch 8)
  // =============================
  function renderBasisChangeWidget(container) {
    const presets = [
      { id: 'skew', label: 'בסיס נטוי (2,1), (-1,1)', b1: [2, 1], b2: [-1, 1], vx: 3, vy: 3 },
      { id: 'rot', label: 'בסיס מסובב (1,1), (-1,1)', b1: [1, 1], b2: [-1, 1], vx: 4, vy: 2 },
      { id: 'swap', label: 'החלפת צירים (0,1), (1,0)', b1: [0, 1], b2: [1, 0], vx: 2, vy: -1 }
    ];
    let cur = { b1: [2, 1], b2: [-1, 1], vx: 3, vy: 3, preset: 'skew' };

    const card = document.createElement('div');
    card.className = 'widget-card';
    card.innerHTML = `
      <div class="widget-header">
        <div class="widget-title">🧭 חוקר קואורדינטות ומעבר בין בסיסים (ℝ²)</div>
        <div class="widget-presets">
          ${presets.map((p) => `<button class="preset-btn ${p.id === cur.preset ? 'active' : ''}" data-bp="${p.id}">${p.label}</button>`).join('')}
        </div>
      </div>
      <div class="span2d-layout">
        <div class="span2d-canvas-wrap">
          <canvas id="bcCanvas" width="400" height="400"></canvas>
        </div>
        <div class="span2d-controls">
          <div class="ctrl-group">
            <div class="ctrl-group-title">וקטורי הבסיס החדש B = (b₁, b₂)</div>
            <div class="vec-input-row">
              <span class="vec-swatch" style="background:#2563eb;"></span><strong style="direction:ltr;">b₁ =</strong>
              <input type="number" step="1" min="-4" max="4" id="bcB1x" value="${cur.b1[0]}">,
              <input type="number" step="1" min="-4" max="4" id="bcB1y" value="${cur.b1[1]}">
            </div>
            <div class="vec-input-row">
              <span class="vec-swatch" style="background:#059669;"></span><strong style="direction:ltr;">b₂ =</strong>
              <input type="number" step="1" min="-4" max="4" id="bcB2x" value="${cur.b2[0]}">,
              <input type="number" step="1" min="-4" max="4" id="bcB2y" value="${cur.b2[1]}">
            </div>
          </div>
          <div class="ctrl-group">
            <div class="ctrl-group-title">הוקטור v (בבסיס הסטנדרטי E)</div>
            <div class="slider-row">
              <strong style="color:#e11d48;min-width:50px;direction:ltr;">vₓ = <span id="bcVxLbl">${cur.vx}</span></strong>
              <input type="range" id="bcVx" min="-4" max="4" step="1" value="${cur.vx}">
            </div>
            <div class="slider-row">
              <strong style="color:#e11d48;min-width:50px;direction:ltr;">vᵧ = <span id="bcVyLbl">${cur.vy}</span></strong>
              <input type="range" id="bcVy" min="-4" max="4" step="1" value="${cur.vy}">
            </div>
          </div>
          <div class="span2d-readout" id="bcReadout"></div>
        </div>
      </div>
    `;
    container.appendChild(card);

    const canvas = card.querySelector('#bcCanvas');
    const ctx = canvas.getContext('2d');
    const readout = card.querySelector('#bcReadout');

    function fmt(n) { return Math.abs(n) < 1e-6 ? '0' : Number(n.toFixed(2)).toString(); }

    function drawArrow(cx, cy, sc, x, y, color, lw, label) {
      const px = cx + x * sc, py = cy - y * sc;
      ctx.save();
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();
      const len = Math.hypot(px - cx, py - cy);
      if (len > 6) {
        const ang = Math.atan2(py - cy, px - cx);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - 9 * Math.cos(ang - 0.5), py - 9 * Math.sin(ang - 0.5));
        ctx.lineTo(px - 9 * Math.cos(ang + 0.5), py - 9 * Math.sin(ang + 0.5));
        ctx.closePath(); ctx.fill();
      }
      if (label) {
        ctx.font = 'bold 12px Heebo, sans-serif';
        ctx.fillText(label, px + 7, py - 5);
      }
      ctx.restore();
    }

    function renderCanvas() {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const W = canvas.width, H = canvas.height, cx = W / 2, cy = H / 2, sc = W / 10;
      const [a, c] = cur.b1;
      const [b, d] = cur.b2;
      const det = a * d - b * c;
      const valid = Math.abs(det) > 1e-9;

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = isDark ? '#111827' : '#ffffff';
      ctx.fillRect(0, 0, W, H);

      // Standard light grid
      ctx.strokeStyle = isDark ? '#1f2937' : '#f1f5f9';
      ctx.lineWidth = 1;
      for (let i = -5; i <= 5; i++) {
        ctx.beginPath(); ctx.moveTo(cx + i * sc, 0); ctx.lineTo(cx + i * sc, H); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, cy - i * sc); ctx.lineTo(W, cy - i * sc); ctx.stroke();
      }

      // Tilted B grid
      if (valid) {
        ctx.strokeStyle = isDark ? 'rgba(96,165,250,0.22)' : 'rgba(59,91,219,0.16)';
        ctx.lineWidth = 1;
        for (let k = -6; k <= 6; k++) {
          ctx.beginPath();
          ctx.moveTo(cx + (k * a - 6 * b) * sc, cy - (k * c - 6 * d) * sc);
          ctx.lineTo(cx + (k * a + 6 * b) * sc, cy - (k * c + 6 * d) * sc);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(cx + (k * b - 6 * a) * sc, cy - (k * d - 6 * c) * sc);
          ctx.lineTo(cx + (k * b + 6 * a) * sc, cy - (k * d + 6 * c) * sc);
          ctx.stroke();
        }
      }

      // Basis vectors & v
      drawArrow(cx, cy, sc, a, c, '#2563eb', 2.8, 'b₁');
      drawArrow(cx, cy, sc, b, d, '#059669', 2.8, 'b₂');
      drawArrow(cx, cy, sc, cur.vx, cur.vy, '#e11d48', 3.4, 'v');

      if (!valid) {
        readout.innerHTML = `<span class="status-pill-inline status-dep">⚠ b₁ ו-b₂ תלויים לינארית — זה לא בסיס!</span>`;
        return;
      }

      const c1 = (d * cur.vx - b * cur.vy) / det;
      const c2 = (-c * cur.vx + a * cur.vy) / det;

      readout.innerHTML = `
        <div style="font-size:0.84rem;">מטריצת המעבר מ-<strong>B ל-E</strong> (עמודותיה הם b₁, b₂):</div>
        <div style="direction:ltr;font-family:'JetBrains Mono',monospace;text-align:center;background:var(--surface-alt);padding:6px;border-radius:7px;">
          M<sub>B→E</sub> = [[${a}, ${b}], [${c}, ${d}]] &nbsp;|&nbsp; det = ${det}
        </div>
        <div style="direction:ltr;font-family:'JetBrains Mono',monospace;font-size:0.84rem;text-align:center;">
          [v]<sub>E</sub> = (${cur.vx}, ${cur.vy})<sup>t</sup> &nbsp;⟷&nbsp; <strong>[v]<sub>B</sub> = (${fmt(c1)}, ${fmt(c2)})<sup>t</sup></strong>
        </div>
        <div style="font-size:0.8rem;color:var(--text-soft);text-align:center;">
          בדיקה: ${fmt(c1)}·b₁ + ${fmt(c2)}·b₂ = (${fmt(c1 * a + c2 * b)}, ${fmt(c1 * c + c2 * d)}) = v ✓
        </div>
      `;
    }

    card.querySelectorAll('[data-bp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = presets.find((x) => x.id === btn.dataset.bp);
        if (!p) return;
        cur = { b1: [...p.b1], b2: [...p.b2], vx: p.vx, vy: p.vy, preset: p.id };
        card.querySelectorAll('[data-bp]').forEach((b) => b.classList.toggle('active', b === btn));
        card.querySelector('#bcB1x').value = p.b1[0]; card.querySelector('#bcB1y').value = p.b1[1];
        card.querySelector('#bcB2x').value = p.b2[0]; card.querySelector('#bcB2y').value = p.b2[1];
        card.querySelector('#bcVx').value = p.vx; card.querySelector('#bcVy').value = p.vy;
        card.querySelector('#bcVxLbl').textContent = p.vx; card.querySelector('#bcVyLbl').textContent = p.vy;
        renderCanvas();
      });
    });
    [['bcB1x', 'b1', 0], ['bcB1y', 'b1', 1], ['bcB2x', 'b2', 0], ['bcB2y', 'b2', 1]].forEach(([id, key, idx]) => {
      card.querySelector(`#${id}`).addEventListener('input', (e) => { cur[key][idx] = parseFloat(e.target.value) || 0; renderCanvas(); });
    });
    card.querySelector('#bcVx').addEventListener('input', (e) => { cur.vx = +e.target.value; card.querySelector('#bcVxLbl').textContent = cur.vx; renderCanvas(); });
    card.querySelector('#bcVy').addEventListener('input', (e) => { cur.vy = +e.target.value; card.querySelector('#bcVyLbl').textContent = cur.vy; renderCanvas(); });

    renderCanvas();
    card._redraw = renderCanvas;
  }

  // =============================
  // Widget 8: 2×2 Eigenvector & Eigenvalue Explorer (Ch 11)
  // =============================
  function renderEigen2DWidget(container) {
    const presets = [
      { id: 'diag', label: 'לכסינה (ע״ע 3 ו-1)', A: [[2, 1], [1, 2]], deg: 45 },
      { id: 'shear', label: 'גזירה (לא לכסינה!)', A: [[1, 1], [0, 1]], deg: 20 },
      { id: 'rot', label: 'סיבוב 90° (אין ע״ע ב-ℝ)', A: [[0, -1], [1, 0]], deg: 35 },
      { id: 'refl', label: 'שיקוף (ע״ע 1 ו-−1)', A: [[0, 1], [1, 0]], deg: 135 }
    ];
    let cur = { A: [[2, 1], [1, 2]], deg: 45, preset: 'diag' };

    const card = document.createElement('div');
    card.className = 'widget-card';
    card.innerHTML = `
      <div class="widget-header">
        <div class="widget-title">🎯 ציד וקטורים עצמיים ב-ℝ² (סובב את v וראה מתי Av מקביל אליו!)</div>
        <div class="widget-presets">
          ${presets.map((p) => `<button class="preset-btn ${p.id === cur.preset ? 'active' : ''}" data-ep="${p.id}">${p.label}</button>`).join('')}
        </div>
      </div>
      <div class="span2d-layout">
        <div class="span2d-canvas-wrap">
          <canvas id="eigCanvas" width="400" height="400"></canvas>
        </div>
        <div class="span2d-controls">
          <div class="ctrl-group">
            <div class="ctrl-group-title">זווית הווקטור v = (cos θ, sin θ)</div>
            <div class="slider-row">
              <strong style="min-width:66px;direction:ltr;">θ = <span id="eigDegLbl">${cur.deg}°</span></strong>
              <input type="range" id="eigDeg" min="0" max="360" step="1" value="${cur.deg}">
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
              <button class="secondary-btn" data-snap="0">0°</button>
              <button class="secondary-btn" data-snap="45">45°</button>
              <button class="secondary-btn" data-snap="90">90°</button>
              <button class="secondary-btn" data-snap="135">135°</button>
              <button class="secondary-btn" data-snap="180">180°</button>
            </div>
          </div>
          <div class="span2d-readout" id="eigReadout"></div>
        </div>
      </div>
    `;
    container.appendChild(card);

    const canvas = card.querySelector('#eigCanvas');
    const ctx = canvas.getContext('2d');
    const readout = card.querySelector('#eigReadout');

    function fmt(n) { return Math.abs(n) < 1e-4 ? '0' : Number(n.toFixed(2)).toString(); }

    function drawArrow(cx, cy, sc, x, y, color, lw, label) {
      const px = cx + x * sc, py = cy - y * sc;
      ctx.save();
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();
      const len = Math.hypot(px - cx, py - cy);
      if (len > 6) {
        const ang = Math.atan2(py - cy, px - cx);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - 10 * Math.cos(ang - 0.45), py - 10 * Math.sin(ang - 0.45));
        ctx.lineTo(px - 10 * Math.cos(ang + 0.45), py - 10 * Math.sin(ang + 0.45));
        ctx.closePath(); ctx.fill();
      }
      if (label) {
        ctx.font = 'bold 13px Heebo, sans-serif';
        ctx.fillText(label, px + 8, py - 6);
      }
      ctx.restore();
    }

    function renderCanvas() {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const W = canvas.width, H = canvas.height, cx = W / 2, cy = H / 2, sc = W / 8;
      const rad = (cur.deg * Math.PI) / 180;
      const vx = Math.cos(rad), vy = Math.sin(rad);
      const ax = cur.A[0][0] * vx + cur.A[0][1] * vy;
      const ay = cur.A[1][0] * vx + cur.A[1][1] * vy;
      const cross = vx * ay - vy * ax;
      const dot = vx * ax + vy * ay;
      const isEig = Math.abs(cross) < 0.055;

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = isDark ? (isEig ? '#0d261d' : '#111827') : (isEig ? '#ecfdf5' : '#ffffff');
      ctx.fillRect(0, 0, W, H);

      // Grid
      ctx.strokeStyle = isDark ? '#24304a' : '#edf0f5';
      ctx.lineWidth = 1;
      for (let i = -4; i <= 4; i++) {
        ctx.beginPath(); ctx.moveTo(cx + i * sc, 0); ctx.lineTo(cx + i * sc, H); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, cy - i * sc); ctx.lineTo(W, cy - i * sc); ctx.stroke();
      }
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();

      // Unit circle
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.28)' : 'rgba(100,116,139,0.22)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(cx, cy, sc, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);

      // Span line of v
      ctx.strokeStyle = isEig ? 'rgba(5,150,105,0.45)' : 'rgba(37,99,235,0.18)';
      ctx.lineWidth = isEig ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - vx * W, cy + vy * W);
      ctx.lineTo(cx + vx * W, cy - vy * W);
      ctx.stroke();

      drawArrow(cx, cy, sc, ax, ay, isEig ? '#059669' : '#e11d48', 3.4, 'Av');
      drawArrow(cx, cy, sc, vx, vy, '#2563eb', 2.8, 'v');

      const tr = cur.A[0][0] + cur.A[1][1];
      const det = cur.A[0][0] * cur.A[1][1] - cur.A[0][1] * cur.A[1][0];
      const disc = tr * tr - 4 * det;

      readout.innerHTML = `
        <div class="gs-mono" style="text-align:center;background:var(--surface-alt);padding:6px;border-radius:7px;">
          A = [[${cur.A[0][0]}, ${cur.A[0][1]}], [${cur.A[1][0]}, ${cur.A[1][1]}]] · tr=${tr}, det=${det}
        </div>
        <div class="gs-mono" style="text-align:center;">
          v = (${fmt(vx)}, ${fmt(vy)}) → Av = (${fmt(ax)}, ${fmt(ay)})
        </div>
        <div>
          <span class="status-pill-inline ${isEig ? 'status-indep' : 'status-dep'}">
            ${isEig ? `🎯 בינגו! וקטור עצמי עם λ ≈ ${fmt(dot)}` : `עדיין לא מקביל (Av × v ≈ ${fmt(cross)})`}
          </span>
        </div>
        <div style="font-size:0.8rem;color:var(--text-soft);">
          פולינום אופייני: <span class="gs-mono">t² − (${tr})t + (${det})</span>
          ${disc < 0 ? ' · <strong>אין שורשים ממשיים (אין ע״ע ב-ℝ!)</strong>' : ''}
        </div>
      `;
    }

    card.querySelectorAll('[data-ep]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = presets.find((x) => x.id === btn.dataset.ep);
        if (!p) return;
        cur = { A: p.A.map((r) => [...r]), deg: p.deg, preset: p.id };
        card.querySelectorAll('[data-ep]').forEach((b) => b.classList.toggle('active', b === btn));
        card.querySelector('#eigDeg').value = p.deg;
        card.querySelector('#eigDegLbl').textContent = `${p.deg}°`;
        renderCanvas();
      });
    });
    card.querySelectorAll('[data-snap]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cur.deg = +btn.dataset.snap;
        card.querySelector('#eigDeg').value = cur.deg;
        card.querySelector('#eigDegLbl').textContent = `${cur.deg}°`;
        renderCanvas();
      });
    });
    card.querySelector('#eigDeg').addEventListener('input', (e) => {
      cur.deg = +e.target.value;
      card.querySelector('#eigDegLbl').textContent = `${cur.deg}°`;
      renderCanvas();
    });

    renderCanvas();
    card._redraw = renderCanvas;
  }

  // =============================
  // Widget 9: Interactive Gram-Schmidt Step-by-Step Calculator (Ch 12)
  // =============================
  function renderGramSchmidtWidget(container) {
    const presets = [
      { id: 'mmn15', label: 'ממ״ן 15 (ℝ⁴)', vecs: [[2, -2, 1, 0], [2, 0, 5, 4]] },
      { id: 'r3a', label: 'בסיס קלאסי ב-ℝ³', vecs: [[1, 1, 0], [1, 0, 1], [0, 1, 1]] },
      { id: 'r3dep', label: 'וקטור שלישי תלוי!', vecs: [[1, 1, 1], [1, -1, 0], [2, 0, 1]] }
    ];
    let curPreset = presets[0];
    let vecs = curPreset.vecs.map((v) => [...v]);

    const card = document.createElement('div');
    card.className = 'widget-card';
    container.appendChild(card);

    function dot(a, b) { return a.reduce((s, x, i) => s + x * b[i], 0); }
    function normSq(a) { return dot(a, a); }
    function fmt(x) { return Math.abs(x) < 1e-6 ? '0' : Number(x.toFixed(3)).toString(); }
    function fmtVec(v) { return `(${v.map(fmt).join(', ')})`; }

    function draw() {
      const Q = makeField(0);
      const qVecs = vecs.map((v) => v.map((x) => Q.fromNum(x)));
      const qDot = (a, b) => a.reduce((s, x, i) => Q.add(s, Q.mul(x, b[i])), Q.fromNum(0));
      const qFmtVec = (v) => `(${v.map((x) => Q.fmt(x)).join(', ')})`;

      const ortho = [];
      let stepsHtml = '';

      qVecs.forEach((u, i) => {
        let w = u.map((x) => ({ ...x }));
        const subParts = [];
        ortho.forEach((p, j) => {
          const num = qDot(u, p);
          const den = qDot(p, p);
          if (Q.isZero(den)) return;
          const coef = Q.mul(num, Q.inv(den));
          w = w.map((val, k) => Q.sub(val, Q.mul(coef, p[k])));
          subParts.push(`(${Q.fmt(coef)})·u${j + 1}*`);
        });
        const wSq = qDot(w, w);
        if (Q.isZero(wSq)) {
          stepsHtml += `<div class="gs-step-card"><strong>שלב ${i + 1}:</strong> u<sub>${i + 1}</sub> = <span class="gs-mono">${qFmtVec(u)}</span> ← יצא <strong>ווקטור האפס!</strong> (תלוי לינארית בקודמיו — מדלגים עליו).</div>`;
        } else {
          ortho.push(w);
          const idx = ortho.length;
          const wLen = Math.sqrt(wSq.n / wSq.d);
          const unit = w.map((c) => (c.n / c.d) / wLen);
          stepsHtml += `
            <div class="gs-step-card">
              <strong>שלב ${i + 1}:</strong>
              <span class="gs-mono">u<sub>${idx}</sub>* = ${subParts.length ? `u<sub>${i + 1}</sub> − ${subParts.join(' − ')} = ` : ''}<strong>${qFmtVec(w)}</strong></span>
              <div style="font-size:0.82rem;color:var(--text-muted);margin-top:4px;">
                ‖u<sub>${idx}</sub>*‖² = <span class="gs-mono">${Q.fmt(wSq)}</span> (אורך ≈ ${fmt(wLen)}) ·
                מנורמל: <span class="gs-mono">v<sub>${idx}</sub> ≈ ${fmtVec(unit)}</span>
              </div>
            </div>
          `;
        }
      });

      // Verify pairwise orthogonality
      let allOrtho = true;
      for (let i = 0; i < ortho.length; i++) {
        for (let j = i + 1; j < ortho.length; j++) {
          if (!Q.isZero(qDot(ortho[i], ortho[j]))) allOrtho = false;
        }
      }
      stepsHtml += `<div class="gs-step-card ortho-ok"><strong>✅ אימות אורתוגונליות בזוגות:</strong> ${allOrtho ? 'כל המכפלות הסקלריות uᵢ* · uⱼ* (i ≠ j) שוות בדיוק ל-0!' : 'שגיאת עיגול'} · ממד המרחב הנפרש = <strong>${ortho.length}</strong>.</div>`;

      const dim = vecs[0].length;
      const inputsHtml = vecs.map((v, i) => `
        <div class="vec-input-row">
          <strong style="direction:ltr;min-width:34px;">u<sub>${i + 1}</sub> =</strong>
          ${v.map((val, j) => `<input type="number" step="1" data-gi="${i}" data-gj="${j}" value="${val}" style="width:52px;">`).join('')}
        </div>
      `).join('');

      card.innerHTML = `
        <div class="widget-header">
          <div class="widget-title">📏 מחשבון גרם-שמידט שלב-אחר-שלב (חישוב שברים מדויק!)</div>
          <div class="widget-presets">
            ${presets.map((p) => `<button class="preset-btn ${p.id === curPreset.id ? 'active' : ''}" data-gp="${p.id}">${p.label}</button>`).join('')}
          </div>
        </div>
        <div class="ctrl-group" style="margin-bottom:10px;">
          <div class="ctrl-group-title">וקטורי הקלט (ב-ℝ<sup>${dim}</sup>) — ניתן לערוך חופשי:</div>
          ${inputsHtml}
        </div>
        <div class="gs-steps-list">${stepsHtml}</div>
      `;

      card.querySelectorAll('[data-gp]').forEach((btn) => {
        btn.addEventListener('click', () => {
          curPreset = presets.find((p) => p.id === btn.dataset.gp) || presets[0];
          vecs = curPreset.vecs.map((v) => [...v]);
          draw();
        });
      });
      card.querySelectorAll('[data-gi]').forEach((inp) => {
        inp.addEventListener('input', () => {
          vecs[+inp.dataset.gi][+inp.dataset.gj] = parseInt(inp.value, 10) || 0;
          draw();
        });
      });
    }

    draw();
  }

  // =============================
  // Widget 10: Exam Timer & 4-of-5 Score Simulator (Exams)
  // =============================
  function renderExamTimerWidget(container, block) {
    const totalSecInit = (block && block.minutes ? block.minutes : 180) * 60;
    let remaining = totalSecInit;
    let timerId = null;

    const card = document.createElement('div');
    card.className = 'widget-card';
    card.innerHTML = `
      <div class="exam-timer-bar">
        <div>
          <strong style="font-size:1rem;">⏱ טיימר סימולציית מבחן (20109)</strong>
          <div style="font-size:0.82rem;color:var(--text-muted);">זמן בחינה סטנדרטי: 3 שעות · בחירת 4 שאלות מתוך 5 (25 נק׳ לכל שאלה).</div>
        </div>
        <div class="exam-clock" id="exClock">03:00:00</div>
        <div style="display:flex;gap:6px;">
          <button class="primary-btn" id="exStartBtn">התחל</button>
          <button class="secondary-btn" id="exResetBtn">↺ איפוס</button>
        </div>
      </div>
      <div class="exam-score-grid">
        ${[1, 2, 3, 4].map((n) => `
          <div class="exam-score-cell">
            <div>שאלה נבחרת ${n}</div>
            <input type="number" min="0" max="25" value="0" class="ex-q-score" aria-label="ציון שאלה ${n}">
            <div style="font-size:0.72rem;color:var(--text-soft);">מתוך 25</div>
          </div>
        `).join('')}
      </div>
      <div id="exTotalBar" style="margin-top:10px;text-align:center;font-weight:700;font-size:0.93rem;">סה״כ ציון סימולציה: 0 / 100</div>
    `;
    container.appendChild(card);

    const clockEl = card.querySelector('#exClock');
    const startBtn = card.querySelector('#exStartBtn');
    const totalBar = card.querySelector('#exTotalBar');

    function fmtClock(sec) {
      const h = Math.floor(sec / 3600);
      const m = Math.floor((sec % 3600) / 60);
      const s = sec % 60;
      return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
    }

    startBtn.addEventListener('click', () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
        startBtn.textContent = 'המשך';
      } else {
        startBtn.textContent = 'השהה';
        timerId = setInterval(() => {
          if (!document.body.contains(card)) { clearInterval(timerId); return; }
          if (remaining > 0) {
            remaining--;
            clockEl.textContent = fmtClock(remaining);
          } else {
            clearInterval(timerId); timerId = null;
            startBtn.textContent = 'הזמן הסתיים!';
          }
        }, 1000);
      }
    });
    card.querySelector('#exResetBtn').addEventListener('click', () => {
      if (timerId) { clearInterval(timerId); timerId = null; }
      remaining = totalSecInit;
      clockEl.textContent = fmtClock(remaining);
      startBtn.textContent = 'התחל';
    });

    card.querySelectorAll('.ex-q-score').forEach((inp) => {
      inp.addEventListener('input', () => {
        let sum = 0;
        card.querySelectorAll('.ex-q-score').forEach((x) => {
          sum += Math.max(0, Math.min(25, parseInt(x.value, 10) || 0));
        });
        const badge = sum >= 85 ? ' 🏆 מעולה!' : (sum >= 60 ? ' ✅ עובר!' : ' (צריך 60 ומעלה לעבור)');
        totalBar.textContent = `סה״כ ציון סימולציה: ${sum} / 100${badge}`;
      });
    });
  }

  // =============================
  // Main Slide Rendering
  // =============================
  function escapeAttr(str) {
    return String(str).replace(/"/g, '&quot;');
  }

  function renderPlannedChapter(meta) {
    crumbChapter.textContent = meta.title;
    crumbSlide.textContent = 'תכנון השלב הבא';
    slideDots.innerHTML = '';
    slideProgressFill.style.width = '0%';
    slideCounter.textContent = '—';
    prevSlideBtn.disabled = true;
    nextSlideBtn.disabled = true;
    markCompleteBtn.style.display = 'none';

    const items = (meta.plannedTopics || []).map((t) => `<li>${t}</li>`).join('');
    const excluded = meta.excludedNote
      ? `<div class="callout box-tip" style="max-width:620px;margin:16px auto 0;text-align:right;">
           <div class="callout-label">📌 סעיפי רשות שמחוץ למבחן</div>
           <div class="callout-body">${meta.excludedNote}</div>
         </div>`
      : '';

    slideContainer.innerHTML = `
      <div class="planned-hero">
        <div class="planned-icon">🧩</div>
        <h2 class="slide-title">${meta.title}</h2>
        <p class="slide-subtitle">${meta.subtitle || ''} — מוכן לבנייה בשלב הבא לאחר אישור הסגנון של פרקים 1–2.</p>
        <div class="planned-list">
          <h4 style="margin-top:0;">מה יכלול הפרק:</h4>
          <ul>${items}</ul>
        </div>
        ${excluded}
        <div style="margin-top:24px;">
          <button class="primary-btn" id="backToCh1Btn">חזרה לפרק 1</button>
        </div>
      </div>
    `;
    renderMath(slideContainer);
    document.getElementById('backToCh1Btn').addEventListener('click', () => {
      state.chapterId = 'ch01';
      state.slideIndex = 0;
      saveState();
      renderAll();
    });
  }

  function renderSlide() {
    if (typeof stopTTS === 'function') stopTTS();
    const meta = SYLLABUS.find((s) => s.id === state.chapterId) || SYLLABUS[0];
    const ch = CHAPTER_DATA[meta.id];
    if (!ch || !ch.slides || !ch.slides.length) {
      renderPlannedChapter(meta);
      return;
    }

    if (state.slideIndex < 0) state.slideIndex = 0;
    if (state.slideIndex >= ch.slides.length) state.slideIndex = ch.slides.length - 1;

    const slide = ch.slides[state.slideIndex];
    const slideKey = `${meta.id}:${state.slideIndex}`;
    const isDone = !!state.completedSlides[slideKey];

    // Update topbar
    crumbChapter.textContent = meta.title;
    crumbSlide.textContent = slide.title;
    slideProgressFill.style.width = `${((state.slideIndex + 1) / ch.slides.length) * 100}%`;
    slideCounter.textContent = `${state.slideIndex + 1} / ${ch.slides.length}`;
    markCompleteBtn.style.display = 'inline-flex';
    markCompleteBtn.classList.toggle('completed', isDone);
    markCompleteBtn.textContent = isDone ? '✓ הושלם' : '○ סמן כהושלם';

    // Slide dots
    slideDots.innerHTML = '';
    ch.slides.forEach((s, idx) => {
      const dot = document.createElement('button');
      dot.className = 'slide-dot';
      dot.title = `${idx + 1}. ${s.title}`;
      if (state.completedSlides[`${meta.id}:${idx}`]) dot.classList.add('completed');
      if (idx === state.slideIndex) dot.classList.add('active');
      dot.addEventListener('click', () => {
        state.slideIndex = idx;
        saveState();
        renderAll();
      });
      slideDots.appendChild(dot);
    });

    // Build slide DOM
    slideContainer.innerHTML = '';
    const header = document.createElement('div');
    header.className = 'slide-header';
    header.innerHTML = `
      <div class="slide-tag">${slide.tag || `שקף ${state.slideIndex + 1}`}</div>
      <h2 class="slide-title">${slide.title}</h2>
      ${slide.subtitle ? `<p class="slide-subtitle">${slide.subtitle}</p>` : ''}
    `;
    slideContainer.appendChild(header);

    const body = document.createElement('div');
    body.className = 'slide-body';
    slideContainer.appendChild(body);

    (slide.blocks || []).forEach((block) => {
      if (block.type === 'html') {
        const div = document.createElement('div');
        div.innerHTML = block.content;
        body.appendChild(div);
      } else if (block.type === 'def' || block.type === 'thm' || block.type === 'tip' || block.type === 'example') {
        const clsMap = {
          def: { box: 'box-def', icon: '📘' },
          thm: { box: 'box-thm', icon: '📐' },
          tip: { box: 'box-tip', icon: '💡' },
          example: { box: 'box-example', icon: '✏️' }
        };
        const m = clsMap[block.type];
        const div = document.createElement('div');
        div.className = `callout ${m.box}`;
        div.innerHTML = `
          <div class="callout-head-row">
            <div class="callout-label">${m.icon} ${block.label || ''}</div>
            ${ttsSupported ? '<button type="button" class="callout-tts-btn" title="הקרא קטע זה" aria-label="הקרא קטע זה">🔊</button>' : ''}
          </div>
          <div class="callout-body">${block.content}</div>
          ${block.visual ? renderConceptVisual(block.visual) : ''}
        `;
        const calloutTtsBtn = div.querySelector('.callout-tts-btn');
        if (calloutTtsBtn) {
          calloutTtsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            speakSingleElement(div);
          });
        }
        body.appendChild(div);
      } else if (block.type === 'visual') {
        const div = document.createElement('div');
        div.innerHTML = renderConceptVisual(block);
        body.appendChild(div);
      } else if (block.type === 'videos') {
        const div = document.createElement('div');
        div.innerHTML = renderVideosBlock(block);
        body.appendChild(div);
      } else if (block.type === 'widget') {
        if (block.name === 'row-reducer') renderRowReducerWidget(body);
        else if (block.name === 'span-2d') renderSpan2DWidget(body);
        else if (block.name === 'matrix-lab') renderMatrixLabWidget(body);
        else if (block.name === 'det-explorer') renderDetExplorerWidget(body);
        else if (block.name === 'zp-lab') renderZpLabWidget(body);
        else if (block.name === 'complex-roots') renderComplexRootsWidget(body);
        else if (block.name === 'basis-change') renderBasisChangeWidget(body);
        else if (block.name === 'eigen-2d') renderEigen2DWidget(body);
        else if (block.name === 'gram-schmidt') renderGramSchmidtWidget(body);
        else if (block.name === 'exam-timer') renderExamTimerWidget(body, block);
      } else if (block.type === 'quick_check') {
        renderQuickCheckBlock(block, body);
      } else if (block.type === 'definitions_deck') {
        renderDefinitionsDeck(block, body);
      } else if (block.type === 'exercises') {
        renderExercisesBlock(block, body);
      } else if (block.type === 'tf_arena') {
        renderTFArenaBlock(block, body);
      } else if (block.type === 'review_hub') {
        renderReviewHubBlock(block, body);
      }
    });

    // Prev / Next buttons (support moving to next active chapter at the end)
    prevSlideBtn.disabled = state.slideIndex === 0 && !getPrevActiveChapter(meta.id);
    const nextCh = getNextActiveChapter(meta.id);
    if (state.slideIndex < ch.slides.length - 1) {
      nextSlideBtn.disabled = false;
      nextSlideBtn.innerHTML = `<span>השקף הבא</span><span>←</span>`;
    } else if (nextCh) {
      nextSlideBtn.disabled = false;
      nextSlideBtn.innerHTML = `<span>עבור ל${nextCh.shortLabel}</span><span>←</span>`;
    } else {
      nextSlideBtn.disabled = true;
      nextSlideBtn.innerHTML = `<span>סוף הפרקים הפעילים</span>`;
    }

    renderMath(slideContainer);
    fixSvgHebrewBidi(slideContainer);
    slideScroll.scrollTop = 0;
  }

  function getActiveChapters() {
    return SYLLABUS.filter((s) => !!getSlidesForChapter(s.id));
  }

  function getNextActiveChapter(chId) {
    const active = getActiveChapters();
    const idx = active.findIndex((c) => c.id === chId);
    return idx >= 0 && idx < active.length - 1 ? active[idx + 1] : null;
  }

  function getPrevActiveChapter(chId) {
    const active = getActiveChapters();
    const idx = active.findIndex((c) => c.id === chId);
    return idx > 0 ? active[idx - 1] : null;
  }

  function goNext() {
    const slides = getSlidesForChapter(state.chapterId);
    if (!slides) return;
    // Mark current slide completed automatically when advancing
    state.completedSlides[`${state.chapterId}:${state.slideIndex}`] = true;
    if (state.slideIndex < slides.length - 1) {
      state.slideIndex++;
    } else {
      const nextCh = getNextActiveChapter(state.chapterId);
      if (nextCh) {
        state.chapterId = nextCh.id;
        state.slideIndex = 0;
      }
    }
    saveState();
    renderAll();
  }

  function goPrev() {
    const slides = getSlidesForChapter(state.chapterId);
    if (!slides) return;
    if (state.slideIndex > 0) {
      state.slideIndex--;
    } else {
      const prevCh = getPrevActiveChapter(state.chapterId);
      if (prevCh) {
        const prevSlides = getSlidesForChapter(prevCh.id);
        state.chapterId = prevCh.id;
        state.slideIndex = prevSlides.length - 1;
      }
    }
    saveState();
    renderAll();
  }

  function renderAll() {
    renderSidebar();
    renderSlide();
  }

  // =============================
  // Global Events
  // =============================
  sidebarToggleBtn.addEventListener('click', () => {
    appShell.classList.toggle('sidebar-collapsed');
  });
  sidebarCloseBtn.addEventListener('click', () => {
    appShell.classList.add('sidebar-collapsed');
  });
  sidebarBackdrop.addEventListener('click', () => {
    appShell.classList.add('sidebar-collapsed');
  });

  themeToggleBtn.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    themeToggleBtn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
    saveState();
    // Redraw active canvas widgets if present
    slideContainer.querySelectorAll('.widget-card').forEach((w) => {
      if (typeof w._redraw === 'function') w._redraw();
    });
  });
  themeToggleBtn.textContent = state.theme === 'dark' ? '☀️' : '🌙';

  markCompleteBtn.addEventListener('click', () => {
    const key = `${state.chapterId}:${state.slideIndex}`;
    if (state.completedSlides[key]) delete state.completedSlides[key];
    else state.completedSlides[key] = true;
    saveState();
    renderAll();
  });

  resetProgressBtn.addEventListener('click', () => {
    if (!confirm('לאפס את כל סימוני ההתקדמות והשאלות שפתרת?')) return;
    state = { ...defaultState, theme: state.theme };
    saveState();
    renderAll();
  });

  const fullscreenToggleBtn = document.getElementById('fullscreenToggleBtn');
  const FS_ENTER_SVG = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>';
  const FS_EXIT_SVG = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></svg>';
  const isFullscreen = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  const syncFullscreenBtn = () => {
    if (!fullscreenToggleBtn) return;
    const active = isFullscreen();
    fullscreenToggleBtn.innerHTML = active ? FS_EXIT_SVG : FS_ENTER_SVG;
    fullscreenToggleBtn.title = active ? 'יציאה ממסך מלא (Esc)' : 'מסך מלא (F)';
    fullscreenToggleBtn.setAttribute('aria-label', active ? 'יציאה ממסך מלא' : 'מעבר למסך מלא');
    fullscreenToggleBtn.classList.toggle('is-active', active);
  };
  const toggleFullscreen = () => {
    try {
      if (isFullscreen()) {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        const p = exit && exit.call(document);
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } else {
        const el = document.documentElement;
        const req = el.requestFullscreen || el.webkitRequestFullscreen;
        const p = req && req.call(el);
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    } catch {
      // Ignore fullscreen errors (e.g. blocked by browser policy)
    }
  };
  if (fullscreenToggleBtn) {
    if (!document.fullscreenEnabled && !document.webkitFullscreenEnabled) {
      fullscreenToggleBtn.style.display = 'none';
    } else {
      fullscreenToggleBtn.addEventListener('click', toggleFullscreen);
      document.addEventListener('fullscreenchange', syncFullscreenBtn);
      document.addEventListener('webkitfullscreenchange', syncFullscreenBtn);
      syncFullscreenBtn();
    }
  }

  // =============================
  // Global Fast Search Modal (Ctrl+K)
  // =============================
  const searchOpenBtn = document.getElementById('searchOpenBtn');
  const searchModal = document.getElementById('searchModal');
  const searchBackdrop = document.getElementById('searchBackdrop');
  const searchCloseBtn = document.getElementById('searchCloseBtn');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  let searchIndex = null;
  let searchActiveIdx = 0;
  let searchMatches = [];

  function stripToText(html) {
    return String(html || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function buildSearchIndex() {
    if (searchIndex) return searchIndex;
    const entries = [];
    SYLLABUS.forEach((meta) => {
      if (meta.id === 'review_hub') return;
      const ch = CHAPTER_DATA[meta.id];
      if (!ch || !Array.isArray(ch.slides)) return;
      ch.slides.forEach((slide, slideIdx) => {
        const chLabel = meta.shortLabel || meta.title;
        entries.push({
          type: 'שקף',
          title: stripToText(slide.title),
          snippet: stripToText(slide.subtitle || slide.tag || ''),
          chapterLabel: chLabel,
          chapterId: meta.id,
          slideIdx,
          searchText: `${chLabel} ${stripToText(slide.title)} ${stripToText(slide.subtitle)}`.toLowerCase()
        });
        (slide.blocks || []).forEach((block) => {
          if (block.type === 'def' || block.type === 'thm' || block.type === 'tip' || block.type === 'example') {
            const typeMap = { def: 'הגדרה', thm: 'משפט', tip: 'טיפ', example: 'דוגמה' };
            const bodyTxt = stripToText(block.content);
            entries.push({
              type: typeMap[block.type],
              title: stripToText(block.label || slide.title),
              snippet: bodyTxt.slice(0, 120),
              chapterLabel: chLabel,
              chapterId: meta.id,
              slideIdx,
              searchText: `${chLabel} ${stripToText(block.label)} ${bodyTxt}`.toLowerCase()
            });
          } else if (block.type === 'definitions_deck') {
            (block.items || []).forEach((item) => {
              const bodyTxt = stripToText(item.body);
              entries.push({
                type: item.kind === 'def' ? 'כרטיסייה' : 'משפט',
                title: `${item.ref ? item.ref + ' · ' : ''}${stripToText(item.title)}`,
                snippet: bodyTxt.slice(0, 120),
                chapterLabel: chLabel,
                chapterId: meta.id,
                slideIdx,
                searchText: `${chLabel} ${item.ref || ''} ${stripToText(item.title)} ${bodyTxt}`.toLowerCase()
              });
            });
          } else if (block.type === 'exercises') {
            (block.items || []).forEach((ex) => {
              const qTxt = stripToText(ex.question);
              entries.push({
                type: 'תרגיל',
                title: stripToText(ex.source || slide.title),
                snippet: qTxt.slice(0, 120),
                chapterLabel: chLabel,
                chapterId: meta.id,
                slideIdx,
                searchText: `${chLabel} ${stripToText(ex.source)} ${qTxt}`.toLowerCase()
              });
            });
          } else if (block.type === 'tf_arena') {
            (block.items || []).forEach((tf) => {
              const sTxt = stripToText(tf.statement);
              entries.push({
                type: 'אמת/שקר',
                title: `${tf.chapter} · ${sTxt.slice(0, 70)}`,
                snippet: stripToText(tf.explanation).slice(0, 110),
                chapterLabel: chLabel,
                chapterId: meta.id,
                slideIdx,
                searchText: `${tf.chapter} ${sTxt} ${stripToText(tf.explanation)}`.toLowerCase()
              });
            });
          }
        });
      });
    });
    searchIndex = entries;
    return entries;
  }

  function renderSearchResults(query) {
    if (!searchResults) return;
    const all = buildSearchIndex();
    const q = (query || '').trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    if (!tokens.length) {
      searchMatches = all.filter((e) => e.type === 'משפט' || e.type === 'הגדרה').slice(0, 12);
    } else {
      searchMatches = all.filter((e) => tokens.every((t) => e.searchText.includes(t))).slice(0, 28);
    }
    searchActiveIdx = 0;

    if (!searchMatches.length) {
      searchResults.innerHTML = `<div class="search-empty">לא נמצאו תוצאות עבור "<strong>${escapeAttr(query)}</strong>". נסה מספר סעיף (למשל <code>3.10.6</code>) או מילה כמו <code>דמיון</code>, <code>גרם</code>, <code>איזומורפיזם</code>.</div>`;
      return;
    }

    searchResults.innerHTML = '';
    searchMatches.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `search-result-item ${idx === 0 ? 'active' : ''}`;
      btn.innerHTML = `
        <div class="search-result-top">
          <span class="search-type-badge">${item.type}</span>
          <span class="search-result-title">${item.title}</span>
          <span class="search-result-ch">${item.chapterLabel}</span>
        </div>
        ${item.snippet ? `<div class="search-result-snippet">${item.snippet}</div>` : ''}
      `;
      btn.addEventListener('click', () => {
        closeSearchModal();
        jumpToSlide(item.chapterId, item.slideIdx);
      });
      searchResults.appendChild(btn);
    });
  }

  function setActiveSearchItem(idx) {
    if (!searchResults || !searchMatches.length) return;
    searchActiveIdx = (idx + searchMatches.length) % searchMatches.length;
    const els = searchResults.querySelectorAll('.search-result-item');
    els.forEach((el, i) => el.classList.toggle('active', i === searchActiveIdx));
    if (els[searchActiveIdx]) els[searchActiveIdx].scrollIntoView({ block: 'nearest' });
  }

  function openSearchModal() {
    if (!searchModal || !searchInput) return;
    searchModal.hidden = false;
    searchInput.value = '';
    renderSearchResults('');
    setTimeout(() => searchInput.focus(), 10);
  }

  function closeSearchModal() {
    if (!searchModal) return;
    searchModal.hidden = true;
  }

  if (searchOpenBtn && searchModal) {
    searchOpenBtn.addEventListener('click', openSearchModal);
    searchBackdrop.addEventListener('click', closeSearchModal);
    searchCloseBtn.addEventListener('click', closeSearchModal);
    searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveSearchItem(searchActiveIdx + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveSearchItem(searchActiveIdx - 1);
      } else if (e.key === 'Enter' && searchMatches[searchActiveIdx]) {
        e.preventDefault();
        const item = searchMatches[searchActiveIdx];
        closeSearchModal();
        jumpToSlide(item.chapterId, item.slideIdx);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeSearchModal();
      }
    });
  }

  // =============================
  // Hebrew Text-to-Speech (Web Speech API)
  // =============================
  const ttsSupported = typeof window !== 'undefined'
    && 'speechSynthesis' in window
    && typeof window.SpeechSynthesisUtterance === 'function';
  const ttsToggleBtn = document.getElementById('ttsToggleBtn');
  const ttsBar = document.getElementById('ttsBar');
  const ttsPrevBtn = document.getElementById('ttsPrevBtn');
  const ttsPauseBtn = document.getElementById('ttsPauseBtn');
  const ttsNextBtn = document.getElementById('ttsNextBtn');
  const ttsStopBtn = document.getElementById('ttsStopBtn');
  const ttsProgress = document.getElementById('ttsProgress');
  const ttsRateSelect = document.getElementById('ttsRateSelect');
  const ttsVoiceSelect = document.getElementById('ttsVoiceSelect');
  const ttsNoVoice = document.getElementById('ttsNoVoice');

  let ttsQueue = [];
  let ttsIdx = 0;
  let ttsActive = false;
  let ttsPaused = false;
  let ttsSessionId = 0;
  let ttsHighlightedEl = null;
  let ttsHebrewVoices = [];

  function rankHebrewVoice(v) {
    const lang = (v.lang || '').toLowerCase();
    const name = (v.name || '').toLowerCase();
    if (!lang.startsWith('he') && !lang.startsWith('iw') && !name.includes('hebrew') && !name.includes('עברית')) {
      return -1;
    }
    if (name.includes('microsoft') && (name.includes('natural') || name.includes('online'))) return 100;
    if (name.includes('hila') || name.includes('avri')) return 95;
    if (name.includes('google')) return 80;
    if (lang === 'he-il') return 60;
    return 40;
  }

  function populateHebrewVoices() {
    if (!ttsSupported) return;
    const all = window.speechSynthesis.getVoices() || [];
    ttsHebrewVoices = all
      .map((v) => ({ v, score: rankHebrewVoice(v) }))
      .filter((x) => x.score >= 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.v);

    if (!ttsVoiceSelect) return;
    if (ttsHebrewVoices.length > 1) {
      ttsVoiceSelect.innerHTML = '';
      ttsHebrewVoices.forEach((v) => {
        const opt = document.createElement('option');
        opt.value = v.voiceURI;
        opt.textContent = v.name.replace(/^Microsoft\s+/i, '').replace(/\s+-\s+Hebrew.*$/i, '');
        ttsVoiceSelect.appendChild(opt);
      });
      const valid = ttsHebrewVoices.some((v) => v.voiceURI === state.ttsVoiceURI);
      if (!valid && ttsHebrewVoices[0]) {
        state.ttsVoiceURI = ttsHebrewVoices[0].voiceURI;
      }
      ttsVoiceSelect.value = state.ttsVoiceURI;
      ttsVoiceSelect.hidden = false;
    } else {
      ttsVoiceSelect.hidden = true;
    }
    if (ttsHebrewVoices.length > 0 && ttsNoVoice) {
      ttsNoVoice.hidden = true;
      ttsNoVoice.innerHTML = '';
      if (ttsBar) ttsBar.classList.remove('no-voice');
    }
  }

  function getSelectedVoice() {
    if (!ttsHebrewVoices.length) populateHebrewVoices();
    if (state.ttsVoiceURI) {
      const match = ttsHebrewVoices.find((v) => v.voiceURI === state.ttsVoiceURI);
      if (match) return match;
    }
    return ttsHebrewVoices[0] || null;
  }

  function readBracedArg(str, startIdx) {
    if (str[startIdx] !== '{') return null;
    let depth = 0;
    for (let i = startIdx; i < str.length; i++) {
      if (str[i] === '{') depth++;
      else if (str[i] === '}') {
        depth--;
        if (depth === 0) return { content: str.slice(startIdx + 1, i), end: i + 1 };
      }
    }
    return null;
  }

  function replaceCmdWith2Args(str, cmd, formatter) {
    let out = str;
    let guard = 0;
    while (guard++ < 30) {
      const idx = out.indexOf(cmd + '{');
      if (idx === -1) break;
      const a1 = readBracedArg(out, idx + cmd.length);
      if (!a1) break;
      let p = a1.end;
      while (out[p] === ' ') p++;
      const a2 = readBracedArg(out, p);
      if (!a2) break;
      out = out.slice(0, idx) + formatter(a1.content, a2.content) + out.slice(a2.end);
    }
    return out;
  }

  function replaceSqrt(str) {
    let out = str;
    let guard = 0;
    while (guard++ < 30) {
      const idx = out.indexOf('\\sqrt');
      if (idx === -1) break;
      let p = idx + 5;
      let degree = '';
      if (out[p] === '[') {
        const close = out.indexOf(']', p + 1);
        if (close !== -1) {
          degree = out.slice(p + 1, close);
          p = close + 1;
        }
      }
      while (out[p] === ' ') p++;
      const arg = readBracedArg(out, p);
      if (!arg) break;
      const spoken = degree
        ? ` שורש מסדר ${degree} של ${arg.content} `
        : ` שורש ${arg.content} `;
      out = out.slice(0, idx) + spoken + out.slice(arg.end);
    }
    return out;
  }

  function latexToHebrewSpeech(tex) {
    if (!tex) return '';
    let s = String(tex);

    // Replace bulky environments
    s = s.replace(/\\begin\{(?:pmatrix|bmatrix|matrix|array)\}[\s\S]*?\\end\{(?:pmatrix|bmatrix|matrix|array)\}/g, ' מטריצה ');
    s = s.replace(/\\begin\{vmatrix\}[\s\S]*?\\end\{vmatrix\}/g, ' דטרמיננטה ');
    s = s.replace(/\\begin\{cases\}[\s\S]*?\\end\{cases\}/g, ' מערכת משוואות ');

    // Fractions & roots (nested-safe)
    s = replaceCmdWith2Args(s, '\\dfrac', (a, b) => ` ${a} חלקי ${b} `);
    s = replaceCmdWith2Args(s, '\\frac', (a, b) => ` ${a} חלקי ${b} `);
    s = replaceSqrt(s);

    // Sets & spaces
    s = s.replace(/\\mathbb\{R\}\^(\w|\{[^}]+\})/g, ' R בחזקת $1 ');
    s = s.replace(/\\mathbb\{C\}\^(\w|\{[^}]+\})/g, ' C בחזקת $1 ');
    s = s.replace(/\\mathbb\{F\}\^(\w|\{[^}]+\})/g, ' F בחזקת $1 ');
    s = s.replace(/\\mathbb\{R\}/g, ' הממשיים ');
    s = s.replace(/\\mathbb\{C\}/g, ' המרוכבים ');
    s = s.replace(/\\mathbb\{Q\}/g, ' הרציונליים ');
    s = s.replace(/\\mathbb\{Z\}_(\w|\{[^}]+\})/g, ' Z מודולו $1 ');
    s = s.replace(/\\mathbb\{Z\}/g, ' השלמים ');
    s = s.replace(/\\mathbb\{N\}/g, ' הטבעיים ');
    s = s.replace(/\\mathbb\{F\}/g, ' השדה F ');

    // Logic, relations & linear algebra operators
    const map = [
      [/\\iff|\\Longleftrightarrow/g, ' אם ורק אם '],
      [/\\implies|\\Rightarrow/g, ' גורר '],
      [/\\notin/g, ' לא שייך ל '],
      [/\\in(?![a-zA-Z])/g, ' שייך ל '],
      [/\\subsetneq/g, ' מוכל ממש ב '],
      [/\\subseteq/g, ' מוכל ב '],
      [/\\setminus/g, ' פחות '],
      [/\\cap(?![a-zA-Z])/g, ' חיתוך '],
      [/\\cup(?![a-zA-Z])/g, ' איחוד '],
      [/\\oplus/g, ' סכום ישר '],
      [/\\perp/g, ' מאונך '],
      [/\\neq/g, ' שונה מ '],
      [/\\le(?![a-zA-Z])|\\leq/g, ' קטן או שווה '],
      [/\\ge(?![a-zA-Z])|\\geq/g, ' גדול או שווה '],
      [/\\equiv/g, ' שקול ל '],
      [/\\forall/g, ' לכל '],
      [/\\exists/g, ' קיים '],
      [/\\cdot|\\times/g, ' כפול '],
      [/\\div/g, ' חלקי '],
      [/\\mapsto|\\to(?![a-zA-Z])|\\longrightarrow/g, ' אל '],
      [/\\sum/g, ' סכום '],
      [/\\infty/g, ' אינסוף '],
      [/\\det(?![a-zA-Z])/g, ' דטרמיננטה '],
      [/\\operatorname\{tr\}/g, ' עקבה '],
      [/\\operatorname\{Im\}/g, ' תמונה '],
      [/\\operatorname\{Sp\}/g, ' המרחב הנפרש '],
      [/\\operatorname\{Re\}/g, ' חלק ממשי '],
      [/\\operatorname\{Id\}/g, ' העתקת הזהות '],
      [/\\operatorname\{Hom\}/g, ' מרחב ההעתקות '],
      [/\\operatorname\{diag\}/g, ' מטריצה אלכסונית '],
      [/\\operatorname\{cis\}/g, ' סיס '],
      [/\\ker(?![a-zA-Z])/g, ' גרעין '],
      [/\\dim(?![a-zA-Z])/g, ' ממד '],
      [/\\deg(?![a-zA-Z])/g, ' מעלה '],
      [/\\pmod\{([^}]+)\}/g, ' מודולו $1 '],
      [/\\bmod/g, ' מודולו '],
      [/\\bar\{([^}]+)\}|\\overline\{([^}]+)\}/g, ' צמוד $1$2 '],
      [/\\\|([^|]+)\\\|/g, ' נורמה של $1 '],
      [/\^\{-1\}/g, ' הופכית '],
      [/\^\{t\}|\^t(?![a-zA-Z])/g, ' משוחלפת '],
      [/\^2(?![0-9])/g, ' בריבוע '],
      [/\^3(?![0-9])/g, ' בשלישית '],
      [/\\lambda/g, ' למדא '],
      [/\\alpha/g, ' אלפא '],
      [/\\beta/g, ' בטא '],
      [/\\gamma/g, ' גמא '],
      [/\\mu/g, ' מיו '],
      [/\\rho/g, ' רו '],
      [/\\theta/g, ' תטא '],
      [/\\pi(?![a-zA-Z])/g, ' פאי '],
      [/\\varphi|\\phi/g, ' פי '],
      [/\\delta/g, ' דלתא '],
      [/\\dots|\\cdots|\\vdots|\\ldots/g, ' וכולי ']
    ];
    for (const [re, rep] of map) s = s.replace(re, rep);

    // Unwrap formatting commands & clean remaining symbols
    s = s.replace(/\\(?:text|mathbf|mathrm|mathit|operatorname|hat|vec|tilde|Bigl|Bigr|bigl|bigr|left|right|quad|qquad|!)/g, ' ');
    s = s.replace(/\\[,;:\s]/g, ' ');
    s = s.replace(/\\[a-zA-Z]+/g, ' ');
    s = s.replace(/[{}]/g, ' ');
    s = s.replace(/\^/g, ' בחזקת ');
    s = s.replace(/_/g, ' ');
    s = s.replace(/\s+/g, ' ').trim();
    return s;
  }

  function extractSpeakableText(el) {
    if (!el) return '';
    const clone = el.cloneNode(true);
    clone.querySelectorAll(
      '.videos-grid, .widget-card, .concept-visual svg, .callout-tts-btn, .ex-actions, .ex-status-btns, .card-star-btn, button, input, textarea, select, script, style, [style*="display:none"], [style*="display: none"]'
    ).forEach((n) => n.remove());

    clone.querySelectorAll('.katex-display, .katex').forEach((k) => {
      const ann = k.querySelector('annotation[encoding="application/x-tex"]');
      const spoken = ann ? latexToHebrewSpeech(ann.textContent || '') : '';
      k.replaceWith(document.createTextNode(` ${spoken} `));
    });

    let txt = (clone.textContent || '').replace(/\s+/g, ' ').trim();
    // Strip decorative emojis/bullets that sound awkward
    txt = txt.replace(/[📘📐💡✏️👁️🎬⚡🎯⭐☆✓✗✅❌↺↗🔍🔊⏸⏹⏭⏮🌙☀️☰✕📌🔥🎉⚖️📝🟢🟡🟠🔴]/g, ' ');
    txt = txt.replace(/\s+/g, ' ').trim();
    return txt;
  }

  function splitLongText(text, maxLen = 220) {
    const clean = (text || '').trim();
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];
    const parts = clean.split(/(?<=[.!?;:])\s+/);
    const out = [];
    let buf = '';
    for (const part of parts) {
      if (!part) continue;
      if ((buf + ' ' + part).trim().length <= maxLen) {
        buf = (buf + ' ' + part).trim();
      } else {
        if (buf) out.push(buf);
        if (part.length <= maxLen) {
          buf = part;
        } else {
          // Hard split on spaces if a single sentence is huge
          const words = part.split(/\s+/);
          let wbuf = '';
          for (const w of words) {
            if ((wbuf + ' ' + w).trim().length <= maxLen) {
              wbuf = (wbuf + ' ' + w).trim();
            } else {
              if (wbuf) out.push(wbuf);
              wbuf = w;
            }
          }
          buf = wbuf;
        }
      }
    }
    if (buf) out.push(buf);
    return out;
  }

  function pushElementChunks(el, out) {
    const txt = extractSpeakableText(el);
    if (!txt || txt.length < 2) return;
    splitLongText(txt).forEach((piece) => out.push({ el, text: piece }));
  }

  function collectSlideChunks(root) {
    const chunks = [];
    if (!root) return chunks;
    const header = root.querySelector('.slide-header');
    if (header) {
      const titleEl = header.querySelector('.slide-title');
      const subEl = header.querySelector('.slide-subtitle');
      if (titleEl) pushElementChunks(titleEl, chunks);
      if (subEl) pushElementChunks(subEl, chunks);
    }
    const body = root.querySelector('.slide-body');
    if (!body) return chunks;

    const visit = (node) => {
      if (!node || node.nodeType !== 1) return;
      if (node.style && node.style.display === 'none') return;
      if (node.matches('.videos-grid, .widget-card, .deck-toolbar, .exercises-toolbar, .tf-toolbar')) return;
      if (node.matches('.callout, .mini-card, .roadmap-step, .flashcard, .exercise-card, .tf-card, .concept-visual-caption, p, h3, h4, li')) {
        pushElementChunks(node, chunks);
        return;
      }
      Array.from(node.children).forEach(visit);
    };
    Array.from(body.children).forEach(visit);
    return chunks;
  }

  function clearTTSHighlight() {
    if (ttsHighlightedEl) {
      ttsHighlightedEl.classList.remove('tts-speaking');
      ttsHighlightedEl = null;
    }
  }

  function updateTTSUI() {
    if (ttsToggleBtn) {
      ttsToggleBtn.classList.toggle('is-active', ttsActive);
      ttsToggleBtn.textContent = ttsActive ? '⏹' : '🔊';
      ttsToggleBtn.title = ttsActive ? 'עצור הקראה (R)' : 'הקרא שקף (R)';
    }
    if (ttsBar) ttsBar.hidden = !ttsActive;
    if (ttsPauseBtn) ttsPauseBtn.textContent = ttsPaused ? '▶' : '⏸';
    if (ttsProgress) ttsProgress.textContent = `${Math.min(ttsIdx + 1, ttsQueue.length)} / ${ttsQueue.length}`;
  }

  function stopTTS() {
    ttsSessionId++;
    ttsActive = false;
    ttsPaused = false;
    ttsQueue = [];
    ttsIdx = 0;
    clearTTSHighlight();
    if (ttsSupported) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    if (ttsNoVoice) {
      ttsNoVoice.hidden = true;
      ttsNoVoice.innerHTML = '';
    }
    if (ttsBar) ttsBar.classList.remove('no-voice');
    updateTTSUI();
  }

  function speakChunkAt(idx, session) {
    if (!ttsSupported || session !== ttsSessionId || !ttsActive) return;
    if (idx < 0 || idx >= ttsQueue.length) {
      stopTTS();
      return;
    }
    ttsIdx = idx;
    ttsPaused = false;
    const item = ttsQueue[idx];

    clearTTSHighlight();
    if (item.el && document.body.contains(item.el)) {
      item.el.classList.add('tts-speaking');
      ttsHighlightedEl = item.el;
      try { item.el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch {}
    }
    updateTTSUI();

    const utter = new SpeechSynthesisUtterance(item.text);
    const voice = getSelectedVoice();
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang || 'he-IL';
    } else {
      utter.lang = 'he-IL';
    }
    utter.rate = Number(state.ttsRate) || 1;

    utter.onend = () => {
      if (session !== ttsSessionId || !ttsActive || ttsPaused) return;
      speakChunkAt(idx + 1, session);
    };
    utter.onerror = (ev) => {
      if (session !== ttsSessionId || !ttsActive) return;
      if (ev && (ev.error === 'canceled' || ev.error === 'interrupted')) return;
      speakChunkAt(idx + 1, session);
    };

    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    } catch {
      stopTTS();
    }
  }

  function startTTS(chunks) {
    if (!ttsSupported || !chunks || !chunks.length) return;
    stopTTS();
    populateHebrewVoices();
    if (ttsHebrewVoices.length === 0) {
      if (ttsNoVoice && ttsBar) {
        ttsNoVoice.innerHTML = '<strong>לא נמצא קול עברי מותקן בדפדפן זה</strong> — לכן במקום להקריא רק את האנגלית, ההקראה הופסקה. כדי לשמוע עברית טבעית בחינם:<br>'
          + '• <strong>במחשב:</strong> פתח את האתר ב-<strong>Microsoft Edge</strong> (כולל קולות עבריים טבעיים מובנים: Hila / Avri).<br>'
          + '• <strong>בטאבלט אנדרואיד:</strong> ב-<strong>Chrome</strong> מותקן מראש קול <strong>Google עברית</strong>.<br>'
          + '• <strong>או ב-Windows:</strong> הגדרות ← זמן ושפה ← דיבור ← הוסף קולות (עברית).';
        ttsNoVoice.hidden = false;
        ttsBar.classList.add('no-voice');
        ttsBar.hidden = false;
      }
      if (ttsToggleBtn) {
        ttsToggleBtn.classList.add('is-active');
        ttsToggleBtn.textContent = '⏹';
      }
      ttsActive = true;
      return;
    }
    ttsQueue = chunks;
    ttsIdx = 0;
    ttsActive = true;
    ttsPaused = false;
    const session = ttsSessionId;
    speakChunkAt(0, session);
  }

  function speakSingleElement(el) {
    const chunks = [];
    pushElementChunks(el, chunks);
    if (!chunks.length) return;
    startTTS(chunks);
  }

  function toggleSlideTTS() {
    if (ttsActive) {
      stopTTS();
      return;
    }
    const chunks = collectSlideChunks(slideContainer);
    if (!chunks.length) return;
    startTTS(chunks);
  }

  function togglePauseTTS() {
    if (!ttsSupported || !ttsActive) return;
    if (ttsPaused) {
      ttsPaused = false;
      // On Android Chrome resume() can hang; restarting current chunk is reliably smooth
      speakChunkAt(ttsIdx, ttsSessionId);
    } else {
      ttsPaused = true;
      ttsSessionId++;
      try { window.speechSynthesis.cancel(); } catch {}
      updateTTSUI();
    }
  }

  function stepTTS(delta) {
    if (!ttsActive || !ttsQueue.length) return;
    const next = Math.max(0, Math.min(ttsQueue.length - 1, ttsIdx + delta));
    ttsSessionId++;
    speakChunkAt(next, ttsSessionId);
  }

  if (!ttsSupported) {
    if (ttsToggleBtn) ttsToggleBtn.style.display = 'none';
    if (ttsBar) ttsBar.hidden = true;
  } else {
    populateHebrewVoices();
    if ('onvoiceschanged' in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = populateHebrewVoices;
    }
    if (ttsRateSelect) {
      const rateStr = String(state.ttsRate || 1);
      if ([...ttsRateSelect.options].some((o) => o.value === rateStr)) {
        ttsRateSelect.value = rateStr;
      } else {
        ttsRateSelect.value = '1';
      }
      ttsRateSelect.addEventListener('change', (e) => {
        state.ttsRate = Number(e.target.value) || 1;
        saveState();
        if (ttsActive && !ttsPaused) {
          ttsSessionId++;
          speakChunkAt(ttsIdx, ttsSessionId);
        }
      });
    }
    if (ttsVoiceSelect) {
      ttsVoiceSelect.addEventListener('change', (e) => {
        state.ttsVoiceURI = e.target.value || '';
        saveState();
        if (ttsActive && !ttsPaused) {
          ttsSessionId++;
          speakChunkAt(ttsIdx, ttsSessionId);
        }
      });
    }
    if (ttsToggleBtn) ttsToggleBtn.addEventListener('click', toggleSlideTTS);
    if (ttsPauseBtn) ttsPauseBtn.addEventListener('click', togglePauseTTS);
    if (ttsPrevBtn) ttsPrevBtn.addEventListener('click', () => stepTTS(-1));
    if (ttsNextBtn) ttsNextBtn.addEventListener('click', () => stepTTS(1));
    if (ttsStopBtn) ttsStopBtn.addEventListener('click', stopTTS);
    window.addEventListener('beforeunload', stopTTS);
  }

  prevSlideBtn.addEventListener('click', goPrev);
  nextSlideBtn.addEventListener('click', goNext);

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      if (searchModal && !searchModal.hidden) closeSearchModal();
      else openSearchModal();
      return;
    }
    if (searchModal && !searchModal.hidden) {
      if (e.key === 'Escape') closeSearchModal();
      return;
    }
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    // In RTL reading order: ArrowLeft advances forward, ArrowRight goes back
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goPrev();
    } else if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !e.altKey) {
      toggleFullscreen();
    } else if ((e.key === 'r' || e.key === 'R') && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (ttsSupported) toggleSlideTTS();
    } else if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      openSearchModal();
    }
  });

  // Initial Render
  renderAll();

  // Register Service Worker for PWA installation & offline caching
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
