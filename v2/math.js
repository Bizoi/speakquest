/* ============================================================
   SpeakQuest v2 — Math World Engine (כוכב המספרים של קוסמו)
   Grade 2 -> Grade 3 bridge:
     - 9 Multiplication exercises (products <= 30)
     - 9 Addition & Subtraction exercises (0..2000)
     - 6 Two-step Word Problems (translate to equation -> solve)
   ============================================================ */
(function () {
  'use strict';

  const STORAGE_KEY = 'speakquest_v2_math_v1';

  const MATH_EXERCISES = [
    // ---------- 1. Multiplication up to 30 (9) ----------
    {
      id: 'm1',
      type: 'mul',
      equation: '3 × 4',
      answer: 12,
      choices: [12, 7, 15, 16],
      hint: '3 פעמים 4 זה: 4 + 4 + 4'
    },
    {
      id: 'm2',
      type: 'mul',
      equation: '5 × 5',
      answer: 25,
      choices: [25, 10, 20, 30],
      hint: '5 פעמים 5 זה: 5 + 5 + 5 + 5 + 5 (ספרו בקפיצות של 5!)'
    },
    {
      id: 'm3',
      type: 'mul',
      equation: '4 × 6',
      answer: 24,
      choices: [24, 10, 20, 28],
      hint: '4 פעמים 6 זה: 6 + 6 + 6 + 6 (זוגות: 12 + 12)'
    },
    {
      id: 'm4',
      type: 'mul',
      equation: '3 × 9',
      answer: 27,
      choices: [27, 12, 24, 30],
      hint: '3 פעמים 9 זה: 9 + 9 + 9 (או 3 × 10 פחות 3)'
    },
    {
      id: 'm5',
      type: 'mul',
      equation: '5 × 6',
      answer: 30,
      choices: [30, 11, 25, 24],
      hint: '5 פעמים 6 זה: 6 + 6 + 6 + 6 + 6 (או 6 קפיצות של 5)'
    },
    {
      id: 'm6',
      type: 'mul',
      equation: '7 × 4',
      answer: 28,
      choices: [28, 11, 24, 21],
      hint: '4 פעמים 7 זה: 7 + 7 + 7 + 7 (זוגות: 14 + 14)'
    },
    {
      id: 'm7',
      type: 'mul',
      equation: '3 × 7',
      answer: 21,
      choices: [21, 10, 18, 24],
      hint: '3 פעמים 7 זה: 7 + 7 + 7 (14 ועוד 7)'
    },
    {
      id: 'm8',
      type: 'mul',
      equation: '4 × 4',
      answer: 16,
      choices: [16, 8, 12, 20],
      hint: '4 פעמים 4 זה: 4 + 4 + 4 + 4 (זוגות: 8 + 8)'
    },
    {
      id: 'm9',
      type: 'mul',
      equation: '6 × 3',
      answer: 18,
      choices: [18, 9, 15, 21],
      hint: '6 פעמים 3 זה: 3 + 3 + 3 + 3 + 3 + 3 (או 3 פעמים 6: 6 + 6 + 6)'
    },

    // ---------- 2. Addition & Subtraction up to 2,000 (9) ----------
    {
      id: 'a1',
      type: 'addsub',
      equation: '450 + 350',
      answer: 800,
      choices: [800, 700, 850, 900],
      hint: 'פרקו למאות ועשרות: 400 + 300 = 700, וגם 50 + 50 = 100'
    },
    {
      id: 'a2',
      type: 'addsub',
      equation: '1200 + 450',
      answer: 1650,
      choices: [1650, 1550, 1750, 1600],
      hint: 'הוסיפו קודם 400 ל-1200 (מגיעים ל-1600), ואז הוסיפו עוד 50'
    },
    {
      id: 'a3',
      type: 'addsub',
      equation: '840 + 560',
      answer: 1400,
      choices: [1400, 1300, 1460, 1500],
      hint: 'פרקו למאות ועשרות: 800 + 500 = 1300, וגם 40 + 60 = 100'
    },
    {
      id: 'a4',
      type: 'addsub',
      equation: '735 + 465',
      answer: 1200,
      choices: [1200, 1100, 1190, 1300],
      hint: 'פרקו למאות ועשרות: 700 + 400 = 1100, וגם 35 + 65 = 100'
    },
    {
      id: 'a5',
      type: 'addsub',
      equation: '1150 + 680',
      answer: 1830,
      choices: [1830, 1730, 1880, 1930],
      hint: 'פרקו למאות ועשרות: 1100 + 600 = 1700, וגם 50 + 80 = 130'
    },
    {
      id: 'a6',
      type: 'addsub',
      equation: '1500 - 650',
      answer: 850,
      choices: [850, 950, 750, 800],
      hint: 'חסרו בשלבים: 1500 פחות 600 זה 900, ואז פחות עוד 50'
    },
    {
      id: 'a7',
      type: 'addsub',
      equation: '1280 - 340',
      answer: 940,
      choices: [940, 920, 1040, 840],
      hint: 'חסרו בשלבים: 1280 פחות 300 זה 980, ואז פחות עוד 40'
    },
    {
      id: 'a8',
      type: 'addsub',
      equation: '2000 - 750',
      answer: 1250,
      choices: [1250, 1350, 1150, 1200],
      hint: 'חסרו בשלבים: 2000 פחות 700 זה 1300, ואז פחות עוד 50'
    },
    {
      id: 'a9',
      type: 'addsub',
      equation: '1640 - 890',
      answer: 750,
      choices: [750, 850, 730, 650],
      hint: 'טיפ של אלופים: חסרו 900 מ-1640 (זה 740), ואז החזירו 10 כי חיסרנו 10 יותר מדי'
    },

    // ---------- 3. Two-Step Word Problems (6) ----------
    {
      id: 'w1',
      type: 'word',
      story: 'לעומר יש 4 קופסאות של מדבקות חלל. בכל קופסה יש 6 מדבקות. כמה מדבקות יש לעומר בסך הכל?',
      correctEq: '4 × 6',
      eqChoices: ['4 × 6', '4 + 6', '6 - 4', '4 × 4'],
      answer: 24,
      choices: [24, 10, 20, 28],
      unitLabel: 'מדבקות',
      hintStep1: 'יש 4 קבוצות שוות ובכל קבוצה 6 מדבקות — כשיש קבוצות שוות משתמשים בכפל!',
      hintStep2: '4 פעמים 6 זה: 6 + 6 + 6 + 6 (זוגות: 12 + 12)'
    },
    {
      id: 'w2',
      type: 'word',
      story: 'קוסמו אסף 5 שקים של אבני ירח. בכל שק יש 6 אבנים. כמה אבני ירח אסף קוסמו בסך הכל?',
      correctEq: '5 × 6',
      eqChoices: ['5 × 6', '5 + 6', '6 - 5', '5 × 5'],
      answer: 30,
      choices: [30, 11, 25, 24],
      unitLabel: 'אבני ירח',
      hintStep1: 'יש 5 שקים ובכל שק אותו מספר אבנים (6) — זה תרגיל כפל!',
      hintStep2: '5 פעמים 6 זה: 6 + 6 + 6 + 6 + 6 (או 6 קפיצות של 5)'
    },
    {
      id: 'w3',
      type: 'word',
      story: 'בבוקר עפה החללית 750 קילומטר, ובצהריים עפה עוד 450 קילומטר. כמה קילומטרים עפה החללית בסך הכל?',
      correctEq: '750 + 450',
      eqChoices: ['750 + 450', '750 - 450', '750 + 400', '450 + 450'],
      answer: 1200,
      choices: [1200, 1100, 300, 1250],
      unitLabel: 'קילומטרים',
      hintStep1: 'המילים "עוד" ו-"בסך הכל" אומרות שצריך לחבר את שני המרחקים (+)',
      hintStep2: 'פרקו למאות ועשרות: 700 + 400 = 1100, וגם 50 + 50 = 100'
    },
    {
      id: 'w4',
      type: 'word',
      story: 'במחסן החללית היו 1,500 כוכבי אנרגיה. קוסמו השתמש ב-650 כוכבים כדי לתקן את המנוע. כמה כוכבי אנרגיה נשארו במחסן?',
      correctEq: '1500 - 650',
      eqChoices: ['1500 - 650', '1500 + 650', '1500 - 500', '650 + 650'],
      answer: 850,
      choices: [850, 950, 750, 2150],
      unitLabel: 'כוכבי אנרגיה',
      hintStep1: 'קוסמו השתמש בחלק מהכוכבים ושואלים "כמה נשארו" — זה תרגיל חיסור (-)',
      hintStep2: 'חסרו בשלבים: 1500 פחות 600 זה 900, ואז פחות עוד 50'
    },
    {
      id: 'w5',
      type: 'word',
      story: 'בכיתה של נועה יש 3 שולחנות יצירה. ליד כל שולחן יושבים 7 ילדים. כמה ילדים יושבים ליד כל השולחנות יחד?',
      correctEq: '3 × 7',
      eqChoices: ['3 × 7', '3 + 7', '7 - 3', '3 × 6'],
      answer: 21,
      choices: [21, 10, 18, 24],
      unitLabel: 'ילדים',
      hintStep1: 'יש 3 שולחנות וליד כל שולחן אותו מספר ילדים (7) — זה תרגיל כפל!',
      hintStep2: '3 פעמים 7 זה: 7 + 7 + 7 (14 ועוד 7)'
    },
    {
      id: 'w6',
      type: 'word',
      story: 'יונתן צבר 1,850 נקודות במשחק החלל, ודניאל צבר 1,200 נקודות. בכמה נקודות יש ליונתן יותר מדניאל?',
      correctEq: '1850 - 1200',
      eqChoices: ['1850 - 1200', '1850 + 1200', '1200 - 850', '1850 - 200'],
      answer: 650,
      choices: [650, 550, 750, 3050],
      unitLabel: 'נקודות',
      hintStep1: 'כששואלים "בכמה יותר" מחפשים את ההפרש בין המספרים — זה תרגיל חיסור (-)',
      hintStep2: 'חסרו בשלבים: 1850 פחות 1000 זה 850, ואז פחות עוד 200'
    }
  ];

  const VALID_IDS = new Set(MATH_EXERCISES.map(function (ex) { return ex.id; }));

  // ---------- Safe App Helpers (with fallbacks) ----------
  function getAppState() {
    if (typeof state !== 'undefined' && state) return state;
    if (typeof window !== 'undefined' && window.state) return window.state;
    return null;
  }

  function safeSaveState() {
    if (typeof saveState === 'function') {
      saveState();
    } else if (typeof window !== 'undefined' && typeof window.saveState === 'function') {
      window.saveState();
    }
  }

  function safeRenderHUDAndMeter() {
    if (typeof renderHUDAndMeter === 'function') {
      renderHUDAndMeter();
    } else if (typeof window !== 'undefined' && typeof window.renderHUDAndMeter === 'function') {
      window.renderHUDAndMeter();
    }
  }

  function safeFireConfetti() {
    if (typeof fireConfetti === 'function') {
      fireConfetti();
    } else if (typeof window !== 'undefined' && typeof window.fireConfetti === 'function') {
      window.fireConfetti();
    }
  }

  function safeShuffle(arr) {
    const copy = arr.slice();
    if (typeof shuffleList === 'function') {
      const res = shuffleList(copy);
      return Array.isArray(res) ? res : copy;
    }
    if (typeof window !== 'undefined' && typeof window.shuffleList === 'function') {
      const res = window.shuffleList(copy);
      return Array.isArray(res) ? res : copy;
    }
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  // ---------- Math World Local State ----------
  let solvedIds = {};
  let mathStreak = 0;
  let activeFilter = 'all';
  let activeList = [];
  let currentIndex = 0;
  let wordStep = 1;
  let questionSolvedThisTurn = false;
  let initialized = false;

  // ---------- Persistence ----------
  function loadMathProgress() {
    solvedIds = {};
    mathStreak = 0;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        const storedSolved = parsed.solvedIds && typeof parsed.solvedIds === 'object'
          ? parsed.solvedIds
          : {};
        Object.keys(storedSolved).forEach(function (id) {
          if (VALID_IDS.has(id) && storedSolved[id]) {
            solvedIds[id] = true;
          }
        });
        if (typeof parsed.streak === 'number' && parsed.streak >= 0) {
          mathStreak = Math.floor(parsed.streak);
        }
      }
    } catch (_err) {
      solvedIds = {};
      mathStreak = 0;
    }
  }

  function saveMathProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        solvedIds: solvedIds,
        streak: mathStreak
      }));
    } catch (_err) {
      // Ignore storage quota or private browsing errors
    }
  }

  // ---------- DOM Lookup ----------
  function $(id) {
    return document.getElementById(id);
  }

  function getBadgeLabel(type) {
    if (type === 'mul') return '✖️ כפל עד 30';
    if (type === 'addsub') return '➕➖ עד 2,000';
    return '📖 שאלה מילולית';
  }

  function getCurrentHintText(item) {
    if (!item) return '';
    if (item.type === 'word') {
      return wordStep === 1
        ? '💡 רמז לשלב 1: ' + item.hintStep1
        : '💡 רמז לחישוב: ' + item.hintStep2;
    }
    return '💡 רמז חכם: ' + item.hint;
  }

  function showHint(item) {
    const hintBox = $('math-hint-box');
    if (!hintBox || !item) return;
    hintBox.textContent = getCurrentHintText(item);
    hintBox.classList.remove('hidden');
  }

  function hideHint() {
    const hintBox = $('math-hint-box');
    if (!hintBox) return;
    hintBox.textContent = '';
    hintBox.classList.add('hidden');
  }

  function showFeedback(text, tone) {
    const fb = $('math-feedback');
    if (!fb) return;
    fb.textContent = text;
    fb.className = 'feedback-card' + (tone ? ' ' + tone : '');
  }

  function hideFeedback() {
    const fb = $('math-feedback');
    if (!fb) return;
    fb.textContent = '';
    fb.className = 'feedback-card hidden';
  }

  // ---------- HUD & Progress Sync ----------
  function syncMathHUDAndProgress() {
    const appState = getAppState();
    const starsEl = $('math-hud-stars');
    const coinsEl = $('math-hud-coins');
    if (starsEl) {
      starsEl.textContent = String(appState && typeof appState.stars === 'number' ? appState.stars : 0);
    }
    if (coinsEl) {
      coinsEl.textContent = String(appState && typeof appState.coins === 'number' ? appState.coins : 20);
    }

    const total = MATH_EXERCISES.length;
    let solvedCount = 0;
    for (let i = 0; i < total; i++) {
      if (solvedIds[MATH_EXERCISES[i].id]) solvedCount++;
    }
    const pct = total > 0 ? Math.round((solvedCount / total) * 100) : 0;

    const pctEl = $('math-progress-pct');
    const solvedEl = $('math-solved-count');
    const totalEl = $('math-total-count');
    const barEl = $('math-progressbar');
    const fillEl = $('math-progress-fill');
    const streakEl = $('math-streak-badge');

    if (pctEl) pctEl.textContent = pct + '%';
    if (solvedEl) solvedEl.textContent = String(solvedCount);
    if (totalEl) totalEl.textContent = String(total);
    if (barEl) barEl.setAttribute('aria-valuenow', String(pct));
    if (fillEl) fillEl.style.width = pct + '%';
    if (streakEl) streakEl.textContent = '🔥 רצף x' + mathStreak;
  }

  // ---------- Active List Management ----------
  function buildFilteredList(filterKey) {
    if (filterKey === 'mul' || filterKey === 'addsub' || filterKey === 'word') {
      return MATH_EXERCISES.filter(function (ex) { return ex.type === filterKey; });
    }
    return MATH_EXERCISES.slice();
  }

  function updateFilterButtons() {
    const buttons = document.querySelectorAll('[data-math-filter]');
    buttons.forEach(function (btn) {
      const isMatch = btn.getAttribute('data-math-filter') === activeFilter;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });
  }

  function applyFilter(filterKey) {
    activeFilter = filterKey || 'all';
    activeList = buildFilteredList(activeFilter);
    currentIndex = 0;
    wordStep = 1;
    questionSolvedThisTurn = false;
    updateFilterButtons();
    renderExercise();
  }

  // ---------- Rendering Current Exercise ----------
  function renderNumericChoices(item) {
    const grid = $('math-choices-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const shuffled = safeShuffle(item.choices);
    shuffled.forEach(function (choiceVal) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'battery-choice-btn math-choice-btn ltr';
      btn.textContent = String(choiceVal);
      btn.dataset.val = String(choiceVal);
      btn.addEventListener('click', function () {
        handleNumericAnswer(choiceVal, btn);
      });
      grid.appendChild(btn);
    });
  }

  function renderWordStep1Choices(item) {
    const grid = $('math-choices-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const shuffled = safeShuffle(item.eqChoices);
    shuffled.forEach(function (eqStr) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'battery-choice-btn math-choice-btn ltr';
      btn.textContent = eqStr;
      btn.dataset.eq = eqStr;
      btn.addEventListener('click', function () {
        handleWordStep1Choice(eqStr, btn);
      });
      grid.appendChild(btn);
    });
  }

  function renderCounter(item) {
    const counterEl = $('math-q-counter');
    if (!counterEl || !item) return;
    const solvedMark = solvedIds[item.id] ? ' ✓' : '';
    counterEl.textContent = 'תרגיל ' + (currentIndex + 1) + ' מתוך ' + activeList.length + solvedMark;
  }

  function renderWordStep2UI(item) {
    const storyBox = $('math-story-box');
    const stepBanner = $('math-step-banner');
    const eqDisplay = $('math-equation-display');
    const typeForm = $('math-type-form');
    const numInput = $('math-num-input');
    const submitBtn = $('btn-math-submit-num');

    if (storyBox) {
      storyBox.textContent = item.story;
      storyBox.classList.remove('hidden');
    }
    if (stepBanner) {
      stepBanner.textContent = '✅ שלב 2 מתוך 2: התרגיל תורגם! עכשיו חשבו את התוצאה';
      stepBanner.className = 'math-step-banner step-done';
    }
    if (eqDisplay) {
      eqDisplay.textContent = item.correctEq + ' = ?';
      eqDisplay.classList.remove('hidden');
    }
    if (typeForm) {
      typeForm.classList.remove('hidden');
    }
    if (numInput) {
      numInput.value = '';
      numInput.disabled = false;
    }
    if (submitBtn) {
      submitBtn.disabled = false;
    }

    renderNumericChoices(item);
  }

  function renderExercise() {
    if (!activeList.length) {
      activeList = buildFilteredList(activeFilter);
      currentIndex = 0;
    }
    const item = activeList[currentIndex];
    if (!item) return;

    questionSolvedThisTurn = false;
    wordStep = 1;

    renderCounter(item);

    const badgeEl = $('math-q-badge');
    if (badgeEl) {
      badgeEl.textContent = getBadgeLabel(item.type);
    }

    hideHint();
    hideFeedback();

    const storyBox = $('math-story-box');
    const stepBanner = $('math-step-banner');
    const eqDisplay = $('math-equation-display');
    const typeForm = $('math-type-form');
    const numInput = $('math-num-input');
    const submitBtn = $('btn-math-submit-num');

    if (numInput) {
      numInput.value = '';
      numInput.disabled = false;
    }
    if (submitBtn) {
      submitBtn.disabled = false;
    }

    if (item.type === 'word') {
      if (storyBox) {
        storyBox.textContent = item.story;
        storyBox.classList.remove('hidden');
      }
      if (stepBanner) {
        stepBanner.textContent = '📖 שלב 1 מתוך 2: תרגמו את הסיפור לתרגיל המתאים!';
        stepBanner.className = 'math-step-banner';
      }
      if (eqDisplay) {
        eqDisplay.classList.add('hidden');
      }
      if (typeForm) {
        typeForm.classList.add('hidden');
      }
      renderWordStep1Choices(item);
    } else {
      if (storyBox) {
        storyBox.textContent = '';
        storyBox.classList.add('hidden');
      }
      if (stepBanner) {
        stepBanner.textContent = '';
        stepBanner.className = 'math-step-banner hidden';
      }
      if (eqDisplay) {
        eqDisplay.textContent = item.equation + ' = ?';
        eqDisplay.classList.remove('hidden');
      }
      if (typeForm) {
        typeForm.classList.remove('hidden');
      }
      renderNumericChoices(item);
    }
  }

  // ---------- Answer Handling ----------
  function handleWordStep1Choice(chosenEq, clickedBtn) {
    const item = activeList[currentIndex];
    if (!item || item.type !== 'word' || wordStep !== 1) return;

    if (chosenEq === item.correctEq) {
      wordStep = 2;
      hideHint();
      renderWordStep2UI(item);
      showFeedback('✅ תרגום מצוין! עכשיו פתרו את התרגיל!', 'success');
    } else {
      if (clickedBtn) {
        clickedBtn.classList.add('wrong');
      }
      mathStreak = 0;
      saveMathProgress();
      syncMathHUDAndProgress();
      showHint(item);
      showFeedback('🤔 כמעט! קראו שוב את הסיפור ובחרו את התרגיל המתאים — הציצו ברמז!', 'error');
    }
  }

  function handleNumericAnswer(numValue, clickedBtn) {
    const item = activeList[currentIndex];
    if (!item || questionSolvedThisTurn) return;
    if (item.type === 'word' && wordStep !== 2) return;
    if (!Number.isFinite(numValue)) return;

    const eqDisplay = $('math-equation-display');
    const grid = $('math-choices-grid');
    const numInput = $('math-num-input');
    const submitBtn = $('btn-math-submit-num');

    if (numValue === item.answer) {
      questionSolvedThisTurn = true;

      const wasAlreadySolved = Boolean(solvedIds[item.id]);
      solvedIds[item.id] = true;
      mathStreak += 1;

      let coinsEarned = 0;
      let starsEarned = 0;
      if (!wasAlreadySolved) {
        if (item.type === 'word') {
          coinsEarned = 10;
          starsEarned = 3;
        } else {
          coinsEarned = 6;
          starsEarned = 2;
        }
      } else {
        coinsEarned = 2;
        starsEarned = 0;
      }

      const appState = getAppState();
      if (appState) {
        appState.coins = (Number(appState.coins) || 0) + coinsEarned;
        appState.stars = (Number(appState.stars) || 0) + starsEarned;
        safeSaveState();
        safeRenderHUDAndMeter();
      }

      saveMathProgress();
      syncMathHUDAndProgress();
      renderCounter(item);

      const baseEq = item.type === 'word' ? item.correctEq : item.equation;
      if (eqDisplay) {
        eqDisplay.textContent = baseEq + ' = ' + item.answer;
      }

      if (grid) {
        const choiceBtns = grid.querySelectorAll('button');
        choiceBtns.forEach(function (b) {
          b.disabled = true;
          if (Number(b.dataset.val) === item.answer) {
            b.classList.add('correct');
          }
        });
      }
      if (numInput) numInput.disabled = true;
      if (submitBtn) submitBtn.disabled = true;

      const rewardText = starsEarned > 0
        ? '+' + coinsEarned + ' 🪙, +' + starsEarned + ' ⭐'
        : '+' + coinsEarned + ' 🪙 (תרגול חוזר)';
      const answerLabel = item.unitLabel
        ? item.answer + ' ' + item.unitLabel
        : String(item.answer);

      let msg = '🎉 מעולה! התשובה היא ' + answerLabel + '! (' + rewardText + ')';

      const all24Solved = MATH_EXERCISES.every(function (ex) { return Boolean(solvedIds[ex.id]); });
      const allInListSolved = activeList.every(function (ex) { return Boolean(solvedIds[ex.id]); });

      if (all24Solved) {
        safeFireConfetti();
        msg += ' 🏆 אלופי החשבון! פתרתם את כל 24 התרגילים בכוכב המספרים!';
      } else if (allInListSolved) {
        safeFireConfetti();
        msg += ' 🚀 כל הכבוד! סיימתם את כל התרגילים בקטגוריה הזו!';
      }

      showFeedback(msg, 'success');
    } else {
      mathStreak = 0;
      saveMathProgress();
      syncMathHUDAndProgress();

      if (clickedBtn) {
        clickedBtn.classList.add('wrong');
      }
      showHint(item);
      showFeedback('💫 לא נורא, כמעט! הציצו ברמז החכם ונסו שוב — אתם יכולים!', 'error');
    }
  }

  // ---------- Event Binding ----------
  function bindEvents() {
    const filterButtons = document.querySelectorAll('[data-math-filter]');
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-math-filter') || 'all';
        applyFilter(key);
      });
    });

    const shuffleBtn = $('btn-math-shuffle');
    if (shuffleBtn) {
      shuffleBtn.addEventListener('click', function () {
        activeList = safeShuffle(activeList.length ? activeList : buildFilteredList(activeFilter));
        currentIndex = 0;
        wordStep = 1;
        questionSolvedThisTurn = false;
        renderExercise();
        showFeedback('🎲 התרגילים עורבבו! קדימה לפתור!', 'info');
      });
    }

    const hintBtn = $('btn-math-hint');
    if (hintBtn) {
      hintBtn.addEventListener('click', function () {
        const item = activeList[currentIndex];
        const hintBox = $('math-hint-box');
        if (!item || !hintBox) return;
        if (hintBox.classList.contains('hidden')) {
          showHint(item);
        } else {
          hideHint();
        }
      });
    }

    const prevBtn = $('btn-math-prev');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (!activeList.length) return;
        currentIndex = (currentIndex - 1 + activeList.length) % activeList.length;
        renderExercise();
      });
    }

    const nextBtn = $('btn-math-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (!activeList.length) return;
        currentIndex = (currentIndex + 1) % activeList.length;
        renderExercise();
      });
    }

    const resetBtn = $('btn-math-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        solvedIds = {};
        mathStreak = 0;
        saveMathProgress();
        activeList = buildFilteredList(activeFilter);
        currentIndex = 0;
        wordStep = 1;
        questionSolvedThisTurn = false;
        syncMathHUDAndProgress();
        renderExercise();
        showFeedback('🔄 ההתקדמות בחשבון אופסה! מוכנים לסיבוב חדש?', 'info');
      });
    }

    const typeForm = $('math-type-form');
    if (typeForm) {
      typeForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const item = activeList[currentIndex];
        if (!item || questionSolvedThisTurn) return;
        if (item.type === 'word' && wordStep !== 2) return;

        const input = $('math-num-input');
        if (!input) return;
        const raw = input.value.trim();
        if (!raw) {
          showFeedback('⌨️ הקלידו מספר ואז לחצו על "בדוק תשובה"', 'info');
          input.focus();
          return;
        }
        const parsed = Number(raw);
        if (!Number.isFinite(parsed)) {
          showFeedback('⌨️ יש להקליד מספר בלבד', 'error');
          input.focus();
          return;
        }

        const grid = $('math-choices-grid');
        let matchingBtn = null;
        if (grid) {
          const btns = grid.querySelectorAll('button');
          btns.forEach(function (b) {
            if (Number(b.dataset.val) === parsed) {
              matchingBtn = b;
            }
          });
        }

        handleNumericAnswer(parsed, matchingBtn);
        if (!questionSolvedThisTurn) {
          input.select();
          input.focus();
        }
      });
    }
  }

  function initMathWorld() {
    if (initialized) return;
    initialized = true;
    loadMathProgress();
    bindEvents();
    activeList = buildFilteredList(activeFilter);
    currentIndex = 0;
    updateFilterButtons();
    syncMathHUDAndProgress();
    renderExercise();
  }

  function onEnterMathWorld() {
    if (!initialized) {
      initMathWorld();
    } else {
      syncMathHUDAndProgress();
      if (!activeList.length) {
        applyFilter(activeFilter);
      }
    }
  }

  if (typeof window !== 'undefined') {
    window.MATH_EXERCISES = MATH_EXERCISES;
    window.onEnterMathWorld = onEnterMathWorld;
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initMathWorld);
    } else {
      initMathWorld();
    }
  }
})();
