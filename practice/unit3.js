/* ============================================================================
 * Unit 3 Engine: Exam Mastery (3 Full Exams · 7 Practice Stations + Exam Sim)
 *   - 3A. Reading Comprehension (Text Detective + Evidence Highlight)
 *   - 3B. Word Bank Cloze (Clue-Anchor Highlighting + Cross-off Bank)
 *   - 3C. Matching (Action-Pair Collocations + Spoken Reinforcement)
 *   - 3D. Subject Pronouns (3-Question Decision Guide + Hebrew-Trap Feedback)
 *   - 3E. Picture Description — Lego Builder (SEPARATE 4-block builder)
 *   - 3F. Picture Description — Free Writing (SEPARATE exam-style writer)
 *   - 3G. English -> Hebrew Translation (Chunk Tiles + Trap Explanations)
 *   - Exam Simulation (Full 100-pt No-Hints Exam matched to active Exam Pack!)
 * ============================================================================ */

(function () {
  const STATIONS = [
    { id: 'reading', label: '3A. 📖 הבנת הנקרא', short: 'הבנת הנקרא' },
    { id: 'cloze', label: '3B. 🧩 מחסן מילים', short: 'מחסן מילים' },
    { id: 'matching', label: '3C. 🔗 חיבור משפטים', short: 'חיבור משפטים' },
    { id: 'pronouns', label: '3D. 👤 שמות גוף', short: 'שמות גוף' },
    { id: 'picture-lego', label: '3E. 🧱 תמונה — לגו', short: 'תמונה (לגו)' },
    { id: 'picture-write', label: '3F. ✍️ תמונה — כתיבה', short: 'תמונה (כתיבה)' },
    { id: 'translation', label: '3G. 🔄 תרגום לעברית', short: 'תרגום' },
    { id: 'exam-sim', label: '🏆 סימולציית מבחן', short: 'מבחן מלא', isExam: true }
  ];

  // Ephemeral UI state (per browser session, resets cleanly when switching exam/station)
  let ui = {
    highlightedReadingLine: null,
    readingHintOpen: {},
    readingAnswers: {},
    readingChecked: {},
    readingWrittenOk: {},     // { itemId: true } — written fill answer verified, awaiting read-aloud
    readingSpeakState: {},    // { itemId: { recording, statusMsg, transcript, evalRes, manualWords, blobUrl } }

    clozeSelectedWord: null,
    clozeAssignments: {},
    clozeAnchorOpen: {},
    clozeChecked: false,

    matchingSelectedLeft: null,
    matchingPairs: {},      // { itemId: rightText }
    matchingWrongPair: null,
    matchingHintOpen: {},
    matchingRightOrder: {}, // { examId: shuffledRights[] }

    pronounAnswers: {},
    pronounFeedback: {},
    pronounHintOpen: {},

    legoState: {},          // { taskId: { starter, article, object, prep, place, feedback, ok } }
    writeState: {},         // { taskId: { text, hintLevel, result } }

    transState: {},         // { itemId: { chosen: [], pool: [], trapMsg, ok, hintOpen } }

    examSim: null           // { examId, startedAt, submitted, answers: {...}, report: {...} }
  };

  let hostApi = null;
  let u3Recorder = null;
  let u3RecChunks = [];
  let u3SpeechRec = null;
  let u3AutoStopTimer = null;

  function ensureUnit3State(state) {
    if (!state.unit3 || typeof state.unit3 !== 'object') {
      state.unit3 = {
        activeExamId: 'exam1',
        activeStation: 'reading',
        completedItems: {},
        completedLego: {},
        completedWrite: {},
        examScores: {}
      };
    }
    if (!state.unit3.completedItems) state.unit3.completedItems = {};
    if (!state.unit3.completedLego) state.unit3.completedLego = {};
    if (!state.unit3.completedWrite) state.unit3.completedWrite = {};
    if (!state.unit3.examScores) state.unit3.examScores = {};
    if (!UNIT3_EXAMS.some(e => e.id === state.unit3.activeExamId)) {
      state.unit3.activeExamId = 'exam1';
    }
    if (!STATIONS.some(s => s.id === state.unit3.activeStation)) {
      state.unit3.activeStation = 'reading';
    }
    return state.unit3;
  }

  function getExamById(examId) {
    return UNIT3_EXAMS.find(e => e.id === examId) || UNIT3_EXAMS[0];
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  function normalizeSimple(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[.!?,;:'"]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getExamPracticeProgress(exam, u3) {
    const readingIds = [
      ...exam.reading.fillItems.map(i => i.id),
      exam.reading.mcq.id,
      ...exam.reading.yesNoItems.map(i => i.id)
    ];
    const clozeIds = exam.cloze.items.map(i => i.id);
    const matchIds = exam.matching.items.map(i => i.id);
    const pronounIds = exam.pronouns.items.map(i => i.id);
    const picIds = exam.picture.tasks.map(t => t.id);
    const transIds = exam.translation.items.map(i => i.id);

    const doneReading = readingIds.filter(id => u3.completedItems[id]).length;
    const doneCloze = clozeIds.filter(id => u3.completedItems[id]).length;
    const doneMatch = matchIds.filter(id => u3.completedItems[id]).length;
    const donePronouns = pronounIds.filter(id => u3.completedItems[id]).length;
    const doneLego = picIds.filter(id => u3.completedLego[id]).length;
    const doneWrite = picIds.filter(id => u3.completedWrite[id]).length;
    const doneTrans = transIds.filter(id => u3.completedItems[id]).length;

    const total = readingIds.length + clozeIds.length + matchIds.length + pronounIds.length + (picIds.length * 2) + transIds.length;
    const done = doneReading + doneCloze + doneMatch + donePronouns + doneLego + doneWrite + doneTrans;

    return {
      total,
      done,
      byStation: {
        reading: { done: doneReading, total: readingIds.length },
        cloze: { done: doneCloze, total: clozeIds.length },
        matching: { done: doneMatch, total: matchIds.length },
        pronouns: { done: donePronouns, total: pronounIds.length },
        'picture-lego': { done: doneLego, total: picIds.length },
        'picture-write': { done: doneWrite, total: picIds.length },
        translation: { done: doneTrans, total: transIds.length }
      }
    };
  }

  function getTotalUnit3Progress(state) {
    const u3 = ensureUnit3State(state);
    let done = 0;
    let total = 0;
    UNIT3_EXAMS.forEach(ex => {
      const p = getExamPracticeProgress(ex, u3);
      done += p.done;
      total += p.total;
    });
    return { done, total };
  }

  function markItemDone(examId, station, itemId, isLegoOrWrite) {
    const u3 = ensureUnit3State(hostApi.state);
    if (isLegoOrWrite === 'lego') {
      u3.completedLego[itemId] = true;
    } else if (isLegoOrWrite === 'write') {
      u3.completedWrite[itemId] = true;
    } else {
      u3.completedItems[itemId] = true;
    }
    hostApi.removeFromReviewQueue('unit3', `${examId}:${station}:${itemId}`);
    hostApi.saveState();
  }

  function flagForReview(examId, station, itemId, label, reason) {
    hostApi.addToReviewQueue('unit3', `${examId}:${station}:${itemId}`, label, reason);
  }

  /* ==========================================================================
   * SMART FREE-WRITING DIAGNOSTIC VALIDATOR FOR PICTURE DESCRIPTION (Q7)
   * Catches: missing There is/There are, singular/plural mismatch, a vs an,
   * missing/wrong preposition, "d"/"te" instead of "the", spelling vs bank!
   * ========================================================================== */
  function validatePictureSentence(rawText, task) {
    const original = String(rawText || '').trim();
    if (!original) {
      return {
        ok: false,
        points: 0,
        issues: ['לא נכתב משפט. התחילו עם There is (ליחיד) או There are (לרבים).'],
        praise: []
      };
    }

    const clean = original
      .toLowerCase()
      .replace(/[.!?,]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const tokens = clean.split(' ').filter(Boolean);

    const issues = [];
    const praise = [];
    const isPlural = task.expectedStarter === 'There are';

    // 1. Starter check (There is / There are)
    const startsThereIs = /^there\s+is\b|^there's\b/.test(clean);
    const startsThereAre = /^there\s+are\b/.test(clean);
    let starterOk = false;

    if (!startsThereIs && !startsThereAre) {
      issues.push(`שכחת להתחיל בביטוי החובה: **${task.expectedStarter}**! (במבחן יורדות על זה נקודות!)`);
    } else if (isPlural && startsThereIs) {
      issues.push(`כתבת "There is", אבל **${task.expectedObject}** זה רבים! לרבים חייבים **There are**.`);
    } else if (!isPlural && startsThereAre) {
      issues.push(`כתבת "There are", אבל **${task.expectedObject}** זה יחיד! ליחיד חייבים **There is**.`);
    } else {
      starterOk = true;
      praise.push(`פתיחה מצוינת עם ${task.expectedStarter}`);
    }

    // 2. Object check (with fuzzy spelling detection)
    const acceptedObjs = (task.acceptObjects || [task.expectedObject]).map(o => o.toLowerCase());
    const coreObj = task.expectedObject.toLowerCase();
    let objectOk = acceptedObjs.some(o => clean.includes(o));
    let objectTypo = null;

    if (!objectOk) {
      for (const tok of tokens) {
        if (tok.length >= 2 && levenshtein(tok, coreObj) <= 2 && tok !== 'there' && tok !== 'the') {
          objectTypo = tok;
          break;
        }
      }
      if (objectTypo) {
        issues.push(`שגיאת איות קלה במילה "${objectTypo}" — העתיקו ממחסן המילים: **${coreObj}**.`);
      } else {
        issues.push(`חסרה מילת החפץ/חיה המבוקשת: **${coreObj}**.`);
      }
    } else {
      praise.push(`זיהוי נכון של ${coreObj}`);
    }

    // 3. Article check (a / an)
    let articleOk = true;
    if (!isPlural) {
      const needAn = task.expectedArticle === 'an';
      const hasAnBeforeObj = new RegExp(`\\ban\\s+${coreObj}\\b`).test(clean);
      const hasABeforeObj = new RegExp(`\\ba\\s+${coreObj}\\b`).test(clean);
      if (needAn) {
        if (hasABeforeObj) {
          articleOk = false;
          issues.push(`כתבת "a ${coreObj}", אבל **${coreObj}** מתחיל באות ניקוד (a/e/i/o/u)! לכן חייבים **an ${coreObj}**.`);
        } else if (!hasAnBeforeObj && objectOk) {
          articleOk = false;
          issues.push(`ביחיד חייבים להוסיף **an** לפני ${coreObj} (למשל: **an ${coreObj}**).`);
        }
      } else {
        if (hasAnBeforeObj) {
          articleOk = false;
          issues.push(`לפני **${coreObj}** שמים **a** (לא an): **a ${coreObj}**.`);
        } else if (!hasABeforeObj && objectOk) {
          articleOk = false;
          issues.push(`ביחיד חייבים להוסיף **a** לפני ${coreObj} (למשל: **a ${coreObj}**).`);
        }
      }
      if (articleOk && objectOk) {
        praise.push(`שימוש נכון ב-${task.expectedArticle}`);
      }
    } else {
      if (new RegExp(`\\b(a|an)\\s+${coreObj}\\b`).test(clean)) {
        articleOk = false;
        issues.push(`ברבים (${coreObj}) לא שמים "a" או "an"! כתבו ישר "${coreObj}" או "two ${coreObj}".`);
      }
    }

    // 4. Preposition check
    const acceptPreps = (task.acceptPreps || [task.expectedPrep]).map(p => p.toLowerCase());
    let prepOk = acceptPreps.some(p => new RegExp(`\\b${p.replace(/\s+/g, '\\s+')}\\b`).test(clean));
    if (!prepOk) {
      // Catch classic typos like "unber" -> "under"
      const prepTypo = tokens.find(t =>
        acceptPreps.some(p => !p.includes(' ') && t.length >= 3 && levenshtein(t, p) <= 2)
      );
      if (prepTypo) {
        issues.push(`בדקו את איות מילת היחס "${prepTypo}" ← הכתיב הנכון הוא **${task.expectedPrep}**.`);
      } else {
        issues.push(`בדקו את מילת היחס! במשפט הזה המיקום המתאים הוא **${task.expectedPrep}** (מתוך: in / on / under / next to / near).`);
      }
    } else {
      praise.push(`מילת יחס נכונה (${task.expectedPrep})`);
    }

    // 5. Place check (also catches "d box", "te table", "cher", "tadle")
    const placeCore = task.expectedPlace.replace(/^(the|a|an)\s+/i, '').toLowerCase();
    const acceptPlaces = (task.acceptPlaces || [task.expectedPlace]).map(p => p.toLowerCase());
    let placeOk = acceptPlaces.some(p => new RegExp(`\\b${p.replace(/\s+/g, '\\s+')}\\b`).test(clean));

    if (!placeOk) {
      const hasRawPlace = new RegExp(`\\b${placeCore}\\b`).test(clean);
      const hasPhoneticThe = new RegExp(`\\b(d|de|te|da)\\s+${placeCore}\\b`).test(clean);
      if (hasPhoneticThe) {
        issues.push(`באנגלית כותבים **the** (ולא "d" או "te"): **the ${placeCore}**.`);
      } else if (hasRawPlace) {
        issues.push(`כמעט! הוסיפו **the** לפני המיקום: **the ${placeCore}**.`);
      } else {
        const placeTypo = tokens.find(t => t.length >= 3 && levenshtein(t, placeCore) <= 2 && t !== coreObj);
        if (placeTypo) {
          issues.push(`שגיאת איות במילה "${placeTypo}" — העתיקו ממחסן המילים: **${placeCore}** (למשל: **the ${placeCore}**).`);
        } else {
          issues.push(`חסר המיקום בסוף המשפט: **${task.expectedPlace}**.`);
        }
      }
    } else {
      // Check word order: object should come before place!
      const objIdx = clean.indexOf(coreObj);
      const placeIdx = clean.lastIndexOf(placeCore);
      if (objectOk && objIdx > placeIdx && placeIdx >= 0) {
        placeOk = false;
        issues.push(`שימו לב לסדר המשפט! קודם מה נמצא (**${coreObj}**), ואחר כך מילת היחס והמקום (**${task.expectedPrep} ${task.expectedPlace}**).`);
      } else {
        praise.push(`סיום מדויק (${task.expectedPlace})`);
      }
    }

    const ok = starterOk && objectOk && articleOk && prepOk && placeOk;
    // Partial scoring out of task.points (5 pts) for exam simulation
    let pts = 0;
    if (ok) {
      pts = task.points;
    } else {
      if (starterOk) pts += 2;
      if (objectOk) pts += 1;
      if (prepOk) pts += 1;
      if (placeOk && articleOk) pts += 1;
      pts = Math.min(pts, task.points - 1);
    }

    return { ok, points: pts, issues, praise };
  }

  /* ==========================================================================
   * TOP SHELL FOR UNIT 3 (Exam Selector + 8-Station Nav)
   * ========================================================================== */
  function renderUnit3Shell(container) {
    const u3 = ensureUnit3State(hostApi.state);
    const exam = getExamById(u3.activeExamId);
    const prog = getExamPracticeProgress(exam, u3);

    const examCardsHtml = UNIT3_EXAMS.map(ex => {
      const p = getExamPracticeProgress(ex, u3);
      const scoreObj = u3.examScores[ex.id];
      const isActive = ex.id === exam.id;
      const pct = p.total > 0 ? Math.round((p.done / p.total) * 100) : 0;
      const scoreBadge = scoreObj
        ? `<span class="u3-score-pill ${scoreObj.bestScore >= 85 ? 'great' : ''}">🏆 שיא במבחן: ${scoreObj.bestScore}/100</span>`
        : `<span class="u3-score-pill muted">⏳ טרם בוצע מבחן</span>`;
      return `
        <button type="button" class="u3-exam-card ${isActive ? 'active' : ''}" data-u3-exam="${ex.id}">
          <div class="u3-exam-card-top">
            <span class="u3-exam-badge">${ex.badge}</span>
            ${scoreBadge}
          </div>
          <div class="u3-exam-title">${ex.shortTitle}</div>
          <div class="u3-exam-progress-row">
            <div class="u3-mini-bar"><div class="u3-mini-fill" style="width:${pct}%"></div></div>
            <span class="u3-mini-label">${p.done}/${p.total}</span>
          </div>
        </button>
      `;
    }).join('');

    const stationTabsHtml = STATIONS.map(st => {
      const isActive = u3.activeStation === st.id;
      let countBadge = '';
      if (st.isExam) {
        const sc = u3.examScores[exam.id];
        countBadge = sc ? `<span class="u3-tab-badge done">${sc.bestScore}%</span>` : `<span class="u3-tab-badge exam">ללא רמזים</span>`;
      } else {
        const stProg = prog.byStation[st.id];
        const allDone = stProg && stProg.done >= stProg.total && stProg.total > 0;
        countBadge = stProg
          ? `<span class="u3-tab-badge ${allDone ? 'done' : ''}">${stProg.done}/${stProg.total}</span>`
          : '';
      }
      return `
        <button type="button" class="u3-station-tab ${isActive ? 'active' : ''} ${st.isExam ? 'exam-cta' : ''}" data-u3-station="${st.id}">
          <span class="u3-tab-name">${st.label}</span>
          ${countBadge}
        </button>
      `;
    }).join('');

    container.innerHTML = `
      <section class="u3-shell">
        <div class="u3-exam-picker" role="group" aria-label="בחירת חבילת מבחן">
          ${examCardsHtml}
        </div>
        <nav class="u3-station-nav" aria-label="תחנות הכנה למבחן">
          ${stationTabsHtml}
        </nav>
        <div id="u3-station-stage"></div>
      </section>
    `;

    container.querySelectorAll('[data-u3-exam]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextId = btn.getAttribute('data-u3-exam');
        if (nextId && nextId !== u3.activeExamId) {
          u3.activeExamId = nextId;
          resetEphemeralForExamChange();
          hostApi.saveState();
          renderUnit3Shell(container);
        }
      });
    });

    container.querySelectorAll('[data-u3-station]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextSt = btn.getAttribute('data-u3-station');
        if (nextSt) {
          stopActiveU3Recording();
          u3.activeStation = nextSt;
          ui.highlightedReadingLine = null;
          hostApi.saveState();
          renderUnit3Shell(container);
        }
      });
    });

    const stage = container.querySelector('#u3-station-stage');
    if (!stage) return;

    switch (u3.activeStation) {
      case 'reading':
        renderReadingStation(stage, exam, u3, container);
        break;
      case 'cloze':
        renderClozeStation(stage, exam, u3, container);
        break;
      case 'matching':
        renderMatchingStation(stage, exam, u3, container);
        break;
      case 'pronouns':
        renderPronounsStation(stage, exam, u3, container);
        break;
      case 'picture-lego':
        renderPictureLegoStation(stage, exam, u3, container);
        break;
      case 'picture-write':
        renderPictureWriteStation(stage, exam, u3, container);
        break;
      case 'translation':
        renderTranslationStation(stage, exam, u3, container);
        break;
      case 'exam-sim':
        renderExamSimStation(stage, exam, u3, container);
        break;
    }
  }

  function resetEphemeralForExamChange() {
    stopActiveU3Recording();
    ui.highlightedReadingLine = null;
    ui.clozeSelectedWord = null;
    ui.clozeAssignments = {};
    ui.clozeAnchorOpen = {};
    ui.clozeChecked = false;
    ui.matchingSelectedLeft = null;
    ui.matchingPairs = {};
    ui.matchingWrongPair = null;
    ui.examSim = null;
  }

  function renderNextStationFooter(currentStationId, exam) {
    const idx = STATIONS.findIndex(s => s.id === currentStationId);
    const next = STATIONS[idx + 1];
    if (!next) return '';
    if (next.isExam) {
      return `
        <div class="u3-next-footer exam-ready">
          <div>
            <strong>🎉 סיימתם את כל תחנות התרגול של ${exam.shortTitle}?</strong>
            <div class="u3-muted-small">עכשיו הזמן לבדוק את עצמכם בסימולציית המבחן המלאה — ללא רמזים, בדיוק כמו בכיתה!</div>
          </div>
          <button type="button" class="btn btn-primary u3-go-next" data-go-station="exam-sim">
            🏆 התחילו סימולציית מבחן מלאה ←
          </button>
        </div>
      `;
    }
    return `
      <div class="u3-next-footer">
        <span class="u3-muted-small">התחנה הבאה ב-${exam.shortTitle}: <strong>${next.label}</strong></span>
        <button type="button" class="btn btn-primary u3-go-next" data-go-station="${next.id}">
          לתחנה הבאה (${next.short}) ←
        </button>
      </div>
    `;
  }

  function bindNextStationFooter(stage, u3, rootContainer) {
    const btn = stage.querySelector('.u3-go-next');
    if (btn) {
      btn.addEventListener('click', () => {
        u3.activeStation = btn.getAttribute('data-go-station');
        ui.highlightedReadingLine = null;
        hostApi.saveState();
        renderUnit3Shell(rootContainer);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ==========================================================================
   * 3A. READING COMPREHENSION STATION (Continuous Passage + Q1 Read-Aloud)
   * ========================================================================== */
  function buildFullFillSentence(item) {
    const afterTrim = String(item.after || '').trim();
    if (!afterTrim || /^[.!?]/.test(afterTrim)) {
      return `${item.before} ${item.displayAnswer}${afterTrim || '.'}`;
    }
    return `${item.before} ${item.displayAnswer} ${afterTrim}`;
  }

  function renderContinuousPassage(reading, highlightIdx) {
    const groups = Array.isArray(reading.paragraphs) && reading.paragraphs.length
      ? reading.paragraphs
      : [reading.lines.map((_, i) => i)];

    return groups.map(indices => {
      const spans = indices.map(idx => {
        const line = reading.lines[idx];
        if (!line) return '';
        const isHL = highlightIdx === idx;
        return `<span class="u3-passage-sent ${isHL ? 'evidence-hl' : ''}" data-sent-idx="${idx}">${escapeHtml(line)}</span>`;
      }).filter(Boolean).join(' ');
      return `<p class="u3-passage-para ltr-text">${spans}</p>`;
    }).join('');
  }

  function stopActiveU3Recording() {
    if (u3AutoStopTimer) {
      clearTimeout(u3AutoStopTimer);
      u3AutoStopTimer = null;
    }
    if (u3SpeechRec) {
      try { u3SpeechRec.stop(); } catch (e) {}
      u3SpeechRec = null;
    }
    if (u3Recorder && u3Recorder.state === 'recording') {
      try { u3Recorder.stop(); } catch (e) {}
    }
  }

  function renderReadingStation(stage, exam, u3, rootContainer) {
    const r = exam.reading;

    const passageHtml = renderContinuousPassage(r, ui.highlightedReadingLine);

    const fillHtml = r.fillItems.map((item, idx) => {
      const done = Boolean(u3.completedItems[item.id]);
      const writtenOk = done || Boolean(ui.readingWrittenOk[item.id]);
      const val = ui.readingAnswers[item.id] ?? (writtenOk ? item.displayAnswer : '');
      const status = ui.readingChecked[item.id];
      const hintOpen = Boolean(ui.readingHintOpen[item.id]);
      const fullSentence = buildFullFillSentence(item);
      const sp = ui.readingSpeakState[item.id] || {};

      let readAloudHtml = '';
      if (writtenOk) {
        let verifyHtml = '';
        if (sp.evalRes && sp.transcript) {
          const pillsHtml = sp.evalRes.words.map(w => `
            <span class="${w.ok ? 'read-word-ok' : 'read-word-miss'}">
              ${escapeHtml(w.word)} ${w.ok ? '✓' : '✗'}
            </span>
          `).join('');
          if (sp.evalRes.passed) {
            verifyHtml = `
              <div class="u3-read-verify pass">
                <div>✅ <strong>הקראה מצוינת! (${sp.evalRes.accuracy}% דיוק)</strong> · זוהה: <span class="ltr-text">"${escapeHtml(sp.transcript)}"</span></div>
                <div class="reading-words-row">${pillsHtml}</div>
              </div>
            `;
          } else {
            verifyHtml = `
              <div class="u3-read-verify fail">
                <div>❌ <strong>נסו להקריא שוב בבירור (${sp.evalRes.accuracy}% דיוק)</strong> · המיקרופון שמע: <span class="ltr-text">"${escapeHtml(sp.transcript)}"</span></div>
                <div class="reading-words-row">${pillsHtml}</div>
              </div>
            `;
          }
        } else if (sp.manualWords && sp.manualWords.length) {
          const okCnt = sp.manualWords.filter(w => w.ok).length;
          const pct = Math.round((okCnt / sp.manualWords.length) * 100);
          const canConfirm = pct >= 70;
          verifyHtml = `
            <div class="u3-read-verify manual">
              <div style="margin-bottom:4px;">🎧 <strong>בקרת הקראה מילה-מילה</strong> — לחצו על כל מילה שהקראתם בקול ובברור (${pct}%):</div>
              <div class="reading-words-row">
                ${sp.manualWords.map((w, wi) => `
                  <button type="button" class="${w.ok ? 'read-word-ok' : 'read-word-miss'} read-word-tap"
                    data-u3-manual-item="${item.id}" data-u3-manual-word="${wi}">
                    ${escapeHtml(w.word)} ${w.ok ? '✓' : '👆'}
                  </button>
                `).join('')}
              </div>
              ${canConfirm ? `
                <div style="margin-top:6px;">
                  <button type="button" class="btn btn-success btn-sm" data-u3-confirm-read="${item.id}">
                    ✅ אישור — הקראתי את המשפט בקול!
                  </button>
                </div>
              ` : ''}
            </div>
          `;
        }

        readAloudHtml = `
          <div class="u3-read-aloud-box ${done ? 'completed' : ''}">
            <div class="u3-read-aloud-head">
              <span>${done ? '✅ <strong>המשפט הושלם והוקרא בקול!</strong>' : '🎤 <strong>כתיבה נכונה! עכשיו הקריאו את המשפט המלא בקול כדי להשלים:</strong>'}</span>
            </div>
            <div class="u3-read-aloud-sentence ltr-text">"${escapeHtml(fullSentence)}"</div>
            <div class="u3-q-actions">
              ${sp.recording ? `
                <button type="button" class="btn btn-warning btn-sm" data-u3-stop-rec="${item.id}">⏹️ סיימתי להקריא — בדוק אותי</button>
              ` : `
                <button type="button" class="btn btn-primary btn-sm" data-u3-start-rec="${item.id}">
                  🎙️ ${done ? 'הקריאו שוב בקול' : 'הקליטו והקריאו את המשפט בקול'}
                </button>
              `}
              <button type="button" class="btn btn-secondary btn-sm" data-u3-hear-fill="${item.id}">🔊 שמעו דוגמה</button>
              ${sp.blobUrl ? `<button type="button" class="btn btn-secondary btn-sm" data-u3-replay-rec="${item.id}">🔁 שמע את קולי</button>` : ''}
            </div>
            ${sp.statusMsg ? `<div class="u3-read-status">${sp.statusMsg}</div>` : ''}
            ${verifyHtml}
          </div>
        `;
      }

      return `
        <div class="u3-q-row ${done ? 'is-done' : writtenOk ? 'is-written-ok' : ''}">
          <div class="u3-q-main">
            <span class="u3-q-letter">${String.fromCharCode(97 + idx)}.</span>
            <div class="ltr-inline-sentence">
              <span>${escapeHtml(item.before)}</span>
              <input type="text" class="u3-inline-input ${writtenOk ? 'ok' : status === 'err' ? 'err' : ''}"
                data-fill-id="${item.id}" value="${escapeHtml(val)}" placeholder="..." autocomplete="off" spellcheck="false" />
              <span>${escapeHtml(item.after)}</span>
            </div>
          </div>
          <div class="u3-q-actions">
            <button type="button" class="btn btn-primary btn-sm" data-check-fill="${item.id}">בדיקה</button>
            <button type="button" class="btn btn-warning btn-sm" data-hint-read="${item.id}" data-ev-line="${item.evidenceLine}">🔦 רמז בטקסט</button>
            ${done ? '<span class="u3-ok-tag">✅ הושלם + הוקרא!</span>' : writtenOk ? '<span class="u3-pending-speak-tag">🎤 מחכה להקראה בקול</span>' : ''}
          </div>
          ${status === 'err' ? `<div class="u3-inline-feedback err">כמעט! בדקו את האזור המודגש בצהוב בתוך הקטע והעתיקו משם את המילה.</div>` : ''}
          ${hintOpen ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
          ${readAloudHtml}
        </div>
      `;
    }).join('');

    const mcqDone = Boolean(u3.completedItems[r.mcq.id]);
    const mcqStatus = ui.readingChecked[r.mcq.id];
    const mcqHint = Boolean(ui.readingHintOpen[r.mcq.id]);
    const mcqChoicesHtml = r.mcq.options.map((opt, idx) => {
      const letter = String.fromCharCode(97 + idx);
      const selected = ui.readingAnswers[r.mcq.id] === opt || (mcqDone && opt === r.mcq.answer);
      const cls = selected
        ? (opt === r.mcq.answer ? 'correct' : 'wrong')
        : '';
      return `
        <button type="button" class="u3-choice-chip ltr-text ${cls}" data-mcq-opt="${escapeHtml(opt)}">
          <strong>${letter}.</strong> ${escapeHtml(opt)}
        </button>
      `;
    }).join('');

    const ynHtml = r.yesNoItems.map((item, idx) => {
      const done = Boolean(u3.completedItems[item.id]);
      const chosen = ui.readingAnswers[item.id] || (done ? item.answer : '');
      const status = ui.readingChecked[item.id];
      const hintOpen = Boolean(ui.readingHintOpen[item.id]);
      return `
        <div class="u3-yn-row ${done ? 'is-done' : ''}">
          <div class="u3-yn-stmt">
            <span class="u3-q-letter">${String.fromCharCode(97 + idx)}.</span>
            <span class="ltr-text">${escapeHtml(item.statement)}</span>
          </div>
          <div class="u3-yn-btns">
            <button type="button" class="u3-yn-btn ${chosen === 'yes' ? (item.answer === 'yes' ? 'correct' : 'wrong') : ''}" data-yn-id="${item.id}" data-yn-val="yes">yes (נכון)</button>
            <button type="button" class="u3-yn-btn ${chosen === 'no' ? (item.answer === 'no' ? 'correct' : 'wrong') : ''}" data-yn-id="${item.id}" data-yn-val="no">no (לא נכון)</button>
            <button type="button" class="btn btn-warning btn-sm" data-hint-read="${item.id}" data-ev-line="${item.evidenceLine}">🔦</button>
          </div>
          ${status === 'err' ? `<div class="u3-inline-feedback err">בדקו שוב מול האזור המודגש בצהוב בתוך הקטע!</div>` : ''}
          ${hintOpen ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    stage.innerHTML = `
      <div class="practice-card">
        <div class="u3-station-header">
          <div>
            <h2>📖 3A. הבנת הנקרא — קריאה עצמאית + הקראה בקול</h2>
            <p class="u3-muted-small">קראו את הקטע ברצף בעצמכם. במשימה 1 — אחרי שמשלימים נכון, <b>מקריאים את המשפט המלא בקול</b>! לחיצה על 🔦 מדגישה בצהוב את האזור הרלוונטי בקטע.</p>
          </div>
        </div>

        <div class="u3-reading-split">
          <aside class="u3-passage-box">
            <div class="u3-passage-title ltr-text">${escapeHtml(r.title)}</div>
            <div class="u3-passage-body">${passageHtml}</div>
          </aside>

          <div class="u3-reading-qs">
            <div class="u3-subblock">
              <h3>1. השלימו את המשפטים לפי הקטע — ואז הקריאו בקול 🎤</h3>
              ${fillHtml}
            </div>

            <div class="u3-subblock">
              <div class="u3-subblock-head">
                <h3>2. הקיפו את התשובה הנכונה</h3>
                <button type="button" class="btn btn-warning btn-sm" data-hint-read="${r.mcq.id}" data-ev-line="${r.mcq.evidenceLine}">🔦 רמז בטקסט</button>
              </div>
              <div class="u3-mcq-prompt ltr-text">${escapeHtml(r.mcq.prompt)}</div>
              <div class="u3-choice-row">${mcqChoicesHtml}</div>
              ${mcqStatus === 'err' ? `<div class="u3-inline-feedback err">לא בדיוק — בדקו את האזור המודגש בצהוב בקטע!</div>` : ''}
              ${mcqDone ? `<div class="u3-inline-feedback ok">✅ מצוין! מצאתם את התשובה ישירות בטקסט!</div>` : ''}
              ${mcqHint ? `<div class="u3-inline-feedback hint">💡 ${r.mcq.hint}</div>` : ''}
            </div>

            <div class="u3-subblock">
              <h3>3. כתבו yes (נכון) או no (לא נכון)</h3>
              ${ynHtml}
            </div>
          </div>
        </div>

        ${renderNextStationFooter('reading', exam)}
      </div>
    `;

    // Bind fill inputs & checks (step 1: verify writing -> unlock step 2: read aloud!)
    const checkFill = (itemId) => {
      const item = r.fillItems.find(i => i.id === itemId);
      if (!item) return;
      const inputEl = stage.querySelector(`[data-fill-id="${itemId}"]`);
      const val = inputEl ? inputEl.value.trim() : '';
      ui.readingAnswers[itemId] = val;
      const norm = normalizeSimple(val);
      const isOk = item.answers.some(a => normalizeSimple(a) === norm);
      if (isOk) {
        ui.readingChecked[itemId] = 'ok';
        ui.readingWrittenOk[itemId] = true;
        ui.highlightedReadingLine = item.evidenceLine;
      } else {
        ui.readingChecked[itemId] = 'err';
        ui.highlightedReadingLine = item.evidenceLine;
        flagForReview(exam.id, 'reading', itemId, `${exam.shortTitle}: ${item.before} ___`, 'הבנת הנקרא');
      }
      renderUnit3Shell(rootContainer);
    };

    stage.querySelectorAll('[data-fill-id]').forEach(inp => {
      inp.addEventListener('input', () => {
        ui.readingAnswers[inp.getAttribute('data-fill-id')] = inp.value;
      });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          checkFill(inp.getAttribute('data-fill-id'));
        }
      });
    });

    stage.querySelectorAll('[data-check-fill]').forEach(btn => {
      btn.addEventListener('click', () => checkFill(btn.getAttribute('data-check-fill')));
    });

    // Bind Q1 Read-Aloud recording & verification
    function evaluateFillSpeech(item, transcriptText, blobUrl) {
      const fullSentence = buildFullFillSentence(item);
      const cleanTranscript = String(transcriptText || '').trim();
      const evaluator = hostApi.evaluateReadingAloud;
      const evalRes = evaluator
        ? evaluator(fullSentence, cleanTranscript)
        : { passed: true, accuracy: 100, words: fullSentence.split(/\s+/).map(w => ({ word: w, ok: true })) };

      const sp = ui.readingSpeakState[item.id] || {};
      sp.recording = false;
      if (blobUrl) sp.blobUrl = blobUrl;

      if (cleanTranscript) {
        sp.transcript = cleanTranscript;
        sp.evalRes = evalRes;
        sp.manualWords = null;
        if (evalRes.passed) {
          sp.statusMsg = '🎉 כל הכבוד! ההקראה אומתה בהצלחה!';
          markItemDone(exam.id, 'reading', item.id);
        } else {
          sp.statusMsg = '🔊 הקשיבו לדוגמה ונסו להקריא שוב את המילים האדומות.';
          hostApi.speakEnglish(fullSentence);
        }
      } else {
        // Fallback when browser STT returned empty (e.g. Safari/no STT)
        sp.transcript = '';
        sp.evalRes = null;
        sp.manualWords = evalRes.words.map(w => ({ word: w.word, ok: false }));
        sp.statusMsg = blobUrl
          ? '🔊 משמיע את ההקלטה שלכם — סמנו למטה כל מילה שהקראתם ברור!'
          : '👆 סמנו למטה כל מילה שהקראתם בקול ובברור:';
      }

      ui.readingSpeakState[item.id] = sp;
      if (blobUrl) {
        try {
          const audio = new Audio(blobUrl);
          audio.play().catch(() => {});
        } catch (e) {}
      }
      renderUnit3Shell(rootContainer);
    }

    stage.querySelectorAll('[data-u3-hear-fill]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = r.fillItems.find(i => i.id === btn.getAttribute('data-u3-hear-fill'));
        if (item) hostApi.speakEnglish(buildFullFillSentence(item));
      });
    });

    stage.querySelectorAll('[data-u3-replay-rec]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sp = ui.readingSpeakState[btn.getAttribute('data-u3-replay-rec')];
        if (sp && sp.blobUrl) {
          try { new Audio(sp.blobUrl).play().catch(() => {}); } catch (e) {}
        }
      });
    });

    stage.querySelectorAll('[data-u3-start-rec]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const itemId = btn.getAttribute('data-u3-start-rec');
        const item = r.fillItems.find(i => i.id === itemId);
        if (!item) return;

        stopActiveU3Recording();
        const fullSentence = buildFullFillSentence(item);
        ui.readingSpeakState[itemId] = {
          ...(ui.readingSpeakState[itemId] || {}),
          recording: true,
          statusMsg: `🎙️ מקליט עכשיו... הקריאו בקול: "${fullSentence}"`,
          transcript: '',
          evalRes: null,
          manualWords: null
        };
        renderUnit3Shell(rootContainer);

        let sttText = '';
        let finished = false;
        const finishOnce = (blobUrl) => {
          if (finished) return;
          finished = true;
          if (u3AutoStopTimer) {
            clearTimeout(u3AutoStopTimer);
            u3AutoStopTimer = null;
          }
          if (u3SpeechRec) {
            try { u3SpeechRec.stop(); } catch (e) {}
            u3SpeechRec = null;
          }
          evaluateFillSpeech(item, sttText, blobUrl);
        };

        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRec) {
          try {
            u3SpeechRec = new SpeechRec();
            u3SpeechRec.lang = 'en-US';
            u3SpeechRec.interimResults = false;
            u3SpeechRec.onresult = (e) => {
              if (e.results && e.results[0] && e.results[0][0]) {
                sttText = e.results[0][0].transcript;
              }
            };
            u3SpeechRec.start();
          } catch (e) {}
        }

        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder) {
          try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            u3RecChunks = [];
            u3Recorder = new MediaRecorder(stream);
            u3Recorder.ondataavailable = (e) => {
              if (e.data && e.data.size > 0) u3RecChunks.push(e.data);
            };
            u3Recorder.onstop = () => {
              stream.getTracks().forEach(t => t.stop());
              let blobUrl = null;
              if (u3RecChunks.length > 0) {
                blobUrl = URL.createObjectURL(new Blob(u3RecChunks, { type: 'audio/webm' }));
              }
              finishOnce(blobUrl);
            };
            u3Recorder.start();
            u3AutoStopTimer = setTimeout(() => {
              if (u3Recorder && u3Recorder.state === 'recording') u3Recorder.stop();
            }, 5500);
            return;
          } catch (e) {
            // Mic denied or unavailable — fall through to manual fallback
          }
        }

        u3AutoStopTimer = setTimeout(() => finishOnce(null), 2200);
      });
    });

    stage.querySelectorAll('[data-u3-stop-rec]').forEach(btn => {
      btn.addEventListener('click', () => {
        const itemId = btn.getAttribute('data-u3-stop-rec');
        const item = r.fillItems.find(i => i.id === itemId);
        if (u3Recorder && u3Recorder.state === 'recording') {
          stopActiveU3Recording();
        } else if (item) {
          stopActiveU3Recording();
          evaluateFillSpeech(item, '', null);
        }
      });
    });

    stage.querySelectorAll('[data-u3-manual-item]').forEach(btn => {
      btn.addEventListener('click', () => {
        const itemId = btn.getAttribute('data-u3-manual-item');
        const wi = Number(btn.getAttribute('data-u3-manual-word'));
        const sp = ui.readingSpeakState[itemId];
        if (sp && sp.manualWords && sp.manualWords[wi]) {
          sp.manualWords[wi].ok = !sp.manualWords[wi].ok;
          renderUnit3Shell(rootContainer);
        }
      });
    });

    stage.querySelectorAll('[data-u3-confirm-read]').forEach(btn => {
      btn.addEventListener('click', () => {
        const itemId = btn.getAttribute('data-u3-confirm-read');
        const sp = ui.readingSpeakState[itemId];
        if (sp) {
          sp.manualWords = null;
          sp.statusMsg = '🎉 כל הכבוד! הקראתם את המשפט בקול!';
        }
        markItemDone(exam.id, 'reading', itemId);
        renderUnit3Shell(rootContainer);
      });
    });

    // Bind MCQ
    stage.querySelectorAll('[data-mcq-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const opt = btn.getAttribute('data-mcq-opt');
        ui.readingAnswers[r.mcq.id] = opt;
        ui.highlightedReadingLine = r.mcq.evidenceLine;
        if (opt === r.mcq.answer) {
          ui.readingChecked[r.mcq.id] = 'ok';
          markItemDone(exam.id, 'reading', r.mcq.id);
          hostApi.speakEnglish(`${r.mcq.prompt.replace(/…+/g, '')} ${opt}`);
        } else {
          ui.readingChecked[r.mcq.id] = 'err';
          flagForReview(exam.id, 'reading', r.mcq.id, `${exam.shortTitle}: ${r.mcq.prompt}`, 'הבנת הנקרא');
        }
        renderUnit3Shell(rootContainer);
      });
    });

    // Bind Yes/No
    stage.querySelectorAll('[data-yn-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-yn-id');
        const val = btn.getAttribute('data-yn-val');
        const item = r.yesNoItems.find(i => i.id === id);
        if (!item) return;
        ui.readingAnswers[id] = val;
        ui.highlightedReadingLine = item.evidenceLine;
        if (val === item.answer) {
          ui.readingChecked[id] = 'ok';
          markItemDone(exam.id, 'reading', id);
        } else {
          ui.readingChecked[id] = 'err';
          flagForReview(exam.id, 'reading', id, `${exam.shortTitle}: ${item.statement}`, 'Yes/No');
        }
        renderUnit3Shell(rootContainer);
      });
    });

    // Bind evidence hints
    stage.querySelectorAll('[data-hint-read]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-hint-read');
        const lineIdx = Number(btn.getAttribute('data-ev-line'));
        ui.readingHintOpen[id] = true;
        ui.highlightedReadingLine = lineIdx;
        renderUnit3Shell(rootContainer);
      });
    });

    bindNextStationFooter(stage, u3, rootContainer);
  }

  /* ==========================================================================
   * 3B. WORD BANK CLOZE STATION (Clue-Anchor Highlighting + Cross-Off Bank)
   * ========================================================================== */
  function highlightAnchor(text, anchor) {
    if (!anchor) return escapeHtml(text);
    const esc = escapeHtml(text);
    const escAnchor = escapeHtml(anchor);
    const idx = esc.toLowerCase().indexOf(escAnchor.toLowerCase());
    if (idx === -1) return esc;
    return `${esc.slice(0, idx)}<mark class="u3-anchor-hl">${esc.slice(idx, idx + escAnchor.length)}</mark>${esc.slice(idx + escAnchor.length)}`;
  }

  function renderClozeStation(stage, exam, u3, rootContainer) {
    const cloze = exam.cloze;
    // Pre-populate already mastered items if blank
    cloze.items.forEach(item => {
      if (u3.completedItems[item.id] && !ui.clozeAssignments[item.id]) {
        ui.clozeAssignments[item.id] = item.answer;
      }
    });

    const usedWords = new Set(Object.values(ui.clozeAssignments).filter(Boolean));

    const bankHtml = cloze.wordBank.map(w => {
      const isUsed = usedWords.has(w);
      const isSelected = ui.clozeSelectedWord === w;
      return `
        <button type="button" class="u3-bank-word ltr-text ${isSelected ? 'selected' : ''} ${isUsed ? 'used' : ''}" data-bank-word="${escapeHtml(w)}">
          <span>${escapeHtml(w)}</span>
          <span class="u3-bank-speak" data-speak-word="${escapeHtml(w)}" title="הקרא מילה">🔊</span>
        </button>
      `;
    }).join('');

    const itemsHtml = cloze.items.map((item, idx) => {
      const placed = ui.clozeAssignments[item.id] || '';
      const anchorOn = Boolean(ui.clozeAnchorOpen[item.id]);
      const beforeHtml = anchorOn ? highlightAnchor(item.before, item.anchorText) : escapeHtml(item.before);
      const afterHtml = anchorOn ? highlightAnchor(item.after, item.anchorText) : escapeHtml(item.after);

      let slotClass = '';
      if (ui.clozeChecked && placed) {
        slotClass = placed === item.answer ? 'ok' : 'err';
      } else if (u3.completedItems[item.id] && placed === item.answer) {
        slotClass = 'ok';
      }

      return `
        <div class="u3-q-row ${slotClass === 'ok' ? 'is-done' : ''}">
          <div class="u3-q-main">
            <span class="u3-q-letter">${String.fromCharCode(97 + idx)}.</span>
            <div class="ltr-inline-sentence">
              <span>${beforeHtml}</span>
              <button type="button" class="u3-cloze-slot ${placed ? 'filled' : ''} ${slotClass}" data-cloze-slot="${item.id}">
                ${placed ? escapeHtml(placed) : '_____'}
              </button>
              <span>${afterHtml}</span>
            </div>
          </div>
          <div class="u3-q-actions">
            <button type="button" class="btn btn-warning btn-sm" data-cloze-anchor="${item.id}">🔍 הדגש מילת עוגן</button>
            ${placed ? `<button type="button" class="btn btn-secondary btn-sm" data-cloze-clear="${item.id}">נקה</button>` : ''}
            ${slotClass === 'ok' ? '<span class="u3-ok-tag">✅ מדויק!</span>' : ''}
          </div>
          ${slotClass === 'err' ? `<div class="u3-inline-feedback err">לא מתאים למשפט הזה! לחצו על "🔍 הדגש מילת עוגן" כדי לגלות מה הרמז בתוך המשפט.</div>` : ''}
          ${anchorOn ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    stage.innerHTML = `
      <div class="practice-card">
        <div class="u3-station-header">
          <div>
            <h2>🧩 3B. השלמת משפטים ממחסן מילים — "צייד מילות הרמז"</h2>
            <p class="u3-muted-small">לחצו על מילה במחסן ואז על הקו הריק במשפט. מילה ששובצה נמחקת מהמחסן (כמו בעיפרון במבחן)!</p>
          </div>
        </div>

        <div class="u3-word-bank" role="group" aria-label="מחסן מילים">
          <div class="u3-bank-label">📦 מחסן המילים (בחרו מילה ← לחצו על הקו במשפט):</div>
          <div class="u3-bank-chips">${bankHtml}</div>
        </div>

        <div class="u3-list-stack">${itemsHtml}</div>

        <div class="u3-action-bar">
          <button type="button" class="btn btn-primary" id="u3-check-cloze">✅ בדוק את כל המשפטים</button>
          <button type="button" class="btn btn-secondary" id="u3-reset-cloze">🔄 אפס שיבוצים</button>
        </div>

        ${renderNextStationFooter('cloze', exam)}
      </div>
    `;

    // Speak word icon inside bank button
    stage.querySelectorAll('[data-speak-word]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        hostApi.speakEnglish(el.getAttribute('data-speak-word'));
      });
    });

    // Select word from bank
    stage.querySelectorAll('[data-bank-word]').forEach(btn => {
      btn.addEventListener('click', () => {
        const w = btn.getAttribute('data-bank-word');
        ui.clozeSelectedWord = ui.clozeSelectedWord === w ? null : w;
        hostApi.speakEnglish(w);
        renderUnit3Shell(rootContainer);
      });
    });

    // Place word into slot (or clear slot if no word selected)
    stage.querySelectorAll('[data-cloze-slot]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-cloze-slot');
        if (ui.clozeSelectedWord) {
          // If this word was used elsewhere, remove it from old slot so no duplicates
          Object.keys(ui.clozeAssignments).forEach(k => {
            if (ui.clozeAssignments[k] === ui.clozeSelectedWord) delete ui.clozeAssignments[k];
          });
          ui.clozeAssignments[id] = ui.clozeSelectedWord;
          ui.clozeSelectedWord = null;
          ui.clozeChecked = false;
        } else if (ui.clozeAssignments[id]) {
          delete ui.clozeAssignments[id];
          ui.clozeChecked = false;
        }
        renderUnit3Shell(rootContainer);
      });
    });

    stage.querySelectorAll('[data-cloze-clear]').forEach(btn => {
      btn.addEventListener('click', () => {
        delete ui.clozeAssignments[btn.getAttribute('data-cloze-clear')];
        ui.clozeChecked = false;
        renderUnit3Shell(rootContainer);
      });
    });

    stage.querySelectorAll('[data-cloze-anchor]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-cloze-anchor');
        ui.clozeAnchorOpen[id] = !ui.clozeAnchorOpen[id];
        renderUnit3Shell(rootContainer);
      });
    });

    const checkBtn = stage.querySelector('#u3-check-cloze');
    if (checkBtn) {
      checkBtn.addEventListener('click', () => {
        ui.clozeChecked = true;
        cloze.items.forEach(item => {
          const placed = ui.clozeAssignments[item.id];
          if (placed === item.answer) {
            markItemDone(exam.id, 'cloze', item.id);
          } else if (placed) {
            ui.clozeAnchorOpen[item.id] = true;
            flagForReview(exam.id, 'cloze', item.id, `${exam.shortTitle}: מחסן מילים (${item.answer})`, 'מחסן מילים');
          }
        });
        renderUnit3Shell(rootContainer);
      });
    }

    const resetBtn = stage.querySelector('#u3-reset-cloze');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        ui.clozeAssignments = {};
        ui.clozeSelectedWord = null;
        ui.clozeChecked = false;
        renderUnit3Shell(rootContainer);
      });
    }

    bindNextStationFooter(stage, u3, rootContainer);
  }

  /* ==========================================================================
   * 3C. MATCHING STATION (Action-Pair Collocations + Spoken Sentences)
   * ========================================================================== */
  function getShuffledMatchingRights(exam) {
    if (!ui.matchingRightOrder[exam.id]) {
      ui.matchingRightOrder[exam.id] = shuffleArray(exam.matching.items.map(i => i.right));
    }
    return ui.matchingRightOrder[exam.id];
  }

  function renderMatchingStation(stage, exam, u3, rootContainer) {
    const items = exam.matching.items;
    const rights = getShuffledMatchingRights(exam);

    // Sync mastered matches
    items.forEach(item => {
      if (u3.completedItems[item.id] && !ui.matchingPairs[item.id]) {
        ui.matchingPairs[item.id] = item.right;
      }
    });

    const matchedRights = new Set(Object.values(ui.matchingPairs));

    const leftHtml = items.map((item, idx) => {
      const matched = Boolean(ui.matchingPairs[item.id]);
      const isSelected = ui.matchingSelectedLeft === item.id;
      const numBadge = matched ? rights.indexOf(ui.matchingPairs[item.id]) + 1 : '';
      return `
        <div class="u3-match-left-wrap">
          <button type="button" class="u3-match-btn ltr-text ${isSelected ? 'selected' : ''} ${matched ? 'matched' : ''}" data-match-left="${item.id}">
            <span class="u3-match-idx">${String.fromCharCode(97 + idx)}.</span>
            <span>${escapeHtml(item.left)}</span>
            ${matched ? `<span class="u3-pair-pill">↔ ${numBadge} ✅</span>` : ''}
          </button>
          <button type="button" class="btn btn-warning btn-sm" data-match-hint="${item.id}" title="רמז לפועל">💡</button>
        </div>
        ${ui.matchingHintOpen[item.id] ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
      `;
    }).join('');

    const rightHtml = rights.map((rText, idx) => {
      const isMatched = matchedRights.has(rText);
      const isWrong = ui.matchingWrongPair && ui.matchingWrongPair.right === rText;
      return `
        <button type="button" class="u3-match-btn ltr-text ${isMatched ? 'matched' : ''} ${isWrong ? 'wrong' : ''}" data-match-right="${escapeHtml(rText)}" ${isMatched ? 'disabled' : ''}>
          <span class="u3-match-idx">${idx + 1}.</span>
          <span>${escapeHtml(rText)}</span>
        </button>
      `;
    }).join('');

    stage.innerHTML = `
      <div class="practice-card">
        <div class="u3-station-header">
          <div>
            <h2>🔗 3C. חיבור טור A לטור B — "פועל + חבר"</h2>
            <p class="u3-muted-small">לחצו על ביטוי בטור A ואז על ההמשך המתאים בטור B. בכל חיבור נכון האפליקציה תקריא את המשפט השלם!</p>
          </div>
        </div>

        ${ui.matchingWrongPair ? `<div class="u3-inline-feedback err" style="margin-bottom:10px;">❌ החיבור הזה לא הגיוני יחד. נסו לחשוב מה הפועל בטור A עושה (או לחצו על 💡)!</div>` : ''}

        <div class="u3-match-grid">
          <div class="u3-match-col">
            <div class="u3-col-title">טור A (התחלה / פועל)</div>
            ${leftHtml}
          </div>
          <div class="u3-match-col">
            <div class="u3-col-title">טור B (המשך המשפט)</div>
            ${rightHtml}
          </div>
        </div>

        ${renderNextStationFooter('matching', exam)}
      </div>
    `;

    stage.querySelectorAll('[data-match-left]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-match-left');
        if (ui.matchingPairs[id]) return;
        ui.matchingSelectedLeft = id;
        ui.matchingWrongPair = null;
        const it = items.find(i => i.id === id);
        if (it) hostApi.speakEnglish(it.left);
        renderUnit3Shell(rootContainer);
      });
    });

    stage.querySelectorAll('[data-match-right]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!ui.matchingSelectedLeft) return;
        const rText = btn.getAttribute('data-match-right');
        const leftItem = items.find(i => i.id === ui.matchingSelectedLeft);
        if (!leftItem) return;

        if (leftItem.right === rText) {
          ui.matchingPairs[leftItem.id] = rText;
          ui.matchingSelectedLeft = null;
          ui.matchingWrongPair = null;
          markItemDone(exam.id, 'matching', leftItem.id);
          hostApi.speakEnglish(`${leftItem.left} ${rText}`);
        } else {
          ui.matchingWrongPair = { leftId: leftItem.id, right: rText };
          ui.matchingHintOpen[leftItem.id] = true;
          flagForReview(exam.id, 'matching', leftItem.id, `${exam.shortTitle}: ${leftItem.left} → ${leftItem.right}`, 'חיבור משפטים');
        }
        renderUnit3Shell(rootContainer);
      });
    });

    stage.querySelectorAll('[data-match-hint]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-match-hint');
        ui.matchingHintOpen[id] = !ui.matchingHintOpen[id];
        renderUnit3Shell(rootContainer);
      });
    });

    bindNextStationFooter(stage, u3, rootContainer);
  }

  /* ==========================================================================
   * 3D. PRONOUNS STATION (3-Question Decision Guide + Hebrew-Trap Feedback)
   * ========================================================================== */
  function renderPronounsStation(stage, exam, u3, rootContainer) {
    const p = exam.pronouns;

    const itemsHtml = p.items.map((item, idx) => {
      const done = Boolean(u3.completedItems[item.id]);
      const chosen = ui.pronounAnswers[item.id] || (done ? item.answer : '');
      const fb = ui.pronounFeedback[item.id];
      const hintOpen = Boolean(ui.pronounHintOpen[item.id]);

      const chipsHtml = p.bank.map(pr => {
        const capPr = pr.charAt(0).toUpperCase() + pr.slice(1);
        const isPicked = chosen.toLowerCase() === pr.toLowerCase();
        const isCorrect = pr.toLowerCase() === item.answer.toLowerCase();
        let cls = '';
        if (isPicked) cls = isCorrect ? 'correct' : 'wrong';
        return `<button type="button" class="u3-pronoun-chip ltr-text ${cls}" data-pr-id="${item.id}" data-pr-val="${capPr}">${capPr}</button>`;
      }).join('');

      return `
        <div class="u3-q-row ${done ? 'is-done' : ''}">
          <div class="u3-q-main">
            <span class="u3-q-letter">${String.fromCharCode(97 + idx)}.</span>
            <div class="ltr-inline-sentence">
              <span>${escapeHtml(item.lead)}</span>
              <span class="u3-pronoun-blank ${done ? 'ok' : ''}">${done ? item.answer : (chosen || '___')}</span>
              <span>${escapeHtml(item.after)}</span>
            </div>
          </div>
          <div class="u3-pronoun-row">
            ${chipsHtml}
            <button type="button" class="btn btn-warning btn-sm" data-pr-hint="${item.id}">💡 רמז</button>
          </div>
          ${fb && fb.type === 'err' ? `<div class="u3-inline-feedback err">${fb.msg}</div>` : ''}
          ${done ? `<div class="u3-inline-feedback ok">✅ מצוין! <strong>${item.ruleTag}</strong> (${escapeHtml(item.subjectHighlight)} ← ${item.answer})</div>` : ''}
          ${hintOpen && !done ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    stage.innerHTML = `
      <div class="practice-card">
        <div class="u3-station-header">
          <div>
            <h2>👤 3D. שמות גוף (Pronouns) — מפת 3 השאלות</h2>
            <p class="u3-muted-small">לפני שבוחרים שם גוף, שואלים 3 שאלות קצרות כדי לא ליפול במלכודות של העברית:</p>
          </div>
        </div>

        <div class="u3-rule-grid">
          <div class="u3-rule-box blue">
            <strong>1. רבים (2 ומעלה)?</strong>
            <div>האם <b>I (אני)</b> בקבוצה?</div>
            <div>✅ כן (X and I) ← <b>We</b></div>
            <div>❌ לא (X and Y) ← <b>They</b></div>
          </div>
          <div class="u3-rule-box purple">
            <strong>2. חיה או חפץ אחד?</strong>
            <div>כלב, חתול, דג, שולחן:</div>
            <div>באנגלית תמיד <b>It</b>!</div>
            <div>(גם אם בעברית זה "הוא/היא")</div>
          </div>
          <div class="u3-rule-box green">
            <strong>3. בן או בת אחד?</strong>
            <div>בן (father, Ron) ← <b>He</b></div>
            <div>בת (mother, Sara) ← <b>She</b></div>
            <div>⚠️ לא להתבלבל מהמילה <b>my</b>!</div>
          </div>
        </div>

        <div class="u3-list-stack">${itemsHtml}</div>

        ${renderNextStationFooter('pronouns', exam)}
      </div>
    `;

    stage.querySelectorAll('[data-pr-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-pr-id');
        const val = btn.getAttribute('data-pr-val');
        const item = p.items.find(i => i.id === id);
        if (!item) return;

        ui.pronounAnswers[id] = val;
        if (val.toLowerCase() === item.answer.toLowerCase()) {
          ui.pronounFeedback[id] = { type: 'ok' };
          markItemDone(exam.id, 'pronouns', id);
          hostApi.speakEnglish(`${item.lead} ${item.answer} ${item.after}`);
        } else {
          const trapMsg = (item.trapFeedback && item.trapFeedback[val.toLowerCase()]) ||
            `לא מדויק — בדקו על מי מדברים (${item.subjectHighlight}) לפי מפת 3 השאלות למעלה!`;
          ui.pronounFeedback[id] = { type: 'err', msg: trapMsg };
          flagForReview(exam.id, 'pronouns', id, `${exam.shortTitle}: שמות גוף (${item.subjectHighlight} → ${item.answer})`, 'שמות גוף');
        }
        renderUnit3Shell(rootContainer);
      });
    });

    stage.querySelectorAll('[data-pr-hint]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-pr-hint');
        ui.pronounHintOpen[id] = !ui.pronounHintOpen[id];
        renderUnit3Shell(rootContainer);
      });
    });

    bindNextStationFooter(stage, u3, rootContainer);
  }

  /* ==========================================================================
   * 3E. PICTURE DESCRIPTION — LEGO BUILDER (SEPARATE 4-BLOCK MODE)
   * ========================================================================== */
  function renderPictureLegoStation(stage, exam, u3, rootContainer) {
    const pic = exam.picture;
    const svg = UNIT3_SVG_SCENES[pic.sceneKey] || '';

    const tasksHtml = pic.tasks.map((task, idx) => {
      const done = Boolean(u3.completedLego[task.id]);
      if (!ui.legoState[task.id]) {
        ui.legoState[task.id] = {
          starter: done ? task.expectedStarter : '',
          article: done ? task.expectedArticle : '',
          object: done ? task.expectedObject : '',
          prep: done ? task.expectedPrep : '',
          place: done ? task.expectedPlace : '',
          feedback: null,
          ok: done
        };
      }
      const st = ui.legoState[task.id];

      const buildPreview = () => {
        const parts = [];
        if (st.starter) parts.push(st.starter);
        if (st.article && !st.article.startsWith('—')) parts.push(st.article);
        if (st.object) parts.push(st.object);
        if (st.prep) parts.push(st.prep);
        if (st.place) parts.push(st.place);
        return parts.length ? `${parts.join(' ')}.` : 'לחצו על 5 הבלוקים הצבעוניים כדי לבנות משפט...';
      };

      const renderBlockGroup = (slotKey, title, colorCls, opts) => `
        <div class="u3-lego-group ${colorCls}">
          <div class="u3-lego-label">${title}</div>
          <div class="u3-lego-pills">
            ${opts.map(opt => `
              <button type="button" class="u3-lego-pill ltr-text ${st[slotKey] === opt ? 'selected' : ''}"
                data-lego-task="${task.id}" data-lego-slot="${slotKey}" data-lego-val="${escapeHtml(opt)}">
                ${escapeHtml(opt)}
              </button>
            `).join('')}
          </div>
        </div>
      `;

      return `
        <div class="u3-lego-card ${done ? 'is-done' : ''}">
          <div class="u3-lego-head">
            <span class="u3-q-letter">${String.fromCharCode(97 + idx)}.</span>
            <span>${task.promptHe.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}</span>
            ${done ? '<span class="u3-ok-tag">✅ בנוי מושלם!</span>' : ''}
          </div>

          <div class="u3-lego-grid">
            ${renderBlockGroup('starter', '1. פתיחה (יחיד/רבים)', 'b-blue', task.legoOptions.starters)}
            ${renderBlockGroup('article', '2. a / an / כמות', 'b-purple', task.legoOptions.articles)}
            ${renderBlockGroup('object', '3. מה בתמונה?', 'b-green', task.legoOptions.objects)}
            ${renderBlockGroup('prep', '4. מילת יחס', 'b-orange', task.legoOptions.preps)}
            ${renderBlockGroup('place', '5. איפה?', 'b-teal', task.legoOptions.places)}
          </div>

          <div class="u3-lego-preview-bar">
            <div class="u3-lego-preview ltr-text">${escapeHtml(buildPreview())}</div>
            <div class="u3-q-actions">
              <button type="button" class="btn btn-primary btn-sm" data-lego-check="${task.id}">✅ בדוק משפט</button>
              <button type="button" class="btn btn-secondary btn-sm" data-lego-speak="${task.id}">🔊</button>
            </div>
          </div>

          ${st.feedback ? `<div class="u3-inline-feedback ${st.ok ? 'ok' : 'err'}">${st.feedback}</div>` : ''}
        </div>
      `;
    }).join('');

    stage.innerHTML = `
      <div class="practice-card">
        <div class="u3-station-header">
          <div>
            <h2>🧱 3E. תיאור תמונה — מצב לגו (בניית נוסחת המשפט)</h2>
            <p class="u3-muted-small">כאן מתרגלים את 5 חלקי המשפט בצבעים: <b>There is/are</b> ← <b>a/an</b> ← <b>מה?</b> ← <b>מילת יחס</b> ← <b>איפה?</b>. בתחנה הבאה (3F) תכתבו את המשפטים בעצמכם!</p>
          </div>
        </div>

        <div class="u3-scene-frame">
          ${svg}
          <div class="u3-scene-bank">
            <strong>מחסן המילים:</strong>
            <span class="ltr-text">${pic.wordBank.join(' • ')}</span>
          </div>
        </div>

        <div class="u3-list-stack">${tasksHtml}</div>

        ${renderNextStationFooter('picture-lego', exam)}
      </div>
    `;

    stage.querySelectorAll('[data-lego-task]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tid = btn.getAttribute('data-lego-task');
        const slot = btn.getAttribute('data-lego-slot');
        const val = btn.getAttribute('data-lego-val');
        if (!ui.legoState[tid]) return;
        ui.legoState[tid][slot] = val;
        ui.legoState[tid].feedback = null;
        renderUnit3Shell(rootContainer);
      });
    });

    stage.querySelectorAll('[data-lego-speak]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tid = btn.getAttribute('data-lego-speak');
        const st = ui.legoState[tid];
        if (!st) return;
        const sentence = [st.starter, st.article && !st.article.startsWith('—') ? st.article : '', st.object, st.prep, st.place]
          .filter(Boolean).join(' ');
        if (sentence) hostApi.speakEnglish(sentence);
      });
    });

    stage.querySelectorAll('[data-lego-check]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tid = btn.getAttribute('data-lego-check');
        const task = pic.tasks.find(t => t.id === tid);
        const st = ui.legoState[tid];
        if (!task || !st) return;

        const errs = [];
        const isPlural = task.expectedStarter === 'There are';

        if (!st.starter || !st.article || !st.object || !st.prep || !st.place) {
          errs.push('בחרו בלוק אחד מכל 5 הצבעים לפני הבדיקה!');
        } else {
          if (st.starter !== task.expectedStarter) {
            errs.push(isPlural
              ? `<b>${task.expectedObject}</b> זה רבים! לרבים חייבים להתחיל ב-<b>There are</b>.`
              : `<b>${task.expectedObject}</b> זה יחיד אחד! ליחיד חייבים להתחיל ב-<b>There is</b>.`);
          }
          if (st.object !== task.expectedObject) {
            errs.push(`במשימה הזו ביקשנו לתאר את <b>${task.expectedObject}</b>.`);
          }
          if (!isPlural && st.article !== task.expectedArticle) {
            errs.push(task.expectedArticle === 'an'
              ? `שימו לב! <b>${task.expectedObject}</b> מתחיל באות ניקוד (a/e/i/o/u), לכן חייבים <b>an</b> (ולא a)!`
              : `לפני יחיד (<b>${task.expectedObject}</b>) שמים <b>a</b>!`);
          } else if (isPlural && (st.article === 'a' || st.article === 'an')) {
            errs.push(`ברבים (<b>${task.expectedObject}</b>) אף פעם לא שמים a או an! בחרו "— (ללא)" או מספר.`);
          }
          const okPreps = task.acceptPreps || [task.expectedPrep];
          if (!okPreps.includes(st.prep)) {
            errs.push(`הסתכלו שוב בתמונה — מילת היחס המתאימה היא <b>${task.expectedPrep}</b>.`);
          }
          if (st.place !== task.expectedPlace) {
            errs.push(`המיקום הנכון בתמונה הוא <b>${task.expectedPlace}</b>.`);
          }
        }

        if (errs.length === 0) {
          st.ok = true;
          const full = [st.starter, !st.article.startsWith('—') ? st.article : '', st.object, st.prep, st.place].filter(Boolean).join(' ') + '.';
          st.feedback = `✅ מושלם! המשפט שבניתם: <strong class="ltr-text">${escapeHtml(full)}</strong>`;
          markItemDone(exam.id, 'picture-lego', task.id, 'lego');
          hostApi.speakEnglish(full);
        } else {
          st.ok = false;
          st.feedback = errs.join('<br>');
          flagForReview(exam.id, 'picture-lego', task.id, `${exam.shortTitle}: תמונה לגו (${task.modelAnswer})`, 'לגו משפטים');
        }
        renderUnit3Shell(rootContainer);
      });
    });

    bindNextStationFooter(stage, u3, rootContainer);
  }

  /* ==========================================================================
   * 3F. PICTURE DESCRIPTION — FREE WRITING (SEPARATE EXAM-STYLE WRITER)
   * ========================================================================== */
  function renderPictureWriteStation(stage, exam, u3, rootContainer) {
    const pic = exam.picture;
    const svg = UNIT3_SVG_SCENES[pic.sceneKey] || '';

    const tasksHtml = pic.tasks.map((task, idx) => {
      const done = Boolean(u3.completedWrite[task.id]);
      if (!ui.writeState[task.id]) {
        ui.writeState[task.id] = {
          text: done ? task.modelAnswer : '',
          hintLevel: 0,
          result: done ? { ok: true, praise: ['נכתב בהצלחה!'], issues: [] } : null
        };
      }
      const st = ui.writeState[task.id];

      const skeleton = task.expectedStarter === 'There are'
        ? `${task.expectedStarter} ___ ${task.expectedPrep} the ___.`
        : `${task.expectedStarter} ${task.expectedArticle} ___ ${task.expectedPrep} the ___.`;

      return `
        <div class="u3-write-card ${done ? 'is-done' : ''}">
          <div class="u3-lego-head">
            <span class="u3-q-letter">${String.fromCharCode(97 + idx)}.</span>
            <span>${task.promptHe.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}</span>
            ${done ? '<span class="u3-ok-tag">✅ משפט מלא ותקין!</span>' : ''}
          </div>

          <div class="u3-write-input-row">
            <input type="text" class="u3-write-input ltr-text ${st.result ? (st.result.ok ? 'ok' : 'err') : ''}"
              data-write-id="${task.id}" value="${escapeHtml(st.text)}"
              placeholder="Write a full sentence: There is / There are ..." autocomplete="off" spellcheck="false" />
            <button type="button" class="btn btn-primary btn-sm" data-write-check="${task.id}">בדוק כתיבה</button>
            <button type="button" class="btn btn-warning btn-sm" data-write-hint="${task.id}">💡 רמז</button>
          </div>

          ${st.hintLevel === 1 ? `<div class="u3-inline-feedback hint">💡 שלד המשפט: <strong class="ltr-text">${escapeHtml(skeleton)}</strong> — ${task.hint}</div>` : ''}
          ${st.hintLevel >= 2 ? `<div class="u3-inline-feedback hint">💡 דוגמה למשפט מלא: <strong class="ltr-text">${escapeHtml(task.modelAnswer)}</strong> (נסו להקליד בעצמכם!)</div>` : ''}

          ${st.result && st.result.ok ? `<div class="u3-inline-feedback ok">✅ אלופים! ${st.result.praise.join(' · ')}</div>` : ''}
          ${st.result && !st.result.ok ? `
            <div class="u3-inline-feedback err">
              ${st.result.praise.length ? `<div style="color:#15803d;margin-bottom:4px;">👍 מה שכן היה טוב: ${st.result.praise.join(' · ')}</div>` : ''}
              ${st.result.issues.map(iss => `<div>⚠️ ${iss.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}</div>`).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    stage.innerHTML = `
      <div class="practice-card">
        <div class="u3-station-header">
          <div>
            <h2>✍️ 3F. תיאור תמונה — כתיבה חופשית (כמו במבחן האמיתי!)</h2>
            <p class="u3-muted-small">הקלידו כל משפט במלואו. הבודק החכם בודק שפתחתם ב-<b>There is / There are</b>, הוספתם <b>a / an</b>, השתמשתם במילת יחס נכונה והעתקתם נכון ממחסן המילים!</p>
          </div>
        </div>

        <div class="u3-exam-checklist">
          <span>✔️ 2 משפטים עם <b>There is</b></span>
          <span>✔️ 2 משפטים עם <b>There are</b></span>
          <span>✔️ מילות יחס: <b class="ltr-text">in, on, under, next to, near</b></span>
          <span>✔️ שימוש ב-<b class="ltr-text">a / an</b> ביחיד</span>
        </div>

        <div class="u3-scene-frame">
          ${svg}
          <div class="u3-scene-bank">
            <strong>📦 מחסן מילים להעתקה (לחצו על מילה להשמעה):</strong>
            <div class="u3-copy-bank">
              ${pic.wordBank.map(w => {
                const cleanW = w.split(' ')[0];
                return `<button type="button" class="u3-copy-chip ltr-text" data-speak-bank="${escapeHtml(cleanW)}">${escapeHtml(w)}</button>`;
              }).join('')}
            </div>
          </div>
        </div>

        <div class="u3-list-stack">${tasksHtml}</div>

        ${renderNextStationFooter('picture-write', exam)}
      </div>
    `;

    stage.querySelectorAll('[data-speak-bank]').forEach(btn => {
      btn.addEventListener('click', () => hostApi.speakEnglish(btn.getAttribute('data-speak-bank')));
    });

    const runWriteCheck = (tid) => {
      const task = pic.tasks.find(t => t.id === tid);
      const st = ui.writeState[tid];
      if (!task || !st) return;
      const inp = stage.querySelector(`[data-write-id="${tid}"]`);
      if (inp) st.text = inp.value;
      const res = validatePictureSentence(st.text, task);
      st.result = res;
      if (res.ok) {
        markItemDone(exam.id, 'picture-write', tid, 'write');
        hostApi.speakEnglish(st.text);
      } else {
        flagForReview(exam.id, 'picture-write', tid, `${exam.shortTitle}: כתיבת משפט (${task.modelAnswer})`, 'כתיבת תיאור תמונה');
      }
      renderUnit3Shell(rootContainer);
    };

    stage.querySelectorAll('[data-write-id]').forEach(inp => {
      inp.addEventListener('input', () => {
        const tid = inp.getAttribute('data-write-id');
        if (ui.writeState[tid]) ui.writeState[tid].text = inp.value;
      });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          runWriteCheck(inp.getAttribute('data-write-id'));
        }
      });
    });

    stage.querySelectorAll('[data-write-check]').forEach(btn => {
      btn.addEventListener('click', () => runWriteCheck(btn.getAttribute('data-write-check')));
    });

    stage.querySelectorAll('[data-write-hint]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tid = btn.getAttribute('data-write-hint');
        if (ui.writeState[tid]) {
          ui.writeState[tid].hintLevel = Math.min(2, (ui.writeState[tid].hintLevel || 0) + 1);
          renderUnit3Shell(rootContainer);
        }
      });
    });

    bindNextStationFooter(stage, u3, rootContainer);
  }

  /* ==========================================================================
   * 3G. TRANSLATION STATION (Chunk Builder + Intentional Hebrew-Trap Alerts)
   * ========================================================================== */
  function ensureTransState(item, done) {
    if (!ui.transState[item.id]) {
      const allTiles = [
        ...item.correctChunks.map((t, i) => ({ id: `c${i}`, text: t, isTrap: false })),
        ...item.distractors.map((d, i) => ({ id: `d${i}`, text: d.text, isTrap: true, trapNote: d.trapNote }))
      ];
      ui.transState[item.id] = {
        chosen: done ? item.correctChunks.map((t, i) => ({ id: `c${i}`, text: t })) : [],
        pool: shuffleArray(allTiles),
        trapMsg: null,
        ok: done,
        hintOpen: false
      };
    }
    return ui.transState[item.id];
  }

  function renderTranslationStation(stage, exam, u3, rootContainer) {
    const items = exam.translation.items;

    const itemsHtml = items.map((item, idx) => {
      const done = Boolean(u3.completedItems[item.id]);
      const st = ensureTransState(item, done);
      const chosenIds = new Set(st.chosen.map(c => c.id));

      return `
        <div class="u3-trans-card ${done ? 'is-done' : ''}">
          <div class="u3-trans-head">
            <div class="u3-trans-en">
              <span class="u3-q-letter">${String.fromCharCode(97 + idx)}.</span>
              <span class="ltr-text">${escapeHtml(item.en)}</span>
              <button type="button" class="u3-line-speak" data-speak-trans="${escapeHtml(item.en)}" title="הקרא משפט">🔊</button>
            </div>
            <div class="u3-q-actions">
              <button type="button" class="btn btn-warning btn-sm" data-trans-hint="${item.id}">💡 רמז</button>
              <button type="button" class="btn btn-secondary btn-sm" data-trans-clear="${item.id}">נקה</button>
            </div>
          </div>

          <div class="u3-trans-answer-bar ${st.ok ? 'ok' : ''}">
            ${st.chosen.length
              ? st.chosen.map(c => `<button type="button" class="u3-he-tile chosen" data-trans-remove="${item.id}" data-tile-id="${c.id}">${escapeHtml(c.text)}</button>`).join('')
              : '<span class="u3-placeholder-he">לחצו על אריחי העברית למטה לפי הסדר כדי להרכיב את התרגום...</span>'
            }
          </div>

          <div class="u3-trans-pool">
            ${st.pool.map(tile => `
              <button type="button" class="u3-he-tile ${chosenIds.has(tile.id) ? 'used' : ''}"
                data-trans-pick="${item.id}" data-tile-id="${tile.id}" ${chosenIds.has(tile.id) || st.ok ? 'disabled' : ''}>
                ${escapeHtml(tile.text)}
              </button>
            `).join('')}
          </div>

          ${st.trapMsg ? `<div class="u3-inline-feedback err">🚨 ${st.trapMsg}</div>` : ''}
          ${st.ok ? `<div class="u3-inline-feedback ok">✅ תרגום מצוין! "${item.correctChunks.join(' ')}"</div>` : ''}
          ${st.hintOpen && !st.ok ? `<div class="u3-inline-feedback hint">💡 ${item.hint}</div>` : ''}
        </div>
      `;
    }).join('');

    stage.innerHTML = `
      <div class="practice-card">
        <div class="u3-station-header">
          <div>
            <h2>🔄 3G. תרגום מאנגלית לעברית — זהירות ממלכודות!</h2>
            <p class="u3-muted-small">הרכיבו את התרגום הנכון מהאריחים. שימו לב: חלק מהאריחים הם <b>מלכודות תרגום נפוצות</b> (כמו "על שישי" במקום "ביום שישי") — נסו לא ליפול בהן!</p>
          </div>
        </div>

        <div class="u3-list-stack">${itemsHtml}</div>

        ${renderNextStationFooter('translation', exam)}
      </div>
    `;

    stage.querySelectorAll('[data-speak-trans]').forEach(btn => {
      btn.addEventListener('click', () => hostApi.speakEnglish(btn.getAttribute('data-speak-trans')));
    });

    stage.querySelectorAll('[data-trans-pick]').forEach(btn => {
      btn.addEventListener('click', () => {
        const itemId = btn.getAttribute('data-trans-pick');
        const tileId = btn.getAttribute('data-tile-id');
        const item = items.find(i => i.id === itemId);
        if (!item) return;
        const st = ensureTransState(item, Boolean(u3.completedItems[itemId]));
        const tile = st.pool.find(t => t.id === tileId);
        if (!tile) return;

        if (tile.isTrap) {
          st.trapMsg = tile.trapNote;
          flagForReview(exam.id, 'translation', itemId, `${exam.shortTitle}: תרגום (${item.en})`, 'מלכודת תרגום');
          renderUnit3Shell(rootContainer);
          return;
        }

        // Check order against expected next chunk
        const nextExpected = item.correctChunks[st.chosen.length];
        if (tile.text !== nextExpected) {
          st.trapMsg = 'המילה הזו נכונה, אבל היא מגיעה בהמשך המשפט — נסו לבחור את החלק שמתחיל את המשפט!';
          renderUnit3Shell(rootContainer);
          return;
        }

        st.trapMsg = null;
        st.chosen.push({ id: tile.id, text: tile.text });
        if (st.chosen.length === item.correctChunks.length) {
          st.ok = true;
          markItemDone(exam.id, 'translation', itemId);
          hostApi.speakEnglish(item.en);
        }
        renderUnit3Shell(rootContainer);
      });
    });

    stage.querySelectorAll('[data-trans-remove]').forEach(btn => {
      btn.addEventListener('click', () => {
        const itemId = btn.getAttribute('data-trans-remove');
        const tileId = btn.getAttribute('data-tile-id');
        const st = ui.transState[itemId];
        if (!st || st.ok) return;
        st.chosen = st.chosen.filter(c => c.id !== tileId);
        st.trapMsg = null;
        renderUnit3Shell(rootContainer);
      });
    });

    stage.querySelectorAll('[data-trans-clear]').forEach(btn => {
      btn.addEventListener('click', () => {
        const itemId = btn.getAttribute('data-trans-clear');
        const st = ui.transState[itemId];
        if (!st) return;
        st.chosen = [];
        st.trapMsg = null;
        st.ok = false;
        renderUnit3Shell(rootContainer);
      });
    });

    stage.querySelectorAll('[data-trans-hint]').forEach(btn => {
      btn.addEventListener('click', () => {
        const itemId = btn.getAttribute('data-trans-hint');
        if (ui.transState[itemId]) {
          ui.transState[itemId].hintOpen = !ui.transState[itemId].hintOpen;
          renderUnit3Shell(rootContainer);
        }
      });
    });

    bindNextStationFooter(stage, u3, rootContainer);
  }

  /* ==========================================================================
   * FULL EXAM SIMULATION (NO HINTS! 100 POINTS, 4 PARTS — MATCHES ACTIVE EXAM)
   * ========================================================================== */
  function createFreshExamSim(exam) {
    const transPools = {};
    exam.translation.items.forEach(item => {
      transPools[item.id] = shuffleArray([
        ...item.correctChunks.map((t, i) => ({ id: `c${i}`, text: t })),
        ...item.distractors.map((d, i) => ({ id: `d${i}`, text: d.text }))
      ]);
    });
    return {
      examId: exam.id,
      startedAt: Date.now(),
      submitted: false,
      matchingRights: shuffleArray(exam.matching.items.map(i => i.right)),
      transPools,
      answers: {
        fill: {},       // { id: text }
        mcq: '',
        yesNo: {},      // { id: 'yes'|'no' }
        cloze: {},      // { id: word }
        matching: {},   // { id: rightText }
        pronouns: {},   // { id: pronoun }
        picture: {},    // { id: fullSentence }
        translation: {} // { id: [{id, text}] }
      },
      report: null
    };
  }

  function gradeExamSim(exam, sim) {
    let partA = 0, partAMax = 0;
    let partB = 0, partBMax = 0;
    let partC = 0, partCMax = 0;
    let partD = 0, partDMax = 0;
    const details = { fill: {}, mcq: null, yesNo: {}, cloze: {}, matching: {}, pronouns: {}, picture: {}, translation: {} };
    const weakStations = new Set();

    // Part A: Reading
    exam.reading.fillItems.forEach(item => {
      partAMax += item.points;
      const ans = normalizeSimple(sim.answers.fill[item.id]);
      const ok = item.answers.some(a => normalizeSimple(a) === ans);
      details.fill[item.id] = { ok, earned: ok ? item.points : 0 };
      if (ok) partA += item.points;
      else {
        weakStations.add('reading');
        flagForReview(exam.id, 'reading', item.id, `${exam.shortTitle} (מבחן): ${item.before} ___`, 'טעות במבחן');
      }
    });

    partAMax += exam.reading.mcq.points;
    const mcqOk = sim.answers.mcq === exam.reading.mcq.answer;
    details.mcq = { ok: mcqOk, earned: mcqOk ? exam.reading.mcq.points : 0 };
    if (mcqOk) partA += exam.reading.mcq.points;
    else {
      weakStations.add('reading');
      flagForReview(exam.id, 'reading', exam.reading.mcq.id, `${exam.shortTitle} (מבחן): ${exam.reading.mcq.prompt}`, 'טעות במבחן');
    }

    exam.reading.yesNoItems.forEach(item => {
      partAMax += item.points;
      const ok = sim.answers.yesNo[item.id] === item.answer;
      details.yesNo[item.id] = { ok, earned: ok ? item.points : 0 };
      if (ok) partA += item.points;
      else {
        weakStations.add('reading');
        flagForReview(exam.id, 'reading', item.id, `${exam.shortTitle} (מבחן): ${item.statement}`, 'טעות במבחן');
      }
    });

    // Part B: Vocabulary (Cloze + Matching)
    exam.cloze.items.forEach(item => {
      partBMax += item.points;
      const ok = sim.answers.cloze[item.id] === item.answer;
      details.cloze[item.id] = { ok, earned: ok ? item.points : 0 };
      if (ok) partB += item.points;
      else {
        weakStations.add('cloze');
        flagForReview(exam.id, 'cloze', item.id, `${exam.shortTitle} (מבחן): מחסן מילים (${item.answer})`, 'טעות במבחן');
      }
    });

    exam.matching.items.forEach(item => {
      partBMax += item.points;
      const ok = sim.answers.matching[item.id] === item.right;
      details.matching[item.id] = { ok, earned: ok ? item.points : 0 };
      if (ok) partB += item.points;
      else {
        weakStations.add('matching');
        flagForReview(exam.id, 'matching', item.id, `${exam.shortTitle} (מבחן): ${item.left} → ${item.right}`, 'טעות במבחן');
      }
    });

    // Part C: Grammar (Pronouns + Picture Description)
    exam.pronouns.items.forEach(item => {
      partCMax += item.points;
      const ans = (sim.answers.pronouns[item.id] || '').toLowerCase();
      const ok = ans === item.answer.toLowerCase();
      details.pronouns[item.id] = { ok, earned: ok ? item.points : 0 };
      if (ok) partC += item.points;
      else {
        weakStations.add('pronouns');
        flagForReview(exam.id, 'pronouns', item.id, `${exam.shortTitle} (מבחן): שמות גוף (${item.answer})`, 'טעות במבחן');
      }
    });

    exam.picture.tasks.forEach(task => {
      partCMax += task.points;
      const res = validatePictureSentence(sim.answers.picture[task.id] || '', task);
      details.picture[task.id] = res;
      partC += res.points;
      if (!res.ok) {
        weakStations.add('picture-write');
        flagForReview(exam.id, 'picture-write', task.id, `${exam.shortTitle} (מבחן): תיאור תמונה (${task.modelAnswer})`, 'טעות במבחן');
      }
    });

    // Part D: Translation
    exam.translation.items.forEach(item => {
      partDMax += item.points;
      const chosen = (sim.answers.translation[item.id] || []).map(c => c.text);
      const ok = chosen.length === item.correctChunks.length &&
        chosen.every((t, i) => t === item.correctChunks[i]);
      details.translation[item.id] = { ok, earned: ok ? item.points : 0 };
      if (ok) partD += item.points;
      else {
        weakStations.add('translation');
        flagForReview(exam.id, 'translation', item.id, `${exam.shortTitle} (מבחן): תרגום (${item.en})`, 'טעות במבחן');
      }
    });

    const totalScore = partA + partB + partC + partD;
    const totalMax = partAMax + partBMax + partCMax + partDMax;
    const normalized100 = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;

    return {
      totalScore: normalized100,
      parts: {
        A: { score: partA, max: partAMax, label: "חלק א' — הבנת הנקרא" },
        B: { score: partB, max: partBMax, label: "חלק ב' — אוצר מילים" },
        C: { score: partC, max: partCMax, label: "חלק ג' — דקדוק" },
        D: { score: partD, max: partDMax, label: "חלק ד' — תרגום" }
      },
      details,
      weakStations: [...weakStations]
    };
  }

  function renderExamSimStation(stage, exam, u3, rootContainer) {
    if (!ui.examSim || ui.examSim.examId !== exam.id) {
      ui.examSim = createFreshExamSim(exam);
    }
    const sim = ui.examSim;
    const locked = sim.submitted;
    const rep = sim.report;

    // Report card banner when submitted
    let reportBannerHtml = '';
    if (locked && rep) {
      const gradeMood = rep.totalScore >= 90 ? '🏆 מצוין! מוכנות מושלמת למבחן!'
        : rep.totalScore >= 75 ? '🌟 כל הכבוד! עוד חיזוק קטן ותגיעו ל-100!'
        : '💪 התחלה טובה! בואו נתמקד בתחנות שבהן ירדו נקודות וננסה שוב!';

      const weakBtns = rep.weakStations.map(stId => {
        const stMeta = STATIONS.find(s => s.id === stId);
        return stMeta ? `<button type="button" class="btn btn-warning btn-sm" data-jump-station="${stId}">חזרו לתרגל: ${stMeta.short}</button>` : '';
      }).join('');

      reportBannerHtml = `
        <div class="u3-report-card ${rep.totalScore >= 85 ? 'great' : rep.totalScore >= 65 ? 'mid' : 'low'}">
          <div class="u3-report-top">
            <div>
              <div class="u3-report-title">${gradeMood}</div>
              <div class="u3-muted-small">הציון שלך ב-${exam.title} (כל הטעויות נשמרו אוטומטית בתור החיזוק):</div>
            </div>
            <div class="u3-report-score">${rep.totalScore}<span>/100</span></div>
          </div>
          <div class="u3-report-parts">
            ${Object.values(rep.parts).map(pt => {
              const pPct = pt.max ? Math.round((pt.score / pt.max) * 100) : 0;
              return `
                <div class="u3-report-part">
                  <div class="u3-rp-label">${pt.label}</div>
                  <div class="u3-rp-val">${pt.score} / ${pt.max} (${pPct}%)</div>
                </div>
              `;
            }).join('')}
          </div>
          <div class="u3-report-actions">
            <button type="button" class="btn btn-primary" id="u3-retake-exam">🔄 נסו את המבחן מחדש</button>
            ${weakBtns}
          </div>
        </div>
      `;
    }

    const r = exam.reading;
    const svg = UNIT3_SVG_SCENES[exam.picture.sceneKey] || '';

    stage.innerHTML = `
      <div class="practice-card u3-exam-sheet">
        <div class="u3-exam-banner">
          <div>
            <h2>🏆 סימולציית מבחן מלאה — ${exam.title}</h2>
            <p class="u3-muted-small">מצב מבחן אמיתי · <b>ללא רמזים</b> · 4 חלקים · 100 נקודות. בסיום תלחצו על "הגש מבחן" לקבלת ציון מלא ובדיקת כל סעיף.</p>
          </div>
          ${!locked ? `<button type="button" class="btn btn-secondary btn-sm" id="u3-reset-exam-draft">נקה טופס</button>` : ''}
        </div>

        ${reportBannerHtml}

        <!-- PART A: READING (25 pts) -->
        <section class="u3-exam-part">
          <div class="u3-part-header">חלק א׳ – הבנת הנקרא (25 נקודות)</div>
          <div class="u3-passage-box exam-mode">
            <div class="u3-passage-title ltr-text">${escapeHtml(r.title)}</div>
            <div class="u3-passage-body">
              ${renderContinuousPassage(r, null)}
            </div>
          </div>

          <h4 class="u3-exam-qtitle">1. השלימו את המשפטים לפי הקטע:</h4>
          ${r.fillItems.map((item, idx) => {
            const det = rep && rep.details.fill[item.id];
            return `
              <div class="u3-exam-row">
                <span class="u3-q-letter">${String.fromCharCode(97 + idx)}.</span>
                <div class="ltr-inline-sentence">
                  <span>${escapeHtml(item.before)}</span>
                  <input type="text" class="u3-inline-input ${det ? (det.ok ? 'ok' : 'err') : ''}"
                    data-sim-fill="${item.id}" value="${escapeHtml(sim.answers.fill[item.id] || '')}" ${locked ? 'disabled' : ''} autocomplete="off" spellcheck="false" />
                  <span>${escapeHtml(item.after)}</span>
                </div>
                ${det ? (det.ok ? `<span class="u3-ok-tag">✅ +${det.earned}</span>` : `<span class="u3-err-tag">❌ תשובה: ${escapeHtml(item.displayAnswer)}</span>`) : ''}
              </div>
            `;
          }).join('')}

          <h4 class="u3-exam-qtitle">2. הקיפו את התשובה הנכונה:</h4>
          <div class="u3-mcq-prompt ltr-text">${escapeHtml(r.mcq.prompt)}</div>
          <div class="u3-choice-row">
            ${r.mcq.options.map((opt, idx) => {
              const sel = sim.answers.mcq === opt;
              let cls = sel ? 'selected-exam' : '';
              if (locked && rep) {
                if (opt === r.mcq.answer) cls = 'correct';
                else if (sel) cls = 'wrong';
              }
              return `<button type="button" class="u3-choice-chip ltr-text ${cls}" data-sim-mcq="${escapeHtml(opt)}" ${locked ? 'disabled' : ''}><strong>${String.fromCharCode(97 + idx)}.</strong> ${escapeHtml(opt)}</button>`;
            }).join('')}
          </div>

          <h4 class="u3-exam-qtitle">3. כתבו yes (נכון) או no (לא נכון) ליד כל משפט:</h4>
          ${r.yesNoItems.map((item, idx) => {
            const val = sim.answers.yesNo[item.id] || '';
            const det = rep && rep.details.yesNo[item.id];
            return `
              <div class="u3-yn-row">
                <div class="u3-yn-stmt">
                  <span class="u3-q-letter">${String.fromCharCode(97 + idx)}.</span>
                  <span class="ltr-text">${escapeHtml(item.statement)}</span>
                </div>
                <div class="u3-yn-btns">
                  <button type="button" class="u3-yn-btn ${val === 'yes' ? (locked ? (item.answer === 'yes' ? 'correct' : 'wrong') : 'selected-exam') : ''}" data-sim-yn="${item.id}" data-val="yes" ${locked ? 'disabled' : ''}>yes</button>
                  <button type="button" class="u3-yn-btn ${val === 'no' ? (locked ? (item.answer === 'no' ? 'correct' : 'wrong') : 'selected-exam') : ''}" data-sim-yn="${item.id}" data-val="no" ${locked ? 'disabled' : ''}>no</button>
                  ${det ? (det.ok ? `<span class="u3-ok-tag">✅</span>` : `<span class="u3-err-tag">❌ (${item.answer})</span>`) : ''}
                </div>
              </div>
            `;
          }).join('')}
        </section>

        <!-- PART B: VOCABULARY (30 pts) -->
        <section class="u3-exam-part">
          <div class="u3-part-header">חלק ב׳ – אוצר מילים (30 נקודות)</div>
          <h4 class="u3-exam-qtitle">4. השלימו את המשפטים ממחסן המילים:</h4>
          <div class="u3-exam-bank-strip ltr-text">${exam.cloze.wordBank.join('  •  ')}</div>
          ${exam.cloze.items.map((item, idx) => {
            const val = sim.answers.cloze[item.id] || '';
            const det = rep && rep.details.cloze[item.id];
            return `
              <div class="u3-exam-row">
                <span class="u3-q-letter">${String.fromCharCode(97 + idx)}.</span>
                <div class="ltr-inline-sentence">
                  <span>${escapeHtml(item.before)}</span>
                  <select class="u3-exam-select ${det ? (det.ok ? 'ok' : 'err') : ''}" data-sim-cloze="${item.id}" ${locked ? 'disabled' : ''}>
                    <option value="">--- בחרו מילה ---</option>
                    ${exam.cloze.wordBank.map(w => `<option value="${escapeHtml(w)}" ${val === w ? 'selected' : ''}>${escapeHtml(w)}</option>`).join('')}
                  </select>
                  <span>${escapeHtml(item.after)}</span>
                </div>
                ${det ? (det.ok ? `<span class="u3-ok-tag">✅ +${det.earned}</span>` : `<span class="u3-err-tag">❌ תשובה: ${escapeHtml(item.answer)}</span>`) : ''}
              </div>
            `;
          }).join('')}

          <h4 class="u3-exam-qtitle">5. התאימו בין טור A לטור B כדי ליצור משפטים:</h4>
          <div class="u3-exam-match-list">
            ${exam.matching.items.map((item, idx) => {
              const val = sim.answers.matching[item.id] || '';
              const det = rep && rep.details.matching[item.id];
              return `
                <div class="u3-exam-match-row">
                  <div class="ltr-text"><strong>${String.fromCharCode(97 + idx)}.</strong> ${escapeHtml(item.left)}</div>
                  <select class="u3-exam-select wide ${det ? (det.ok ? 'ok' : 'err') : ''}" data-sim-match="${item.id}" ${locked ? 'disabled' : ''}>
                    <option value="">--- בחרו המשך מטור B ---</option>
                    ${sim.matchingRights.map((rt, rIdx) => `<option value="${escapeHtml(rt)}" ${val === rt ? 'selected' : ''}>${rIdx + 1}. ${escapeHtml(rt)}</option>`).join('')}
                  </select>
                  ${det ? (det.ok ? `<span class="u3-ok-tag">✅ +${det.earned}</span>` : `<span class="u3-err-tag">❌ ${escapeHtml(item.right)}</span>`) : ''}
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <!-- PART C: GRAMMAR (30 pts) -->
        <section class="u3-exam-part">
          <div class="u3-part-header">חלק ג׳ – דקדוק (30 נקודות)</div>
          <h4 class="u3-exam-qtitle">6. השלימו עם שמות הגוף: <span class="ltr-text">I – you – we – they – he – she – it</span></h4>
          ${exam.pronouns.items.map((item, idx) => {
            const val = sim.answers.pronouns[item.id] || '';
            const det = rep && rep.details.pronouns[item.id];
            return `
              <div class="u3-exam-row">
                <span class="u3-q-letter">${String.fromCharCode(97 + idx)}.</span>
                <div class="ltr-inline-sentence">
                  <span>${escapeHtml(item.lead)}</span>
                  <select class="u3-exam-select short ${det ? (det.ok ? 'ok' : 'err') : ''}" data-sim-pronoun="${item.id}" ${locked ? 'disabled' : ''}>
                    <option value="">___</option>
                    ${exam.pronouns.bank.map(pr => {
                      const cap = pr.charAt(0).toUpperCase() + pr.slice(1);
                      return `<option value="${cap}" ${val === cap ? 'selected' : ''}>${cap}</option>`;
                    }).join('')}
                  </select>
                  <span>${escapeHtml(item.after)}</span>
                </div>
                ${det ? (det.ok ? `<span class="u3-ok-tag">✅ +${det.earned}</span>` : `<span class="u3-err-tag">❌ ${item.answer}</span>`) : ''}
              </div>
            `;
          }).join('')}

          <h4 class="u3-exam-qtitle">7. תארו את התמונה (20 נק׳):</h4>
          <div class="u3-exam-checklist compact">
            <span>א. 2 משפטים עם <b>There is</b> ו-2 משפטים עם <b>There are</b></span>
            <span>ב. מילות יחס: <b class="ltr-text">in, on, under, next to, near</b></span>
            <span>ג. שימוש ב-<b class="ltr-text">a / an</b></span>
          </div>
          <div class="u3-scene-frame">
            ${svg}
            <div class="u3-scene-bank">
              <strong>מחסן מילים:</strong> <span class="ltr-text">${exam.picture.wordBank.join(' • ')}</span>
            </div>
          </div>
          ${exam.picture.tasks.map((task, idx) => {
            const val = sim.answers.picture[task.id] || '';
            const det = rep && rep.details.picture[task.id];
            return `
              <div class="u3-exam-pic-row">
                <div class="u3-exam-pic-prompt"><strong>${String.fromCharCode(97 + idx)}.</strong> ${task.promptHe.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}</div>
                <input type="text" class="u3-write-input ltr-text ${det ? (det.ok ? 'ok' : 'err') : ''}"
                  data-sim-pic="${task.id}" value="${escapeHtml(val)}" ${locked ? 'disabled' : ''}
                  placeholder="Write a full sentence..." autocomplete="off" spellcheck="false" />
                ${det ? (det.ok
                  ? `<div class="u3-inline-feedback ok">✅ מושלם! (+${det.points}/${task.points} נק׳)</div>`
                  : `<div class="u3-inline-feedback err">
                      <div>ציון בסעיף: <strong>${det.points}/${task.points}</strong> · תשובה מומלצת: <strong class="ltr-text">${escapeHtml(task.modelAnswer)}</strong></div>
                      ${det.issues.map(iss => `<div>⚠️ ${iss.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}</div>`).join('')}
                    </div>`
                ) : ''}
              </div>
            `;
          }).join('')}
        </section>

        <!-- PART D: TRANSLATION (15 pts) -->
        <section class="u3-exam-part">
          <div class="u3-part-header">חלק ד׳ – תרגום לעברית (15 נקודות)</div>
          <h4 class="u3-exam-qtitle">8. תרגמו את המשפטים לעברית (הרכיבו מהאריחים ללא רמזים):</h4>
          ${exam.translation.items.map((item, idx) => {
            const chosen = sim.answers.translation[item.id] || [];
            const chosenIds = new Set(chosen.map(c => c.id));
            const pool = sim.transPools[item.id] || [];
            const det = rep && rep.details.translation[item.id];
            return `
              <div class="u3-trans-card compact">
                <div class="u3-trans-head">
                  <div class="u3-trans-en">
                    <span class="u3-q-letter">${String.fromCharCode(97 + idx)}.</span>
                    <span class="ltr-text">${escapeHtml(item.en)}</span>
                  </div>
                  ${!locked ? `<button type="button" class="btn btn-secondary btn-sm" data-sim-trans-clear="${item.id}">נקה</button>` : ''}
                </div>
                <div class="u3-trans-answer-bar ${det ? (det.ok ? 'ok' : 'err') : ''}">
                  ${chosen.length
                    ? chosen.map(c => `<button type="button" class="u3-he-tile chosen" data-sim-trans-rem="${item.id}" data-tid="${c.id}" ${locked ? 'disabled' : ''}>${escapeHtml(c.text)}</button>`).join('')
                    : '<span class="u3-placeholder-he">בחרו אריחים לפי הסדר...</span>'
                  }
                </div>
                ${!locked ? `
                  <div class="u3-trans-pool">
                    ${pool.map(t => `<button type="button" class="u3-he-tile ${chosenIds.has(t.id) ? 'used' : ''}" data-sim-trans-add="${item.id}" data-tid="${t.id}" ${chosenIds.has(t.id) ? 'disabled' : ''}>${escapeHtml(t.text)}</button>`).join('')}
                  </div>
                ` : ''}
                ${det ? (det.ok
                  ? `<div class="u3-inline-feedback ok">✅ תרגום מדויק! (+${det.earned} נק׳)</div>`
                  : `<div class="u3-inline-feedback err">❌ התרגום הנכון: <strong>${item.correctChunks.join(' ')}</strong></div>`
                ) : ''}
              </div>
            `;
          }).join('')}
        </section>

        ${!locked ? `
          <div class="u3-submit-exam-bar">
            <button type="button" class="btn btn-success btn-lg" id="u3-submit-exam">✅ הגש מבחן ובדוק ציון (מתוך 100)</button>
          </div>
        ` : ''}
      </div>
    `;

    // Bind Exam Sim inputs
    stage.querySelectorAll('[data-sim-fill]').forEach(inp => {
      inp.addEventListener('input', () => {
        sim.answers.fill[inp.getAttribute('data-sim-fill')] = inp.value;
      });
    });

    stage.querySelectorAll('[data-sim-mcq]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (locked) return;
        sim.answers.mcq = btn.getAttribute('data-sim-mcq');
        renderUnit3Shell(rootContainer);
      });
    });

    stage.querySelectorAll('[data-sim-yn]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (locked) return;
        sim.answers.yesNo[btn.getAttribute('data-sim-yn')] = btn.getAttribute('data-val');
        renderUnit3Shell(rootContainer);
      });
    });

    stage.querySelectorAll('[data-sim-cloze]').forEach(sel => {
      sel.addEventListener('change', () => {
        sim.answers.cloze[sel.getAttribute('data-sim-cloze')] = sel.value;
      });
    });

    stage.querySelectorAll('[data-sim-match]').forEach(sel => {
      sel.addEventListener('change', () => {
        sim.answers.matching[sel.getAttribute('data-sim-match')] = sel.value;
      });
    });

    stage.querySelectorAll('[data-sim-pronoun]').forEach(sel => {
      sel.addEventListener('change', () => {
        sim.answers.pronouns[sel.getAttribute('data-sim-pronoun')] = sel.value;
      });
    });

    stage.querySelectorAll('[data-sim-pic]').forEach(inp => {
      inp.addEventListener('input', () => {
        sim.answers.picture[inp.getAttribute('data-sim-pic')] = inp.value;
      });
    });

    stage.querySelectorAll('[data-sim-trans-add]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (locked) return;
        const id = btn.getAttribute('data-sim-trans-add');
        const tid = btn.getAttribute('data-tid');
        const pool = sim.transPools[id] || [];
        const tile = pool.find(t => t.id === tid);
        if (!tile) return;
        if (!sim.answers.translation[id]) sim.answers.translation[id] = [];
        sim.answers.translation[id].push({ id: tile.id, text: tile.text });
        renderUnit3Shell(rootContainer);
      });
    });

    stage.querySelectorAll('[data-sim-trans-rem]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (locked) return;
        const id = btn.getAttribute('data-sim-trans-rem');
        const tid = btn.getAttribute('data-tid');
        if (!sim.answers.translation[id]) return;
        sim.answers.translation[id] = sim.answers.translation[id].filter(c => c.id !== tid);
        renderUnit3Shell(rootContainer);
      });
    });

    stage.querySelectorAll('[data-sim-trans-clear]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (locked) return;
        sim.answers.translation[btn.getAttribute('data-sim-trans-clear')] = [];
        renderUnit3Shell(rootContainer);
      });
    });

    const resetDraftBtn = stage.querySelector('#u3-reset-exam-draft');
    if (resetDraftBtn) {
      resetDraftBtn.addEventListener('click', () => {
        ui.examSim = createFreshExamSim(exam);
        renderUnit3Shell(rootContainer);
      });
    }

    const submitBtn = stage.querySelector('#u3-submit-exam');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        const report = gradeExamSim(exam, sim);
        sim.submitted = true;
        sim.report = report;

        const prev = u3.examScores[exam.id] || { bestScore: 0, attempts: 0 };
        u3.examScores[exam.id] = {
          bestScore: Math.max(prev.bestScore, report.totalScore),
          lastScore: report.totalScore,
          attempts: prev.attempts + 1,
          breakdown: report.parts
        };
        hostApi.saveState();
        renderUnit3Shell(rootContainer);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    const retakeBtn = stage.querySelector('#u3-retake-exam');
    if (retakeBtn) {
      retakeBtn.addEventListener('click', () => {
        ui.examSim = createFreshExamSim(exam);
        renderUnit3Shell(rootContainer);
      });
    }

    stage.querySelectorAll('[data-jump-station]').forEach(btn => {
      btn.addEventListener('click', () => {
        u3.activeStation = btn.getAttribute('data-jump-station');
        hostApi.saveState();
        renderUnit3Shell(rootContainer);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  /* ==========================================================================
   * PUBLIC API EXPOSED TO practice/app.js
   * ========================================================================== */
  window.Unit3Engine = {
    render(container, api) {
      hostApi = api;
      renderUnit3Shell(container);
    },
    getProgress(state) {
      return getTotalUnit3Progress(state);
    },
    jumpToReviewItem(state, reviewId) {
      // reviewId format: examId:station:itemId
      const u3 = ensureUnit3State(state);
      const parts = String(reviewId || '').split(':');
      if (parts[0] && UNIT3_EXAMS.some(e => e.id === parts[0])) {
        u3.activeExamId = parts[0];
      }
      if (parts[1] && STATIONS.some(s => s.id === parts[1])) {
        u3.activeStation = parts[1];
      }
      resetEphemeralForExamChange();
    }
  };
})();
