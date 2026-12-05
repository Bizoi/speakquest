/* ============================================================================
 * Math Practice Engine — Grade 4 (10 Interactive Worksheet Pages per Unit)
 *   - Supports multiple units (MATH_UNITS[0] = math1, ready for math2+)
 *   - Interactive SVG Number Lines, Vertical Column Grids, Fraction Shapes,
 *     Stacked Fractions, Triangle+Square Diagrams, and Clickable Hexagons!
 * ============================================================================ */

(function () {
  const MATH_STORAGE_KEY = 'speakquest_math_progress_v1';

  const defaultMathState = () => ({
    activeUnitId: 'math1',
    activePageId: 'p1',
    completed: {} // { [itemId]: true }
  });

  let mathState = loadMathState();

  // Ephemeral UI inputs/feedback
  let ui = {
    inputs: {},      // { key: string }
    checked: {},     // { itemId: { ok: bool, msg?: string } }
    hints: {},       // { itemId: bool }
    multiSel: {},    // { itemId: string[] }
    hexSides: {},    // { taskId: number[] } (edge indices 0..5)
    hexVerts: {}     // { taskId: number[] } (vertex indices 0..5)
  };

  function loadMathState() {
    try {
      const raw = localStorage.getItem(MATH_STORAGE_KEY);
      if (!raw) return defaultMathState();
      const parsed = JSON.parse(raw);
      return { ...defaultMathState(), ...parsed, completed: parsed.completed || {} };
    } catch (e) {
      return defaultMathState();
    }
  }

  function saveMathState() {
    try {
      localStorage.setItem(MATH_STORAGE_KEY, JSON.stringify(mathState));
    } catch (e) {}
  }

  function getUnit(unitId) {
    return MATH_UNITS.find(u => u.id === unitId) || MATH_UNITS[0];
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function parseMathNum(raw) {
    const clean = String(raw ?? '').replace(/[,\s]/g, '').trim();
    if (!/^-?\d+$/.test(clean)) return NaN;
    return Number(clean);
  }

  function formatNum(n) {
    return Number(n).toLocaleString('en-US');
  }

  function markDone(id) {
    mathState.completed[id] = true;
    saveMathState();
  }

  function getPageItemIds(unit, pageId) {
    const p = unit[pageId];
    if (!p) return [];
    switch (pageId) {
      case 'p1':
        return [
          ...p.placeValue.map(i => i.id),
          ...p.comparisons.map(i => i.id),
          ...p.numberLines.map(i => i.id)
        ];
      case 'p2':
        return [...p.items.map(i => i.id), p.explanation.id];
      case 'p3':
        return [...p.verticalItems.map(i => i.id), ...p.missingItems.map(i => i.id)];
      case 'p4':
        return [...p.multiplyItems.map(i => i.id), p.explanation.id, ...p.missingFactors.map(i => i.id)];
      case 'p5':
        return [...p.items.map(i => i.id), p.errorSpot.id];
      case 'p6':
        return [...p.estimations.map(i => i.id), ...p.wordProblems.map(i => i.id)];
      case 'p7':
        return [p.q1.id, p.q2.id, p.q3.id, p.q4.id];
      case 'p8':
        return [
          ...p.toMixed.map(i => i.id),
          ...p.toImproper.map(i => i.id),
          ...p.openFractions.map(i => i.id)
        ];
      case 'p9':
        return p.items.map(i => i.id);
      case 'p10':
        return p.tasks.map(i => i.id);
      default:
        return [];
    }
  }

  function getUnitProgress(unit) {
    let done = 0;
    let total = 0;
    const byPage = {};
    MATH_PAGES_META.forEach(meta => {
      const ids = getPageItemIds(unit, meta.id);
      const d = ids.filter(id => mathState.completed[id]).length;
      byPage[meta.id] = { done: d, total: ids.length };
      done += d;
      total += ids.length;
    });
    return { done, total, byPage };
  }

  function renderStackedFrac(num, den) {
    return `<span class="m-frac ltr-text"><span class="m-frac-top">${num}</span><span class="m-frac-bar"></span><span class="m-frac-bot">${den}</span></span>`;
  }

  function renderMixedFrac(whole, num, den) {
    return `<span class="m-mixed ltr-text"><span class="m-mixed-whole">${whole}</span>${renderStackedFrac(num, den)}</span>`;
  }

  /* ==========================================================================
   * SVG GENERATORS (Number Lines, Fraction Shapes, Triangles+Squares, Hexagons)
   * ========================================================================== */
  function renderNumberLineSvg(nl) {
    const w = 520;
    const startX = 36;
    const endX = 474;
    const step = (endX - startX) / (nl.tickCount - 1);
    const y = 46;

    let ticks = '';
    for (let i = 0; i < nl.tickCount; i++) {
      const x = Math.round(startX + i * step);
      ticks += `<line x1="${x}" y1="${y - 9}" x2="${x}" y2="${y + 9}" stroke="#1e293b" stroke-width="2.4" />`;
      if (nl.labels[i] !== undefined) {
        ticks += `<text x="${x}" y="${y + 30}" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">${nl.labels[i]}</text>`;
      }
      if (nl.boxTick === i) {
        ticks += `
          <line x1="${x}" y1="${y + 9}" x2="${x}" y2="${y + 20}" stroke="#2563eb" stroke-width="2.2" />
          <rect x="${x - 28}" y="${y + 20}" width="56" height="30" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4" />
          <text x="${x}" y="${y + 41}" text-anchor="middle" font-size="16" font-weight="900" fill="#1d4ed8">?</text>
        `;
      }
    }

    return `
      <svg viewBox="0 0 ${w} 105" class="m-svg-line" role="img" aria-label="ציר מספרים">
        <line x1="20" y1="${y}" x2="494" y2="${y}" stroke="#1e293b" stroke-width="2.6" />
        <polyline points="484,${y - 8} 496,${y} 484,${y + 8}" fill="none" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
        ${ticks}
      </svg>
    `;
  }

  function renderFractionShapeSvg(kind) {
    switch (kind) {
      case 'rect-equal-4-1':
        return `
          <svg viewBox="0 0 140 54" class="m-shape-svg">
            <rect x="6" y="8" width="32" height="38" fill="#94a3b8" stroke="#0f172a" stroke-width="2" />
            <rect x="38" y="8" width="32" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
            <rect x="70" y="8" width="32" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
            <rect x="102" y="8" width="32" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
          </svg>
        `;
      case 'rect-unequal-4-1':
        return `
          <svg viewBox="0 0 140 54" class="m-shape-svg">
            <rect x="6" y="8" width="18" height="38" fill="#94a3b8" stroke="#0f172a" stroke-width="2" />
            <rect x="24" y="8" width="22" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
            <rect x="46" y="8" width="44" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
            <rect x="90" y="8" width="44" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
          </svg>
        `;
      case 'rect-equal-4-2':
        return `
          <svg viewBox="0 0 140 54" class="m-shape-svg">
            <rect x="6" y="8" width="32" height="38" fill="#94a3b8" stroke="#0f172a" stroke-width="2" />
            <rect x="38" y="8" width="32" height="38" fill="#94a3b8" stroke="#0f172a" stroke-width="2" />
            <rect x="70" y="8" width="32" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
            <rect x="102" y="8" width="32" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
          </svg>
        `;
      case 'para-equal-4-1':
        return `
          <svg viewBox="0 0 148 54" class="m-shape-svg">
            <polygon points="18,8 48,8 36,46 6,46" fill="#94a3b8" stroke="#0f172a" stroke-width="2" />
            <polygon points="48,8 78,8 66,46 36,46" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
            <polygon points="78,8 108,8 96,46 66,46" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
            <polygon points="108,8 138,8 126,46 96,46" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
          </svg>
        `;
      case 'rect-unequal-3-1':
        return `
          <svg viewBox="0 0 240 60" class="m-shape-svg wide">
            <rect x="10" y="8" width="55" height="44" fill="#94a3b8" stroke="#0f172a" stroke-width="2.2" />
            <rect x="65" y="8" width="55" height="44" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" />
            <rect x="120" y="8" width="110" height="44" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" />
          </svg>
        `;
      case 'rect-equal-4-2-wide':
        return `
          <svg viewBox="0 0 240 60" class="m-shape-svg wide">
            <rect x="10" y="8" width="55" height="44" fill="#94a3b8" stroke="#0f172a" stroke-width="2.2" />
            <rect x="65" y="8" width="55" height="44" fill="#94a3b8" stroke="#0f172a" stroke-width="2.2" />
            <rect x="120" y="8" width="55" height="44" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" />
            <rect x="175" y="8" width="55" height="44" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" />
          </svg>
        `;
      default:
        return '';
    }
  }

  function renderTriangleSquareSvg(sides) {
    const [leftS, rightS, botS] = sides;
    return `
      <svg viewBox="0 0 420 120" class="m-geo-svg" role="img" aria-label="משולש עם צלעות ${leftS}, ${rightS}, ${botS} וריבוע בעל היקף שווה">
        <!-- Triangle -->
        <polygon points="40,94 122,22 200,94" fill="#eff6ff" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round" />
        <text x="66" y="54" font-size="17" font-weight="800" fill="#0f172a">${leftS}</text>
        <text x="166" y="54" font-size="17" font-weight="800" fill="#0f172a">${rightS}</text>
        <text x="120" y="114" text-anchor="middle" font-size="17" font-weight="800" fill="#0f172a">${botS}</text>

        <!-- Equals Perimeter Sign -->
        <text x="242" y="65" text-anchor="middle" font-size="13" font-weight="800" fill="#64748b">היקף שווה</text>
        <text x="242" y="84" text-anchor="middle" font-size="18" font-weight="900" fill="#2563eb">=</text>

        <!-- Square -->
        <rect x="292" y="26" width="68" height="68" fill="#ecfdf5" stroke="#1e293b" stroke-width="2.4" />
        <text x="374" y="66" font-size="20" font-weight="900" fill="#059669">?</text>
      </svg>
    `;
  }

  // Interactive Hexagon SVG (vertices 0..5 clockwise starting at left)
  const HEX_PTS = [
    [60, 100],   // 0: left
    [130, 32],   // 1: top-left
    [250, 32],   // 2: top-right
    [320, 100],  // 3: right
    [250, 168],  // 4: bottom-right
    [130, 168]   // 5: bottom-left
  ];

  const HEX_LABEL_OFFSETS = [
    [-22, 5],   // 0: left
    [0, -14],   // 1: top-left
    [0, -14],   // 2: top-right
    [22, 5],    // 3: right
    [0, 22],    // 4: bottom-right
    [0, 22]     // 5: bottom-left
  ];

  function renderHexagonSvg(task, selectedSides, selectedVerts, isDone) {
    // 6 edges
    let edgesHtml = '';
    for (let i = 0; i < 6; i++) {
      const p1 = HEX_PTS[i];
      const p2 = HEX_PTS[(i + 1) % 6];
      const isSel = selectedSides.includes(i);
      const strokeColor = isSel ? (isDone ? '#16a34a' : '#2563eb') : '#1e293b';
      const strokeW = isSel ? 6 : 3;
      const clickable = task.mode !== 'parallel-diagonal';
      edgesHtml += `
        <line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}"
          stroke="${strokeColor}" stroke-width="${strokeW}" stroke-linecap="round" />
        ${clickable ? `
          <line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}"
            stroke="transparent" stroke-width="22" class="m-hex-hit"
            data-hex-side="${task.id}" data-edge-idx="${i}" />
        ` : ''}
      `;
    }

    // Given dashed diagonal (Task 3)
    let diagHtml = '';
    if (task.givenDiagonal) {
      const a = HEX_PTS[task.givenDiagonal[0]];
      const b = HEX_PTS[task.givenDiagonal[1]];
      diagHtml += `
        <line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"
          stroke="#475569" stroke-width="3.2" stroke-dasharray="7 6" />
      `;
    }

    // Student drawn diagonal (Task 3)
    if (task.mode === 'parallel-diagonal' && selectedVerts.length === 2) {
      const a = HEX_PTS[selectedVerts[0]];
      const b = HEX_PTS[selectedVerts[1]];
      diagHtml += `
        <line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"
          stroke="${isDone ? '#16a34a' : '#2563eb'}" stroke-width="4.2" stroke-linecap="round" />
      `;
    }

    // Vertices & Labels
    let vertsHtml = '';
    for (let i = 0; i < 6; i++) {
      const [x, y] = HEX_PTS[i];
      const [dx, dy] = HEX_LABEL_OFFSETS[i];
      const isSelV = selectedVerts.includes(i);
      const isVertMode = task.mode === 'parallel-diagonal';
      vertsHtml += `
        <text x="${x + dx}" y="${y + dy}" text-anchor="middle" font-size="18" font-weight="800" fill="#0f172a">${task.vertices[i]}</text>
        ${isVertMode ? `
          <circle cx="${x}" cy="${y}" r="${isSelV ? 10 : 7}" fill="${isSelV ? (isDone ? '#16a34a' : '#2563eb') : '#ffffff'}"
            stroke="#2563eb" stroke-width="2.6" class="m-hex-hit"
            data-hex-vert="${task.id}" data-vert-idx="${i}" />
          <circle cx="${x}" cy="${y}" r="18" fill="transparent" class="m-hex-hit"
            data-hex-vert="${task.id}" data-vert-idx="${i}" />
        ` : `<circle cx="${x}" cy="${y}" r="3.5" fill="#1e293b" />`}
      `;
    }

    return `
      <svg viewBox="0 0 380 205" class="m-hex-svg" role="img" aria-label="משושה אינטראקטיבי">
        <!-- Light horizontal guide dots like worksheet -->
        <line x1="90" y1="32" x2="290" y2="32" stroke="#e2e8f0" stroke-dasharray="2 8" stroke-width="1.5" />
        <line x1="60" y1="100" x2="320" y2="100" stroke="#e2e8f0" stroke-dasharray="2 8" stroke-width="1.5" />
        <line x1="90" y1="168" x2="290" y2="168" stroke="#e2e8f0" stroke-dasharray="2 8" stroke-width="1.5" />
        ${diagHtml}
        ${edgesHtml}
        ${vertsHtml}
      </svg>
    `;
  }

  /* ==========================================================================
   * SHELL RENDERER (Header + Unit Switcher + 10-Page Tabs)
   * ========================================================================== */
  function renderMathShell(container) {
    const unit = getUnit(mathState.activeUnitId);
    const prog = getUnitProgress(unit);

    const unitsBarHtml = MATH_UNITS.map(u => {
      const p = getUnitProgress(u);
      const isAct = u.id === unit.id;
      return `
        <button type="button" class="unit-btn math-unit-btn ${isAct ? 'active' : ''}" data-math-unit="${u.id}">
          ${u.shortTitle} (${p.done}/${p.total})
        </button>
      `;
    }).join('');

    const pagesNavHtml = MATH_PAGES_META.map(meta => {
      const st = prog.byPage[meta.id] || { done: 0, total: 0 };
      const allDone = st.total > 0 && st.done >= st.total;
      const isAct = mathState.activePageId === meta.id;
      return `
        <button type="button" class="m-page-tab ${isAct ? 'active' : ''}" data-math-page="${meta.id}">
          <span class="m-tab-title">${meta.num}. ${meta.icon} ${meta.title}</span>
          <span class="u3-tab-badge ${allDone ? 'done' : ''}">${st.done}/${st.total}</span>
        </button>
      `;
    }).join('');

    container.innerHTML = `
      <div class="app-shell">
        <header class="top-header">
          <div class="brand-area">
            <h1>➗ ${unit.title}</h1>
            <p class="brand-subtitle">${unit.subtitle}</p>
          </div>
          <div class="header-stats">
            <button type="button" class="stat-pill portal-back-btn" id="btn-math-portal">🏠 מקצועות</button>
            <span class="stat-pill">✅ הושלמו ביחידה: ${prog.done}/${prog.total}</span>
            <button type="button" class="reset-link" id="btn-math-reset">איפוס התקדמות</button>
          </div>
        </header>

        <div class="unit-switcher" role="group" aria-label="בחירת יחידת חשבון">
          ${unitsBarHtml}
        </div>

        <nav class="m-pages-nav" aria-label="דפי החוברת (1 עד 10)">
          ${pagesNavHtml}
        </nav>

        <main id="math-stage"></main>
      </div>
    `;

    const backBtn = container.querySelector('#btn-math-portal');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        if (window.openSubject) window.openSubject('portal');
      });
    }

    const resetBtn = container.querySelector('#btn-math-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm('האם לאפס את כל ההתקדמות בחשבון?')) {
          localStorage.removeItem(MATH_STORAGE_KEY);
          mathState = defaultMathState();
          ui = { inputs: {}, checked: {}, hints: {}, multiSel: {}, hexSides: {}, hexVerts: {} };
          renderMathShell(container);
        }
      });
    }

    container.querySelectorAll('[data-math-unit]').forEach(btn => {
      btn.addEventListener('click', () => {
        mathState.activeUnitId = btn.getAttribute('data-math-unit');
        mathState.activePageId = 'p1';
        saveMathState();
        renderMathShell(container);
      });
    });

    container.querySelectorAll('[data-math-page]').forEach(btn => {
      btn.addEventListener('click', () => {
        mathState.activePageId = btn.getAttribute('data-math-page');
        saveMathState();
        renderMathShell(container);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    const stage = container.querySelector('#math-stage');
    if (!stage) return;

    const renderMap = {
      p1: renderPage1,
      p2: renderPage2,
      p3: renderPage3,
      p4: renderPage4,
      p5: renderPage5,
      p6: renderPage6,
      p7: renderPage7,
      p8: renderPage8,
      p9: renderPage9,
      p10: renderPage10
    };
    const fn = renderMap[mathState.activePageId] || renderPage1;
    fn(stage, unit, container);
  }

  function renderPageFooter(pageId) {
    const idx = MATH_PAGES_META.findIndex(m => m.id === pageId);
    const prev = MATH_PAGES_META[idx - 1];
    const next = MATH_PAGES_META[idx + 1];
    return `
      <div class="u3-next-footer">
        ${prev ? `<button type="button" class="btn btn-secondary m-nav-jump" data-jump-page="${prev.id}">→ דף קודם (${prev.num}. ${prev.title})</button>` : '<span></span>'}
        ${next ? `<button type="button" class="btn btn-primary m-nav-jump" data-jump-page="${next.id}">לדף הבא (${next.num}. ${next.title}) ←</button>` : '<span class="u3-ok-tag">🎉 סיימתם את כל 10 הדפים!</span>'}
      </div>
    `;
  }

  function bindCommonHandlers(stage, rootContainer) {
    stage.querySelectorAll('[data-m-hint]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-m-hint');
        ui.hints[id] = !ui.hints[id];
        renderMathShell(rootContainer);
      });
    });

    stage.querySelectorAll('.m-nav-jump').forEach(btn => {
      btn.addEventListener('click', () => {
        mathState.activePageId = btn.getAttribute('data-jump-page');
        saveMathState();
        renderMathShell(rootContainer);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  /* ==========================================================================
   * PAGE 1: מספרים עד 100,000
   * ========================================================================== */
  function renderPage1(stage, unit, root) {
    const p = unit.p1;

    const pvHtml = p.placeValue.map(item => {
      const done = Boolean(mathState.completed[item.id]);
      const val = ui.inputs[item.id] ?? (done ? formatNum(item.answer) : '');
      const st = ui.checked[item.id];
      return `
        <div class="m-q-card ${done ? 'is-done' : ''}">
          <div class="m-q-row">
            <span class="m-q-num">${item.num}.</span>
            ${item.promptHe ? `<span class="m-q-text">${escapeHtml(item.promptHe)}</span>` : ''}
            ${item.formulaBefore ? `
              <span class="m-formula ltr-text">
                ${escapeHtml(item.formulaBefore)}
                <input type="text" inputmode="numeric" class="m-num-input ${done ? 'ok' : st && !st.ok ? 'err' : ''}" data-m-in="${item.id}" value="${escapeHtml(val)}" placeholder="?" />
                ${escapeHtml(item.formulaAfter || '')}
              </span>
            ` : `
              <input type="text" inputmode="numeric" class="m-num-input ${done ? 'ok' : st && !st.ok ? 'err' : ''}" data-m-in="${item.id}" value="${escapeHtml(val)}" placeholder="תשובה..." />
            `}
            <button type="button" class="btn btn-primary btn-sm" data-check-pv="${item.id}">בדיקה</button>
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${item.id}">💡 רמז</button>
            ${done ? '<span class="u3-ok-tag">✅ נכון!</span>' : ''}
          </div>
          ${st && !st.ok ? `<div class="u3-inline-feedback err">${st.msg}</div>` : ''}
          ${ui.hints[item.id] ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    const cmpHtml = p.comparisons.map(item => {
      const done = Boolean(mathState.completed[item.id]);
      const val = ui.inputs[item.id] ?? (done ? String(item.validDigits[0]) : '');
      const st = ui.checked[item.id];
      return `
        <div class="m-q-card ${done ? 'is-done' : ''}">
          <div class="m-q-row">
            <span class="m-q-num">${item.label}</span>
            <span class="m-formula ltr-text">
              ${item.leftPrefix}<input type="text" inputmode="numeric" maxlength="1" class="m-digit-input ${done ? 'ok' : st && !st.ok ? 'err' : ''}" data-m-in="${item.id}" value="${escapeHtml(val)}" placeholder="□" />${item.leftSuffix}
              <strong> ${item.op} </strong>
              ${item.rightNum}
            </span>
            <button type="button" class="btn btn-primary btn-sm" data-check-cmp="${item.id}">בדיקה</button>
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${item.id}">💡 רמז</button>
            ${done ? `<span class="u3-ok-tag">✅ נכון! (אפשרי: ${item.validDigits.join(' / ')})</span>` : ''}
          </div>
          ${st && !st.ok ? `<div class="u3-inline-feedback err">${st.msg}</div>` : ''}
          ${ui.hints[item.id] ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    const nlHtml = p.numberLines.map(nl => {
      const done = Boolean(mathState.completed[nl.id]);
      const jVal = ui.inputs[`${nl.id}-jump`] ?? (done ? String(nl.jumpAnswer) : '');
      const bVal = ui.inputs[`${nl.id}-box`] ?? (done ? String(nl.boxAnswer) : '');
      const st = ui.checked[nl.id];
      return `
        <div class="m-q-card ${done ? 'is-done' : ''}">
          <div class="m-q-head"><span class="m-q-num">${nl.num}.</span> <strong>${nl.promptHe}</strong> ${done ? '<span class="u3-ok-tag">✅ מצוין!</span>' : ''}</div>
          <div class="m-svg-wrap">${renderNumberLineSvg(nl)}</div>
          <div class="m-q-row">
            <label class="m-inline-label">גודל הקפיצה:
              <input type="text" inputmode="numeric" class="m-num-input short ${done ? 'ok' : ''}" data-m-in="${nl.id}-jump" value="${escapeHtml(jVal)}" placeholder="?" />
            </label>
            <label class="m-inline-label">המספר שבתיבה:
              <input type="text" inputmode="numeric" class="m-num-input short ${done ? 'ok' : ''}" data-m-in="${nl.id}-box" value="${escapeHtml(bVal)}" placeholder="?" />
            </label>
            <button type="button" class="btn btn-primary btn-sm" data-check-nl="${nl.id}">בדיקה</button>
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${nl.id}">💡 רמז</button>
          </div>
          ${st && !st.ok ? `<div class="u3-inline-feedback err">${st.msg}</div>` : ''}
          ${ui.hints[nl.id] ? `<div class="u3-inline-feedback hint">💡 ${nl.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    stage.innerHTML = `
      <div class="practice-card">
        <div class="u3-station-header">
          <div>
            <h2>🔢 ${p.heading}</h2>
            <p class="u3-muted-small">${p.lead}</p>
          </div>
        </div>

        <h3 class="m-sec-title">ערך הספרה, פירוק והרכבה</h3>
        ${pvHtml}

        <h3 class="m-sec-title">השוואת מספרים — 6. השלימו ספרה כך שאי־השוויון יהיה נכון (ייתכנו כמה תשובות)</h3>
        ${cmpHtml}

        <h3 class="m-sec-title">ציר המספרים</h3>
        ${nlHtml}

        ${renderPageFooter('p1')}
      </div>
    `;

    stage.querySelectorAll('[data-m-in]').forEach(inp => {
      inp.addEventListener('input', () => {
        ui.inputs[inp.getAttribute('data-m-in')] = inp.value;
      });
    });

    const checkPv = (id) => {
      const item = p.placeValue.find(i => i.id === id);
      if (!item) return;
      const n = parseMathNum(ui.inputs[id]);
      if (n === item.answer) {
        ui.checked[id] = { ok: true };
        markDone(id);
      } else {
        ui.checked[id] = { ok: false, msg: 'לא מדויק — בדקו שוב את מיקום הספרה או לחצו על 💡 רמז!' };
      }
      renderMathShell(root);
    };

    stage.querySelectorAll('[data-check-pv]').forEach(btn => {
      btn.addEventListener('click', () => checkPv(btn.getAttribute('data-check-pv')));
    });

    stage.querySelectorAll('[data-check-cmp]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-check-cmp');
        const item = p.comparisons.find(i => i.id === id);
        if (!item) return;
        const d = parseMathNum(ui.inputs[id]);
        if (!Number.isNaN(d) && d >= 0 && d <= 9 && item.validDigits.includes(d)) {
          ui.checked[id] = { ok: true };
          markDone(id);
        } else {
          ui.checked[id] = { ok: false, msg: 'הכניסו ספרה אחת (0 עד 9) כך שאי־השוויון יהיה נכון!' };
        }
        renderMathShell(root);
      });
    });

    stage.querySelectorAll('[data-check-nl]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-check-nl');
        const nl = p.numberLines.find(i => i.id === id);
        if (!nl) return;
        const j = parseMathNum(ui.inputs[`${id}-jump`]);
        const b = parseMathNum(ui.inputs[`${id}-box`]);
        if (j === nl.jumpAnswer && b === nl.boxAnswer) {
          ui.checked[id] = { ok: true };
          markDone(id);
        } else if (j === nl.jumpAnswer) {
          ui.checked[id] = { ok: false, msg: `גודל הקפיצה (${j}) נכון! ✅ עכשיו בדקו שוב את המספר שבתיבה.` };
        } else {
          ui.checked[id] = { ok: false, msg: 'ספרו כמה קפיצות יש בין שני המספרים הנתונים וחלקו את ההפרש במספר הקפיצות!' };
        }
        renderMathShell(root);
      });
    });

    bindCommonHandlers(stage, root);
  }

  /* ==========================================================================
   * PAGE 2: חיבור וחיסור בדרך נוחה
   * ========================================================================== */
  function renderPage2(stage, unit, root) {
    const p = unit.p2;
    const rowsHtml = p.items.map(item => {
      const done = Boolean(mathState.completed[item.id]);
      const val = ui.inputs[item.id] ?? (done ? formatNum(item.answer) : '');
      const st = ui.checked[item.id];
      return `
        <div class="m-q-card ${done ? 'is-done' : ''}">
          <div class="m-q-row">
            <span class="m-q-num">(${item.num})</span>
            <span class="m-formula ltr-text">${escapeHtml(item.expr)}</span>
            <input type="text" inputmode="numeric" class="m-num-input ${done ? 'ok' : st && !st.ok ? 'err' : ''}" data-m-in="${item.id}" value="${escapeHtml(val)}" placeholder="תוצאה" />
            <button type="button" class="btn btn-primary btn-sm" data-check-p2="${item.id}">בדיקה</button>
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${item.id}">💡 דרך נוחה</button>
            ${done ? '<span class="u3-ok-tag">✅ נכון!</span>' : ''}
          </div>
          ${st && !st.ok ? `<div class="u3-inline-feedback err">לא מדויק — נסו להיעזר ב-"💡 דרך נוחה" ולחשב שוב!</div>` : ''}
          ${ui.hints[item.id] ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    const ex = p.explanation;
    const exDone = Boolean(mathState.completed[ex.id]);
    const exPicked = ui.inputs[ex.id] || (exDone ? ex.options.find(o => o.correct).id : '');
    const exSt = ui.checked[ex.id];

    stage.innerHTML = `
      <div class="practice-card">
        <div class="u3-station-header">
          <div>
            <h2>➕ ${p.heading}</h2>
            <p class="u3-muted-small">${p.lead}</p>
          </div>
        </div>

        ${rowsHtml}

        <div class="m-q-card ${exDone ? 'is-done' : ''}">
          <div class="m-q-head"><span class="m-q-num">${ex.num}.</span> <strong>${ex.promptHe}</strong></div>
          <div class="m-choice-stack">
            ${ex.options.map(opt => `
              <button type="button" class="m-choice-btn ${exPicked === opt.id ? (opt.correct ? 'correct' : 'wrong') : ''}" data-ex-opt="${opt.id}">
                ${escapeHtml(opt.text)}
              </button>
            `).join('')}
          </div>
          ${exSt && !exSt.ok ? `<div class="u3-inline-feedback err">נסו לחפש אילו שני מספרים משלימים יחד למאה שלמה (600)!</div>` : ''}
          ${exDone ? `<div class="u3-inline-feedback ok">✅ הסבר מדויק! קיבוץ למאות שלמות הופך את החישוב למהיר ובטוח.</div>` : ''}
        </div>

        ${renderPageFooter('p2')}
      </div>
    `;

    stage.querySelectorAll('[data-m-in]').forEach(inp => {
      inp.addEventListener('input', () => { ui.inputs[inp.getAttribute('data-m-in')] = inp.value; });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const id = inp.getAttribute('data-m-in');
          const btn = stage.querySelector(`[data-check-p2="${id}"]`);
          if (btn) btn.click();
        }
      });
    });

    stage.querySelectorAll('[data-check-p2]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-check-p2');
        const item = p.items.find(i => i.id === id);
        if (!item) return;
        if (parseMathNum(ui.inputs[id]) === item.answer) {
          ui.checked[id] = { ok: true };
          markDone(id);
        } else {
          ui.checked[id] = { ok: false };
        }
        renderMathShell(root);
      });
    });

    stage.querySelectorAll('[data-ex-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const oid = btn.getAttribute('data-ex-opt');
        const opt = ex.options.find(o => o.id === oid);
        ui.inputs[ex.id] = oid;
        if (opt && opt.correct) {
          ui.checked[ex.id] = { ok: true };
          markDone(ex.id);
        } else {
          ui.checked[ex.id] = { ok: false };
        }
        renderMathShell(root);
      });
    });

    bindCommonHandlers(stage, root);
  }

  /* ==========================================================================
   * PAGE 3: חיבור וחיסור במאונך (לוח משבצות!) + מספר חסר
   * ========================================================================== */
  function renderVerticalGridHtml(item, done) {
    const aStr = String(item.a).padStart(5, ' ');
    const bStr = String(item.b).padStart(5, ' ');
    const ansStr = String(item.answer).padStart(5, ' ');

    const carryCells = [0, 1, 2, 3, 4].map(col => {
      const k = `${item.id}-carry-${col}`;
      return `<input type="text" maxlength="2" class="m-grid-cell carry" data-m-in="${k}" value="${escapeHtml(ui.inputs[k] || '')}" placeholder="·" title="המרה / פריטה" />`;
    }).join('');

    const aCells = [...aStr].map(ch => `<div class="m-grid-cell fixed">${ch === ' ' ? '' : ch}</div>`).join('');
    const bCells = [...bStr].map(ch => `<div class="m-grid-cell fixed">${ch === ' ' ? '' : ch}</div>`).join('');

    const ansCells = [0, 1, 2, 3, 4].map(col => {
      const k = `${item.id}-ans-${col}`;
      const v = ui.inputs[k] ?? (done ? (ansStr[col] === ' ' ? '' : ansStr[col]) : '');
      return `<input type="text" inputmode="numeric" maxlength="1" class="m-grid-cell ans ${done ? 'ok' : ''}" data-m-in="${k}" value="${escapeHtml(v)}" />`;
    }).join('');

    return `
      <div class="m-vgrid ltr-text">
        <div class="m-vgrid-row carry-row">
          <div class="m-grid-op tiny">המרה</div>
          ${carryCells}
        </div>
        <div class="m-vgrid-row">
          <div class="m-grid-op"></div>
          ${aCells}
        </div>
        <div class="m-vgrid-row b-row">
          <div class="m-grid-op">${item.op}</div>
          ${bCells}
        </div>
        <div class="m-vgrid-row ans-row">
          <div class="m-grid-op">=</div>
          ${ansCells}
        </div>
      </div>
    `;
  }

  function renderPage3(stage, unit, root) {
    const p = unit.p3;

    const vertHtml = p.verticalItems.map(item => {
      const done = Boolean(mathState.completed[item.id]);
      const st = ui.checked[item.id];
      return `
        <div class="m-q-card ${done ? 'is-done' : ''}">
          <div class="m-q-head">
            <span class="m-q-num">${item.num}.</span>
            <strong>פתרו במאונך:</strong>
            <span class="m-formula ltr-text">${formatNum(item.a)} ${item.op} ${formatNum(item.b)}</span>
            ${done ? '<span class="u3-ok-tag">✅ מדויק!</span>' : ''}
          </div>
          <div class="m-vert-wrap">
            ${renderVerticalGridHtml(item, done)}
            <div class="m-q-actions-col">
              <button type="button" class="btn btn-primary btn-sm" data-check-v="${item.id}">✅ בדוק פתרון</button>
              <button type="button" class="btn btn-warning btn-sm" data-m-hint="${item.id}">💡 רמז</button>
            </div>
          </div>
          ${st && !st.ok ? `<div class="u3-inline-feedback err">${st.msg}</div>` : ''}
          ${ui.hints[item.id] ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    const missHtml = p.missingItems.map(item => {
      const done = Boolean(mathState.completed[item.id]);
      const val = ui.inputs[item.id] ?? (done ? formatNum(item.answer) : '');
      const st = ui.checked[item.id];
      return `
        <div class="m-q-card ${done ? 'is-done' : ''}">
          <div class="m-q-row">
            <span class="m-q-num">(${item.num})</span>
            <span class="m-formula ltr-text">
              ${escapeHtml(item.before)}
              <input type="text" inputmode="numeric" class="m-num-input ${done ? 'ok' : st && !st.ok ? 'err' : ''}" data-m-in="${item.id}" value="${escapeHtml(val)}" placeholder="?" />
              ${escapeHtml(item.after)}
            </span>
            <button type="button" class="btn btn-primary btn-sm" data-check-miss="${item.id}">בדיקה</button>
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${item.id}">💡 רמז</button>
            ${done ? '<span class="u3-ok-tag">✅ נכון!</span>' : ''}
          </div>
          ${st && !st.ok ? `<div class="u3-inline-feedback err">לא מדויק — בדקו בעזרת פעולת החיסור ההפוכה!</div>` : ''}
          ${ui.hints[item.id] ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    stage.innerHTML = `
      <div class="practice-card">
        <div class="u3-station-header">
          <div>
            <h2>📐 ${p.heading}</h2>
            <p class="u3-muted-small">${p.lead}</p>
          </div>
        </div>

        <h3 class="m-sec-title">1–3. חיבור וחיסור במאונך (מלאו את ספרות התוצאה מימין לשמאל; השורה העליונה לרישום המרה/פריטה)</h3>
        ${vertHtml}

        <h3 class="m-sec-title">4–6. השלימו את המספר החסר</h3>
        ${missHtml}

        ${renderPageFooter('p3')}
      </div>
    `;

    stage.querySelectorAll('[data-m-in]').forEach(inp => {
      inp.addEventListener('input', () => { ui.inputs[inp.getAttribute('data-m-in')] = inp.value; });
    });

    stage.querySelectorAll('[data-check-v]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-check-v');
        const item = p.verticalItems.find(i => i.id === id);
        if (!item) return;
        const digits = [0, 1, 2, 3, 4].map(c => (ui.inputs[`${id}-ans-${c}`] || '').trim()).join('');
        const n = parseMathNum(digits);
        if (n === item.answer) {
          ui.checked[id] = { ok: true };
          markDone(id);
        } else {
          ui.checked[id] = { ok: false, msg: 'בדקו שוב את הספרות מימין לשמאל (שימו לב להמרה/פריטה!).' };
        }
        renderMathShell(root);
      });
    });

    stage.querySelectorAll('[data-check-miss]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-check-miss');
        const item = p.missingItems.find(i => i.id === id);
        if (!item) return;
        if (parseMathNum(ui.inputs[id]) === item.answer) {
          ui.checked[id] = { ok: true };
          markDone(id);
        } else {
          ui.checked[id] = { ok: false };
        }
        renderMathShell(root);
      });
    });

    bindCommonHandlers(stage, root);
  }

  /* ==========================================================================
   * PAGE 4: כפל ומספרים חסרים
   * ========================================================================== */
  function renderPage4(stage, unit, root) {
    const p = unit.p4;

    const mulHtml = p.multiplyItems.map(item => {
      const done = Boolean(mathState.completed[item.id]);
      const val = ui.inputs[item.id] ?? (done ? formatNum(item.answer) : '');
      const st = ui.checked[item.id];
      return `
        <div class="m-q-card ${done ? 'is-done' : ''}">
          <div class="m-q-row">
            <span class="m-q-num">(${item.num})</span>
            <span class="m-formula ltr-text">${escapeHtml(item.expr)}</span>
            <input type="text" inputmode="numeric" class="m-num-input ${done ? 'ok' : st && !st.ok ? 'err' : ''}" data-m-in="${item.id}" value="${escapeHtml(val)}" placeholder="?" />
            <button type="button" class="btn btn-primary btn-sm" data-check-p4="${item.id}">בדיקה</button>
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${item.id}">💡 רמז</button>
            ${done ? '<span class="u3-ok-tag">✅ נכון!</span>' : ''}
          </div>
          ${st && !st.ok ? `<div class="u3-inline-feedback err">לא מדויק — נסו לפרק לעשרות ויחידות (או לחצו 💡 רמז)!</div>` : ''}
          ${ui.hints[item.id] ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    const ex = p.explanation;
    const exDone = Boolean(mathState.completed[ex.id]);
    const exPicked = ui.inputs[ex.id] || (exDone ? ex.options.find(o => o.correct).id : '');
    const exSt = ui.checked[ex.id];

    const facHtml = p.missingFactors.map(item => {
      const done = Boolean(mathState.completed[item.id]);
      const val = ui.inputs[item.id] ?? (done ? String(item.answer) : '');
      const st = ui.checked[item.id];
      return `
        <div class="m-q-card ${done ? 'is-done' : ''}">
          <div class="m-q-row">
            <span class="m-q-num">(${item.num})</span>
            <span class="m-formula ltr-text">
              ${escapeHtml(item.before)}
              <input type="text" inputmode="numeric" class="m-num-input short ${done ? 'ok' : st && !st.ok ? 'err' : ''}" data-m-in="${item.id}" value="${escapeHtml(val)}" placeholder="?" />
              ${escapeHtml(item.after)}
            </span>
            <button type="button" class="btn btn-primary btn-sm" data-check-p4f="${item.id}">בדיקה</button>
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${item.id}">💡 רמז</button>
            ${done ? '<span class="u3-ok-tag">✅ נכון!</span>' : ''}
          </div>
          ${st && !st.ok ? `<div class="u3-inline-feedback err">בדקו ששני אגפי המשוואה שווים!</div>` : ''}
          ${ui.hints[item.id] ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    stage.innerHTML = `
      <div class="practice-card">
        <div class="u3-station-header">
          <div>
            <h2>✖️ ${p.heading}</h2>
            <p class="u3-muted-small">${p.lead}</p>
          </div>
        </div>

        <h3 class="m-sec-title">כפל בחד־ספרתי ובעשרות שלמות</h3>
        ${mulHtml}

        <div class="m-q-card ${exDone ? 'is-done' : ''}">
          <div class="m-q-head"><span class="m-q-num">${ex.num}.</span> <strong>${ex.promptHe}</strong></div>
          <div class="m-choice-stack">
            ${ex.options.map(opt => `
              <button type="button" class="m-choice-btn ${exPicked === opt.id ? (opt.correct ? 'correct' : 'wrong') : ''}" data-p4-ex="${opt.id}">
                ${escapeHtml(opt.text)}
              </button>
            `).join('')}
          </div>
          ${exSt && !exSt.ok ? `<div class="u3-inline-feedback err">שימו לב: כמה אפסים יש יחד ב־70 וב־80?</div>` : ''}
          ${exDone ? `<div class="u3-inline-feedback ok">✅ מצוין! 7 × 8 = 56, ועם 10 × 10 = 100 מקבלים 5,600!</div>` : ''}
        </div>

        <h3 class="m-sec-title">השלמת גורם חסר</h3>
        ${facHtml}

        ${renderPageFooter('p4')}
      </div>
    `;

    stage.querySelectorAll('[data-m-in]').forEach(inp => {
      inp.addEventListener('input', () => { ui.inputs[inp.getAttribute('data-m-in')] = inp.value; });
    });

    stage.querySelectorAll('[data-check-p4]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-check-p4');
        const item = p.multiplyItems.find(i => i.id === id);
        if (!item) return;
        if (parseMathNum(ui.inputs[id]) === item.answer) { ui.checked[id] = { ok: true }; markDone(id); }
        else ui.checked[id] = { ok: false };
        renderMathShell(root);
      });
    });

    stage.querySelectorAll('[data-p4-ex]').forEach(btn => {
      btn.addEventListener('click', () => {
        const oid = btn.getAttribute('data-p4-ex');
        const opt = ex.options.find(o => o.id === oid);
        ui.inputs[ex.id] = oid;
        if (opt && opt.correct) { ui.checked[ex.id] = { ok: true }; markDone(ex.id); }
        else ui.checked[ex.id] = { ok: false };
        renderMathShell(root);
      });
    });

    stage.querySelectorAll('[data-check-p4f]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-check-p4f');
        const item = p.missingFactors.find(i => i.id === id);
        if (!item) return;
        if (parseMathNum(ui.inputs[id]) === item.answer) { ui.checked[id] = { ok: true }; markDone(id); }
        else ui.checked[id] = { ok: false };
        renderMathShell(root);
      });
    });

    bindCommonHandlers(stage, root);
  }

  /* ==========================================================================
   * PAGE 5: סדר פעולות וסוגריים
   * ========================================================================== */
  function renderPage5(stage, unit, root) {
    const p = unit.p5;

    const rowsHtml = p.items.map(item => {
      const done = Boolean(mathState.completed[item.id]);
      const val = ui.inputs[item.id] ?? (done ? formatNum(item.answer) : '');
      const scratch = ui.inputs[`${item.id}-scratch`] || '';
      const st = ui.checked[item.id];
      return `
        <div class="m-q-card ${done ? 'is-done' : ''}">
          <div class="m-q-row">
            <span class="m-q-num">(${item.num})</span>
            <span class="m-formula ltr-text">${escapeHtml(item.expr)}</span>
            <input type="text" inputmode="numeric" class="m-num-input ${done ? 'ok' : st && !st.ok ? 'err' : ''}" data-m-in="${item.id}" value="${escapeHtml(val)}" placeholder="תוצאה" />
            <input type="text" class="m-scratch-input" data-m-in="${item.id}-scratch" value="${escapeHtml(scratch)}" placeholder="טיוטת ביניים (לא חובה)" />
            <button type="button" class="btn btn-primary btn-sm" data-check-p5="${item.id}">בדיקה</button>
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${item.id}">💡 רמז</button>
            ${done ? '<span class="u3-ok-tag">✅ נכון!</span>' : ''}
          </div>
          ${st && !st.ok ? `<div class="u3-inline-feedback err">שימו לב לסדר הפעולות! סוגריים ← כפל/חילוק ← חיבור/חיסור.</div>` : ''}
          ${ui.hints[item.id] ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    const es = p.errorSpot;
    const esDone = Boolean(mathState.completed[es.id]);
    const esNum = ui.inputs[`${es.id}-num`] ?? (esDone ? String(es.correctNumber) : '');
    const esOpt = ui.inputs[`${es.id}-opt`] || (esDone ? es.options.find(o => o.correct).id : '');
    const esSt = ui.checked[es.id];

    stage.innerHTML = `
      <div class="practice-card">
        <div class="u3-station-header">
          <div>
            <h2>🧩 ${p.heading}</h2>
            <p class="u3-muted-small">${p.lead}</p>
          </div>
        </div>

        <div class="m-rule-strip">
          <span><b>1. ( )</b> קודם סוגריים</span>
          <span><b>2. × ÷</b> אחר כך כפל וחילוק (משמאל לימין)</span>
          <span><b>3. + −</b> בסוף חיבור וחיסור (משמאל לימין)</span>
        </div>

        ${rowsHtml}

        <h3 class="m-sec-title">מוצאים את הטעות</h3>
        <div class="m-q-card ${esDone ? 'is-done' : ''}">
          <div class="m-q-head"><span class="m-q-num">${es.num}.</span> <strong>${escapeHtml(es.storyHe)}</strong></div>
          <div class="m-q-row" style="margin:8px 0;">
            <label class="m-inline-label">התוצאה הנכונה היא:
              <input type="text" inputmode="numeric" class="m-num-input short ${esDone ? 'ok' : ''}" data-m-in="${es.id}-num" value="${escapeHtml(esNum)}" placeholder="?" />
            </label>
          </div>
          <div class="m-choice-stack">
            ${es.options.map(opt => `
              <button type="button" class="m-choice-btn ${esOpt === opt.id ? 'selected-m' : ''} ${esDone && opt.correct ? 'correct' : ''}" data-es-opt="${opt.id}">
                ${escapeHtml(opt.text)}
              </button>
            `).join('')}
          </div>
          <div class="u3-q-actions" style="margin-top:8px;">
            <button type="button" class="btn btn-primary btn-sm" id="btn-check-es">בדיקה</button>
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${es.id}">💡 רמז</button>
            ${esDone ? '<span class="u3-ok-tag">✅ מצאתם את הטעות!</span>' : ''}
          </div>
          ${esSt && !esSt.ok ? `<div class="u3-inline-feedback err">${esSt.msg}</div>` : ''}
          ${ui.hints[es.id] ? `<div class="u3-inline-feedback hint">💡 ${es.hint}</div>` : ''}
        </div>

        ${renderPageFooter('p5')}
      </div>
    `;

    stage.querySelectorAll('[data-m-in]').forEach(inp => {
      inp.addEventListener('input', () => { ui.inputs[inp.getAttribute('data-m-in')] = inp.value; });
    });

    stage.querySelectorAll('[data-check-p5]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-check-p5');
        const item = p.items.find(i => i.id === id);
        if (!item) return;
        if (parseMathNum(ui.inputs[id]) === item.answer) { ui.checked[id] = { ok: true }; markDone(id); }
        else ui.checked[id] = { ok: false };
        renderMathShell(root);
      });
    });

    stage.querySelectorAll('[data-es-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.inputs[`${es.id}-opt`] = btn.getAttribute('data-es-opt');
        renderMathShell(root);
      });
    });

    const esBtn = stage.querySelector('#btn-check-es');
    if (esBtn) {
      esBtn.addEventListener('click', () => {
        const n = parseMathNum(ui.inputs[`${es.id}-num`]);
        const picked = es.options.find(o => o.id === ui.inputs[`${es.id}-opt`]);
        if (n === es.correctNumber && picked && picked.correct) {
          ui.checked[es.id] = { ok: true };
          markDone(es.id);
        } else {
          ui.checked[es.id] = { ok: false, msg: 'בדקו גם את התוצאה הנכונה (9 + 20) וגם את ההסבר המתאים!' };
        }
        renderMathShell(root);
      });
    }

    bindCommonHandlers(stage, root);
  }

  /* ==========================================================================
   * PAGE 6: אומדן מכפלה ובעיות בשני שלבים
   * ========================================================================== */
  function renderPage6(stage, unit, root) {
    const p = unit.p6;

    const estHtml = p.estimations.map(item => {
      const done = Boolean(mathState.completed[item.id]);
      const picked = ui.inputs[item.id] || (done ? item.answer : '');
      const st = ui.checked[item.id];
      return `
        <div class="m-q-card ${done ? 'is-done' : ''}">
          <div class="m-q-head"><span class="m-q-num">${item.num}.</span> <strong>${item.promptHe}</strong> ${done ? '<span class="u3-ok-tag">✅ אומדן מצוין!</span>' : ''}</div>
          <div class="u3-choice-row" style="margin:8px 0;">
            ${item.options.map(opt => {
              const cls = picked === opt ? (opt === item.answer ? 'correct' : 'wrong') : '';
              return `<button type="button" class="u3-choice-chip ltr-text ${cls}" data-est-id="${item.id}" data-est-val="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`;
            }).join('')}
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${item.id}">💡 רמז</button>
          </div>
          ${st && !st.ok ? `<div class="u3-inline-feedback err">עגלו כל אחד משני המספרים לעשרת הקרובה ביותר!</div>` : ''}
          ${ui.hints[item.id] ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    const wpHtml = p.wordProblems.map(wp => {
      const done = Boolean(mathState.completed[wp.id]);
      const s1 = ui.inputs[`${wp.id}-s1`] ?? (done ? String(wp.step1Answer) : '');
      const s2 = ui.inputs[`${wp.id}-s2`] ?? (done ? String(wp.step2Answer) : '');
      const st = ui.checked[wp.id];
      return `
        <div class="m-q-card ${done ? 'is-done' : ''}">
          <div class="m-q-head"><span class="m-q-num">${wp.num}.</span> <strong>${wp.storyHe}</strong> ${done ? '<span class="u3-ok-tag">✅ פתרתם את שני השלבים!</span>' : ''}</div>
          <div class="m-steps-box">
            <label class="m-step-row">
              <span>${wp.step1Label}:</span>
              <input type="text" inputmode="numeric" class="m-num-input short ${done ? 'ok' : ''}" data-m-in="${wp.id}-s1" value="${escapeHtml(s1)}" placeholder="שלב 1" />
            </label>
            <label class="m-step-row">
              <span>${wp.step2Label}:</span>
              <input type="text" inputmode="numeric" class="m-num-input short ${done ? 'ok' : ''}" data-m-in="${wp.id}-s2" value="${escapeHtml(s2)}" placeholder="תשובה סופית" />
            </label>
          </div>
          <div class="u3-q-actions">
            <button type="button" class="btn btn-primary btn-sm" data-check-wp="${wp.id}">בדיקה</button>
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${wp.id}">💡 רמז</button>
          </div>
          ${st && !st.ok ? `<div class="u3-inline-feedback err">${st.msg}</div>` : ''}
          ${ui.hints[wp.id] ? `<div class="u3-inline-feedback hint">💡 ${wp.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    stage.innerHTML = `
      <div class="practice-card">
        <div class="u3-station-header">
          <div>
            <h2>🧠 ${p.heading}</h2>
            <p class="u3-muted-small">${p.lead}</p>
          </div>
        </div>

        <h3 class="m-sec-title">אומדן מכפלה</h3>
        ${estHtml}

        <h3 class="m-sec-title">בעיות מילוליות בשני שלבים</h3>
        ${wpHtml}

        ${renderPageFooter('p6')}
      </div>
    `;

    stage.querySelectorAll('[data-m-in]').forEach(inp => {
      inp.addEventListener('input', () => { ui.inputs[inp.getAttribute('data-m-in')] = inp.value; });
    });

    stage.querySelectorAll('[data-est-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-est-id');
        const val = btn.getAttribute('data-est-val');
        const item = p.estimations.find(i => i.id === id);
        if (!item) return;
        ui.inputs[id] = val;
        if (val === item.answer) { ui.checked[id] = { ok: true }; markDone(id); }
        else ui.checked[id] = { ok: false };
        renderMathShell(root);
      });
    });

    stage.querySelectorAll('[data-check-wp]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-check-wp');
        const wp = p.wordProblems.find(i => i.id === id);
        if (!wp) return;
        const n1 = parseMathNum(ui.inputs[`${id}-s1`]);
        const n2 = parseMathNum(ui.inputs[`${id}-s2`]);
        if (n1 === wp.step1Answer && n2 === wp.step2Answer) {
          ui.checked[id] = { ok: true };
          markDone(id);
        } else if (n1 === wp.step1Answer) {
          ui.checked[id] = { ok: false, msg: `שלב 1 (${n1}) נכון! ✅ עכשיו חברו את שני המספרים כדי למצוא כמה יש לשניהם יחד.` };
        } else {
          ui.checked[id] = { ok: false, msg: 'בדקו קודם את שלב 1 (יותר = חיבור, פחות = חיסור), ואז חברו לשלב 2!' };
        }
        renderMathShell(root);
      });
    });

    bindCommonHandlers(stage, root);
  }

  /* ==========================================================================
   * PAGE 7: שבר כחלק מצורה
   * ========================================================================== */
  function renderPage7(stage, unit, root) {
    const p = unit.p7;
    const q1Done = Boolean(mathState.completed[p.q1.id]);
    const q1Sel = ui.multiSel[p.q1.id] || (q1Done ? [...p.q1.correctKeys] : []);
    const q1St = ui.checked[p.q1.id];

    const q2Done = Boolean(mathState.completed[p.q2.id]);
    const q2Num = ui.inputs[`${p.q2.id}-n`] ?? (q2Done ? String(p.q2.expectedNum) : '');
    const q2Den = ui.inputs[`${p.q2.id}-d`] ?? (q2Done ? String(p.q2.expectedDen) : '');
    const q2St = ui.checked[p.q2.id];

    const renderClaimCard = (q) => {
      const done = Boolean(mathState.completed[q.id]);
      const picked = ui.inputs[q.id] || (done ? q.options.find(o => o.correct).id : '');
      const st = ui.checked[q.id];
      return `
        <div class="m-q-card ${done ? 'is-done' : ''}">
          <div class="m-q-head"><span class="m-q-num">${q.num}.</span> <strong>${q.promptHe}</strong> ${done ? '<span class="u3-ok-tag">✅ הסבר מצוין!</span>' : ''}</div>
          <div class="m-svg-wrap">${renderFractionShapeSvg(q.shapeKind)}</div>
          <div class="m-choice-stack">
            ${q.options.map(opt => `
              <button type="button" class="m-choice-btn ${picked === opt.id ? (opt.correct ? 'correct' : 'wrong') : ''}" data-p7-claim="${q.id}" data-opt="${opt.id}">
                ${escapeHtml(opt.text)}
              </button>
            `).join('')}
          </div>
          <div class="u3-q-actions" style="margin-top:6px;">
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${q.id}">💡 רמז</button>
          </div>
          ${st && !st.ok ? `<div class="u3-inline-feedback err">זכרו את הכלל: שבר קיים רק כשהחלקים שווים בדיוק בשטחם!</div>` : ''}
          ${ui.hints[q.id] ? `<div class="u3-inline-feedback hint">💡 ${q.hint}</div>` : ''}
        </div>
      `;
    };

    stage.innerHTML = `
      <div class="practice-card">
        <div class="u3-station-header">
          <div>
            <h2>🍰 ${p.heading}</h2>
            <p class="u3-muted-small">${p.lead}</p>
          </div>
        </div>

        <!-- Q1: Multi-select shapes -->
        <div class="m-q-card ${q1Done ? 'is-done' : ''}">
          <div class="m-q-head"><span class="m-q-num">${p.q1.num}.</span> <strong>${p.q1.promptHe}</strong> ${q1Done ? '<span class="u3-ok-tag">✅ נכון! (א ו־ד)</span>' : ''}</div>
          <div class="m-shapes-grid">
            ${p.q1.shapes.map(sh => {
              const sel = q1Sel.includes(sh.key);
              return `
                <button type="button" class="m-shape-btn ${sel ? 'selected' : ''} ${q1Done && sh.isQuarter ? 'ok' : ''}" data-p7-shape="${sh.key}">
                  ${renderFractionShapeSvg(sh.kind)}
                  <span class="m-shape-label">${sh.label}</span>
                </button>
              `;
            }).join('')}
          </div>
          <div class="u3-q-actions">
            <button type="button" class="btn btn-primary btn-sm" id="btn-check-p7q1">בדיקה</button>
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${p.q1.id}">💡 רמז</button>
          </div>
          ${q1St && !q1St.ok ? `<div class="u3-inline-feedback err">${q1St.msg}</div>` : ''}
          ${ui.hints[p.q1.id] ? `<div class="u3-inline-feedback hint">💡 ${p.q1.hint}</div>` : ''}
        </div>

        <!-- Q2: Fraction of shape C without reducing -->
        <div class="m-q-card ${q2Done ? 'is-done' : ''}">
          <div class="m-q-row">
            <span class="m-q-num">${p.q2.num}.</span>
            <span class="m-q-text"><strong>${p.q2.promptHe}</strong></span>
            <div class="m-frac-input ltr-text">
              <input type="text" inputmode="numeric" class="m-frac-box ${q2Done ? 'ok' : ''}" data-m-in="${p.q2.id}-n" value="${escapeHtml(q2Num)}" placeholder="מונה" />
              <span class="m-frac-bar dark"></span>
              <input type="text" inputmode="numeric" class="m-frac-box ${q2Done ? 'ok' : ''}" data-m-in="${p.q2.id}-d" value="${escapeHtml(q2Den)}" placeholder="מכנה" />
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="btn-check-p7q2">בדיקה</button>
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${p.q2.id}">💡 רמז</button>
            ${q2Done ? '<span class="u3-ok-tag">✅ מדויק! 2/4</span>' : ''}
          </div>
          ${q2St && !q2St.ok ? `<div class="u3-inline-feedback err">${q2St.msg}</div>` : ''}
          ${ui.hints[p.q2.id] ? `<div class="u3-inline-feedback hint">💡 ${p.q2.hint}</div>` : ''}
        </div>

        ${renderClaimCard(p.q3)}
        ${renderClaimCard(p.q4)}

        ${renderPageFooter('p7')}
      </div>
    `;

    stage.querySelectorAll('[data-m-in]').forEach(inp => {
      inp.addEventListener('input', () => { ui.inputs[inp.getAttribute('data-m-in')] = inp.value; });
    });

    stage.querySelectorAll('[data-p7-shape]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.getAttribute('data-p7-shape');
        const cur = new Set(ui.multiSel[p.q1.id] || []);
        if (cur.has(k)) cur.delete(k);
        else cur.add(k);
        ui.multiSel[p.q1.id] = [...cur];
        renderMathShell(root);
      });
    });

    const b1 = stage.querySelector('#btn-check-p7q1');
    if (b1) {
      b1.addEventListener('click', () => {
        const cur = [...(ui.multiSel[p.q1.id] || [])].sort().join(',');
        const target = [...p.q1.correctKeys].sort().join(',');
        if (cur === target) {
          ui.checked[p.q1.id] = { ok: true };
          markDone(p.q1.id);
        } else {
          ui.checked[p.q1.id] = { ok: false, msg: 'בדקו אילו צורות מחולקות ל־4 חלקים שווים ורק חלק 1 צבוע (יש בדיוק 2 צורות כאלה!).' };
        }
        renderMathShell(root);
      });
    }

    const b2 = stage.querySelector('#btn-check-p7q2');
    if (b2) {
      b2.addEventListener('click', () => {
        const n = parseMathNum(ui.inputs[`${p.q2.id}-n`]);
        const d = parseMathNum(ui.inputs[`${p.q2.id}-d`]);
        if (n === p.q2.expectedNum && d === p.q2.expectedDen) {
          ui.checked[p.q2.id] = { ok: true };
          markDone(p.q2.id);
        } else if (n === 1 && d === 2) {
          ui.checked[p.q2.id] = { ok: false, msg: 'נכון ש־1/2 שווה ל־2/4, אבל בשאלה ביקשו **בלי לצמצם** — ספרו כמה חלקים יש באיור ג (2 מתוך 4)!' };
        } else {
          ui.checked[p.q2.id] = { ok: false, msg: 'ספרו באיור ג כמה חלקים צבועים (מונה) מתוך כמה חלקים שווים בסך הכול (מכנה).' };
        }
        renderMathShell(root);
      });
    }

    stage.querySelectorAll('[data-p7-claim]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qid = btn.getAttribute('data-p7-claim');
        const oid = btn.getAttribute('data-opt');
        const q = qid === p.q3.id ? p.q3 : p.q4;
        const opt = q.options.find(o => o.id === oid);
        ui.inputs[qid] = oid;
        if (opt && opt.correct) { ui.checked[qid] = { ok: true }; markDone(qid); }
        else ui.checked[qid] = { ok: false };
        renderMathShell(root);
      });
    });

    bindCommonHandlers(stage, root);
  }

  /* ==========================================================================
   * PAGE 8: המרות וכתיבת שברים
   * ========================================================================== */
  function renderPage8(stage, unit, root) {
    const p = unit.p8;

    const mixedHtml = p.toMixed.map(item => {
      const done = Boolean(mathState.completed[item.id]);
      const wVal = ui.inputs[`${item.id}-w`] ?? (done ? String(item.whole) : '');
      const nVal = ui.inputs[`${item.id}-n`] ?? (done && !item.isWholeOnly ? String(item.remNum) : '');
      const dVal = ui.inputs[`${item.id}-d`] ?? (done && !item.isWholeOnly ? String(item.remDen) : '');
      const st = ui.checked[item.id];
      return `
        <div class="m-q-card ${done ? 'is-done' : ''}">
          <div class="m-q-row">
            <span class="m-q-num">(${item.num})</span>
            ${renderStackedFrac(item.numVal, item.denVal)}
            <strong class="m-eq">=</strong>
            <div class="m-mixed-input ltr-text">
              <input type="text" inputmode="numeric" class="m-whole-box ${done ? 'ok' : ''}" data-m-in="${item.id}-w" value="${escapeHtml(wVal)}" placeholder="שלם" />
              ${!item.isWholeOnly ? `
                <div class="m-frac-input">
                  <input type="text" inputmode="numeric" class="m-frac-box ${done ? 'ok' : ''}" data-m-in="${item.id}-n" value="${escapeHtml(nVal)}" placeholder="מונה" />
                  <span class="m-frac-bar dark"></span>
                  <input type="text" inputmode="numeric" class="m-frac-box ${done ? 'ok' : ''}" data-m-in="${item.id}-d" value="${escapeHtml(dVal)}" placeholder="מכנה" />
                </div>
              ` : '<span class="u3-muted-small">(מספר שלם בלבד)</span>'}
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-check-mix="${item.id}">בדיקה</button>
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${item.id}">💡 רמז</button>
            ${done ? '<span class="u3-ok-tag">✅ מדויק!</span>' : ''}
          </div>
          ${st && !st.ok ? `<div class="u3-inline-feedback err">חלקו את המונה במכנה כדי למצוא כמה שלמים יש וכמה שארית נשארת!</div>` : ''}
          ${ui.hints[item.id] ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    const impHtml = p.toImproper.map(item => {
      const done = Boolean(mathState.completed[item.id]);
      const nVal = ui.inputs[`${item.id}-n`] ?? (done ? String(item.ansNum) : '');
      const dVal = ui.inputs[`${item.id}-d`] ?? (done ? String(item.ansDen) : '');
      const st = ui.checked[item.id];
      return `
        <div class="m-q-card ${done ? 'is-done' : ''}">
          <div class="m-q-row">
            <span class="m-q-num">(${item.num})</span>
            ${renderMixedFrac(item.whole, item.fracNum, item.fracDen)}
            <strong class="m-eq">=</strong>
            <div class="m-frac-input ltr-text">
              <input type="text" inputmode="numeric" class="m-frac-box ${done ? 'ok' : ''}" data-m-in="${item.id}-n" value="${escapeHtml(nVal)}" placeholder="מונה" />
              <span class="m-frac-bar dark"></span>
              <input type="text" inputmode="numeric" class="m-frac-box ${done ? 'ok' : ''}" data-m-in="${item.id}-d" value="${escapeHtml(dVal)}" placeholder="מכנה" />
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-check-imp="${item.id}">בדיקה</button>
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${item.id}">💡 רמז</button>
            ${done ? '<span class="u3-ok-tag">✅ מדויק!</span>' : ''}
          </div>
          ${st && !st.ok ? `<div class="u3-inline-feedback err">כפלו את השלם במכנה והוסיפו את המונה; המכנה נשאר זהה!</div>` : ''}
          ${ui.hints[item.id] ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    const openHtml = p.openFractions.map(item => {
      const done = Boolean(mathState.completed[item.id]);
      const st = ui.checked[item.id];
      const n1 = ui.inputs[`${item.id}-n1`] || '';
      const d1 = ui.inputs[`${item.id}-d1`] || '';
      const n2 = ui.inputs[`${item.id}-n2`] || '';
      const d2 = ui.inputs[`${item.id}-d2`] || '';
      return `
        <div class="m-q-card ${done ? 'is-done' : ''}">
          <div class="m-q-head"><span class="m-q-num">${item.num}.</span> <strong>${item.promptHe}</strong> ${done ? '<span class="u3-ok-tag">✅ שני שברים תקינים!</span>' : ''}</div>
          <div class="m-q-row" style="margin-top:8px;">
            <span class="u3-muted-small">שבר 1:</span>
            <div class="m-frac-input ltr-text">
              <input type="text" inputmode="numeric" class="m-frac-box ${done ? 'ok' : ''}" data-m-in="${item.id}-n1" value="${escapeHtml(n1)}" placeholder="מונה" />
              <span class="m-frac-bar dark"></span>
              <input type="text" inputmode="numeric" class="m-frac-box ${done ? 'ok' : ''}" data-m-in="${item.id}-d1" value="${escapeHtml(d1)}" placeholder="מכנה" />
            </div>
            <span class="u3-muted-small" style="margin-right:10px;">שבר 2:</span>
            <div class="m-frac-input ltr-text">
              <input type="text" inputmode="numeric" class="m-frac-box ${done ? 'ok' : ''}" data-m-in="${item.id}-n2" value="${escapeHtml(n2)}" placeholder="מונה" />
              <span class="m-frac-bar dark"></span>
              <input type="text" inputmode="numeric" class="m-frac-box ${done ? 'ok' : ''}" data-m-in="${item.id}-d2" value="${escapeHtml(d2)}" placeholder="מכנה" />
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-check-open="${item.id}">בדיקה</button>
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${item.id}">💡 רמז</button>
          </div>
          ${st && !st.ok ? `<div class="u3-inline-feedback err">${st.msg}</div>` : ''}
          ${ui.hints[item.id] ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    stage.innerHTML = `
      <div class="practice-card">
        <div class="u3-station-header">
          <div>
            <h2>🔄 ${p.heading}</h2>
            <p class="u3-muted-small">${p.lead}</p>
          </div>
        </div>

        <h3 class="m-sec-title">משבר למספר מעורב או למספר שלם</h3>
        ${mixedHtml}

        <h3 class="m-sec-title">ממספר מעורב לשבר גדול משלם</h3>
        ${impHtml}

        <h3 class="m-sec-title">כותבים שברים (כל זוג שברים העומד בתנאי יתקבל!)</h3>
        ${openHtml}

        ${renderPageFooter('p8')}
      </div>
    `;

    stage.querySelectorAll('[data-m-in]').forEach(inp => {
      inp.addEventListener('input', () => { ui.inputs[inp.getAttribute('data-m-in')] = inp.value; });
    });

    stage.querySelectorAll('[data-check-mix]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-check-mix');
        const item = p.toMixed.find(i => i.id === id);
        if (!item) return;
        const w = parseMathNum(ui.inputs[`${id}-w`]);
        if (item.isWholeOnly) {
          if (w === item.whole) { ui.checked[id] = { ok: true }; markDone(id); }
          else ui.checked[id] = { ok: false };
        } else {
          const n = parseMathNum(ui.inputs[`${id}-n`]);
          const d = parseMathNum(ui.inputs[`${id}-d`]);
          if (w === item.whole && n === item.remNum && d === item.remDen) { ui.checked[id] = { ok: true }; markDone(id); }
          else ui.checked[id] = { ok: false };
        }
        renderMathShell(root);
      });
    });

    stage.querySelectorAll('[data-check-imp]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-check-imp');
        const item = p.toImproper.find(i => i.id === id);
        if (!item) return;
        const n = parseMathNum(ui.inputs[`${id}-n`]);
        const d = parseMathNum(ui.inputs[`${id}-d`]);
        if (n === item.ansNum && d === item.ansDen) { ui.checked[id] = { ok: true }; markDone(id); }
        else ui.checked[id] = { ok: false };
        renderMathShell(root);
      });
    });

    stage.querySelectorAll('[data-check-open]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-check-open');
        const item = p.openFractions.find(i => i.id === id);
        if (!item) return;
        const n1 = parseMathNum(ui.inputs[`${id}-n1`]);
        const d1 = parseMathNum(ui.inputs[`${id}-d1`]);
        const n2 = parseMathNum(ui.inputs[`${id}-n2`]);
        const d2 = parseMathNum(ui.inputs[`${id}-d2`]);

        if ([n1, d1, n2, d2].some(Number.isNaN)) {
          ui.checked[id] = { ok: false, msg: 'מלאו מונה ומכנה בשני השברים!' };
        } else if (item.rule === 'gt1-den') {
          if (d1 !== item.fixedVal || d2 !== item.fixedVal) {
            ui.checked[id] = { ok: false, msg: `המכנה של שני השברים חייב להיות ${item.fixedVal}!` };
          } else if (n1 <= item.fixedVal || n2 <= item.fixedVal) {
            ui.checked[id] = { ok: false, msg: `כדי ששבר יהיה גדול מ־1, המונה חייב להיות גדול מ־${item.fixedVal}!` };
          } else if (n1 === n2) {
            ui.checked[id] = { ok: false, msg: 'השברים צריכים להיות **שונים** זה מזה — בחרו שני מונים שונים!' };
          } else {
            ui.checked[id] = { ok: true };
            markDone(id);
          }
        } else if (item.rule === 'lt1-num') {
          if (n1 !== item.fixedVal || n2 !== item.fixedVal) {
            ui.checked[id] = { ok: false, msg: `המונה של שני השברים חייב להיות ${item.fixedVal}!` };
          } else if (d1 <= item.fixedVal || d2 <= item.fixedVal) {
            ui.checked[id] = { ok: false, msg: `כדי ששבר יהיה קטן מ־1, המכנה חייב להיות גדול מ־${item.fixedVal}!` };
          } else if (d1 === d2) {
            ui.checked[id] = { ok: false, msg: 'השברים צריכים להיות **שונים** זה מזה — בחרו שני מכנים שונים!' };
          } else {
            ui.checked[id] = { ok: true };
            markDone(id);
          }
        }
        renderMathShell(root);
      });
    });

    bindCommonHandlers(stage, root);
  }

  /* ==========================================================================
   * PAGE 9: היקף משולש וריבוע
   * ========================================================================== */
  function renderPage9(stage, unit, root) {
    const p = unit.p9;

    const cardsHtml = p.items.map(item => {
      const done = Boolean(mathState.completed[item.id]);
      const pVal = ui.inputs[`${item.id}-perim`] ?? (done ? String(item.perimeter) : '');
      const sVal = ui.inputs[`${item.id}-side`] ?? (done ? String(item.squareSide) : '');
      const st = ui.checked[item.id];
      return `
        <div class="m-q-card ${done ? 'is-done' : ''}">
          <div class="m-q-head"><span class="m-q-num">${item.num}.</span> <strong>מה אורך צלע הריבוע? (אורכי הצלעות בס"מ)</strong> ${done ? '<span class="u3-ok-tag">✅ מדויק!</span>' : ''}</div>
          <div class="m-svg-wrap">${renderTriangleSquareSvg(item.sides)}</div>
          <div class="m-q-row">
            <label class="m-inline-label">שלב 1 — היקף המשולש (ס"מ):
              <input type="text" inputmode="numeric" class="m-num-input short ${done ? 'ok' : ''}" data-m-in="${item.id}-perim" value="${escapeHtml(pVal)}" placeholder="?" />
            </label>
            <label class="m-inline-label">שלב 2 — אורך צלע הריבוע (ס"מ):
              <input type="text" inputmode="numeric" class="m-num-input short ${done ? 'ok' : ''}" data-m-in="${item.id}-side" value="${escapeHtml(sVal)}" placeholder="?" />
            </label>
            <button type="button" class="btn btn-primary btn-sm" data-check-p9="${item.id}">בדיקה</button>
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${item.id}">💡 רמז</button>
          </div>
          ${st && !st.ok ? `<div class="u3-inline-feedback err">${st.msg}</div>` : ''}
          ${ui.hints[item.id] ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    stage.innerHTML = `
      <div class="practice-card">
        <div class="u3-station-header">
          <div>
            <h2>📏 ${p.heading}</h2>
            <p class="u3-muted-small">${p.lead}</p>
          </div>
        </div>

        ${cardsHtml}

        ${renderPageFooter('p9')}
      </div>
    `;

    stage.querySelectorAll('[data-m-in]').forEach(inp => {
      inp.addEventListener('input', () => { ui.inputs[inp.getAttribute('data-m-in')] = inp.value; });
    });

    stage.querySelectorAll('[data-check-p9]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-check-p9');
        const item = p.items.find(i => i.id === id);
        if (!item) return;
        const pv = parseMathNum(ui.inputs[`${id}-perim`]);
        const sv = parseMathNum(ui.inputs[`${id}-side`]);
        if (pv === item.perimeter && sv === item.squareSide) {
          ui.checked[id] = { ok: true };
          markDone(id);
        } else if (pv === item.perimeter) {
          ui.checked[id] = { ok: false, msg: `היקף המשולש (${pv} ס"מ) נכון! ✅ עכשיו חלקו ב־4 כדי למצוא צלע אחת של הריבוע.` };
        } else {
          ui.checked[id] = { ok: false, msg: 'חברו את כל 3 צלעות המשולש לקבלת ההיקף, ואז חלקו ב־4!' };
        }
        renderMathShell(root);
      });
    });

    bindCommonHandlers(stage, root);
  }

  /* ==========================================================================
   * PAGE 10: צלעות ואלכסונים במשושה (Interactive SVG Hexagons!)
   * ========================================================================== */
  function renderPage10(stage, unit, root) {
    const p = unit.p10;

    const tasksHtml = p.tasks.map(task => {
      const done = Boolean(mathState.completed[task.id]);
      const selSides = ui.hexSides[task.id] || (done && task.mode === 'adjacent-sides' ? [0, 1] : done && task.mode === 'parallel-sides' ? [1, 4] : []);
      const selVerts = ui.hexVerts[task.id] || (done && task.mode === 'parallel-diagonal' ? [...task.targetDiagonal] : []);
      const st = ui.checked[task.id];

      let statusTxt = '';
      if (task.mode !== 'parallel-diagonal') {
        const names = selSides.map(e => `${task.vertices[e]}–${task.vertices[(e + 1) % 6]}`);
        statusTxt = names.length ? `צלעות שסימנתם: <strong>${names.join(' , ')}</strong>` : 'לחצו על 2 צלעות של המשושה למעלה.';
      } else {
        const names = selVerts.map(v => task.vertices[v]);
        statusTxt = names.length === 2
          ? `שרטטתם קו בין <strong>${names[0]}</strong> ל־<strong>${names[1]}</strong>`
          : names.length === 1
            ? `נבחר קודקוד <strong>${names[0]}</strong> — לחצו עכשיו על הקודקוד השני!`
            : 'לחצו על 2 קודקודים (עיגולים כחולים) כדי למתוח אלכסון.';
      }

      return `
        <div class="m-q-card ${done ? 'is-done' : ''}">
          <div class="m-q-head"><span class="m-q-num">${task.num}.</span> <strong>${task.promptHe}</strong> ${done ? '<span class="u3-ok-tag">✅ מדויק!</span>' : ''}</div>
          <div class="m-svg-wrap">${renderHexagonSvg(task, selSides, selVerts, done)}</div>
          <div class="m-q-row">
            <span class="u3-muted-small">${statusTxt}</span>
            <button type="button" class="btn btn-primary btn-sm" data-check-hex="${task.id}">✅ בדוק סימון</button>
            <button type="button" class="btn btn-secondary btn-sm" data-clear-hex="${task.id}">נקה</button>
            <button type="button" class="btn btn-warning btn-sm" data-m-hint="${task.id}">💡 רמז</button>
          </div>
          ${st && !st.ok ? `<div class="u3-inline-feedback err">${st.msg}</div>` : ''}
          ${done ? `<div class="u3-inline-feedback ok">✅ כל הכבוד! שרטוט גאומטרי מושלם!</div>` : ''}
          ${ui.hints[task.id] ? `<div class="u3-inline-feedback hint">💡 ${task.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    stage.innerHTML = `
      <div class="practice-card">
        <div class="u3-station-header">
          <div>
            <h2>⬡ ${p.heading}</h2>
            <p class="u3-muted-small">${p.lead}</p>
          </div>
        </div>

        ${tasksHtml}

        ${renderPageFooter('p10')}
      </div>
    `;

    stage.querySelectorAll('[data-hex-side]').forEach(el => {
      el.addEventListener('click', () => {
        const tid = el.getAttribute('data-hex-side');
        const idx = Number(el.getAttribute('data-edge-idx'));
        const cur = [...(ui.hexSides[tid] || [])];
        const pos = cur.indexOf(idx);
        if (pos >= 0) cur.splice(pos, 1);
        else {
          if (cur.length >= 2) cur.shift();
          cur.push(idx);
        }
        ui.hexSides[tid] = cur;
        ui.checked[tid] = null;
        renderMathShell(root);
      });
    });

    stage.querySelectorAll('[data-hex-vert]').forEach(el => {
      el.addEventListener('click', () => {
        const tid = el.getAttribute('data-hex-vert');
        const idx = Number(el.getAttribute('data-vert-idx'));
        const cur = [...(ui.hexVerts[tid] || [])];
        const pos = cur.indexOf(idx);
        if (pos >= 0) cur.splice(pos, 1);
        else {
          if (cur.length >= 2) cur.shift();
          cur.push(idx);
        }
        ui.hexVerts[tid] = cur;
        ui.checked[tid] = null;
        renderMathShell(root);
      });
    });

    stage.querySelectorAll('[data-clear-hex]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tid = btn.getAttribute('data-clear-hex');
        ui.hexSides[tid] = [];
        ui.hexVerts[tid] = [];
        ui.checked[tid] = null;
        renderMathShell(root);
      });
    });

    stage.querySelectorAll('[data-check-hex]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tid = btn.getAttribute('data-check-hex');
        const task = p.tasks.find(t => t.id === tid);
        if (!task) return;

        if (task.mode === 'adjacent-sides') {
          const s = ui.hexSides[tid] || [];
          if (s.length !== 2) {
            ui.checked[tid] = { ok: false, msg: 'לחצו בדיוק על 2 צלעות על גבי המשושה!' };
          } else {
            const [a, b] = s;
            const isAdj = ((a + 1) % 6 === b) || ((b + 1) % 6 === a);
            if (isAdj) { ui.checked[tid] = { ok: true }; markDone(tid); }
            else ui.checked[tid] = { ok: false, msg: 'שתי הצלעות האלה אינן סמוכות — צלעות סמוכות חייבות להיפגש באותו קודקוד!' };
          }
        } else if (task.mode === 'parallel-sides') {
          const s = ui.hexSides[tid] || [];
          if (s.length !== 2) {
            ui.checked[tid] = { ok: false, msg: 'לחצו בדיוק על 2 צלעות על גבי המשושה!' };
          } else {
            const [a, b] = s;
            if (Math.abs(a - b) === 3) { ui.checked[tid] = { ok: true }; markDone(tid); }
            else ui.checked[tid] = { ok: false, msg: 'אלה לא צלעות מקבילות! בחרו שתי צלעות שנמצאות בדיוק זו מול זו.' };
          }
        } else if (task.mode === 'parallel-diagonal') {
          const v = [...(ui.hexVerts[tid] || [])].sort((x, y) => x - y);
          const target = [...task.targetDiagonal].sort((x, y) => x - y);
          if (v.length !== 2) {
            ui.checked[tid] = { ok: false, msg: 'לחצו על 2 קודקודים כדי למתוח אלכסון!' };
          } else if (((v[0] + 1) % 6 === v[1]) || ((v[1] + 1) % 6 === v[0])) {
            ui.checked[tid] = { ok: false, msg: 'הקו ששרטטתם הוא צלע של המשושה, לא אלכסון! אלכסון מחבר שני קודקודים שאינם סמוכים.' };
          } else if (v[0] === target[0] && v[1] === target[1]) {
            ui.checked[tid] = { ok: true };
            markDone(tid);
          } else {
            ui.checked[tid] = { ok: false, msg: 'האלכסון ששרטטתם אינו מקביל לאלכסון המקווקו! חפשו שני קודקודים שיוצרים קו אנכי זהה בצד השני.' };
          }
        }
        renderMathShell(root);
      });
    });

    bindCommonHandlers(stage, root);
  }

  /* ==========================================================================
   * PUBLIC API
   * ========================================================================== */
  window.MathEngine = {
    render(container) {
      renderMathShell(container);
    },
    getSummary() {
      return MATH_UNITS.map(u => ({ id: u.id, ...getUnitProgress(u) }));
    }
  };
})();
