/* ============================================================================
 * English Quest v2 — Space Arcade Engine (3 Interactive Mini-Games)
 *  1. Laser Fill-in-the-Blank   (#arcade-panel-fill)
 *  2. Asteroid Word Defense     (#arcade-panel-asteroids)
 *  3. Zorg's Silly Translator   (#arcade-panel-zorg)
 *
 * Exposes:
 *  - window.openArcadeGame(gameId)
 *  - window.onEnterSpaceArcade()
 *  - window.onLeaveSpaceArcade()
 *  - window.refreshArcadeOnUnitChange()
 * ============================================================================ */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
   * Shared State & Constants
   * ------------------------------------------------------------------------ */
  const VALID_GAMES = ['fill', 'asteroids', 'zorg'];
  const FILL_TOTAL_ROUNDS = 8;
  const AST_TOTAL_WAVES = 6;
  const ZORG_TOTAL_CASES = 6;

  const AST_LANES_PCT = [8, 31, 54, 77];
  const AST_STAGGER_Y = [-20, -42, -64, -85];

  const STOPWORDS = new Set([
    'the', 'and', 'are', 'you', 'for', 'your', 'with', 'this', 'very'
  ]);

  const FALLBACK_WORDS = [
    { en: 'apple', he: 'תפוח', emoji: '🍎' },
    { en: 'book', he: 'ספר', emoji: '📘' },
    { en: 'star', he: 'כוכב', emoji: '⭐' },
    { en: 'moon', he: 'ירח', emoji: '🌙' },
    { en: 'blue', he: 'כחול', emoji: '🔵' },
    { en: 'green', he: 'ירוק', emoji: '🟢' },
    { en: 'happy', he: 'שמח', emoji: '😊' },
    { en: 'school', he: 'בית ספר', emoji: '🏫' }
  ];

  const FUNNY_FALLBACK_SINGLE_WORDS = [
    'banana', 'robot', 'pizza', 'monkey', 'purple', 'rocket', 'cheese', 'dragon',
    'penguin', 'cookie', 'pirate', 'balloon'
  ];

  const ZORG_THANKS_QUOTES = [
    '👾 זורג: "אופס! עכשיו הבנתי! תודה בלש חלל!"',
    '👾 זורג: "חחח איך התבלבלתי! המוח החייזרי שלי שמח!"',
    '👾 זורג: "יש! עכשיו כולם בכוכב מאדים יבינו אותי!"',
    '👾 זורג: "וואו, אתם מורים מעולים לאנגלית!"',
    '👾 זורג: "מגניב! שמרתי את המשפט הנכון במחשב החללית!"',
    '👾 זורג: "אין עליכם! המתרגם שלי חזר לעבוד מעולה!"'
  ];

  const VOWELS = ['a', 'e', 'i', 'o', 'u'];
  const CONSONANTS = [
    'b', 'c', 'd', 'f', 'g', 'h', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'w'
  ];

  let activeGame = 'fill';
  let isArcadeVisible = false;
  let arcadeScore = 0;
  let builtUnitKey = '';
  let domWired = false;
  let activeRecognition = null;
  let activeMicBtn = null;

  /* Game 1 State (Fill-in-the-Blank) */
  const fillState = {
    deck: [],
    index: 0,
    locked: false,
    awaitingVoice: false,
    nextTimer: null
  };

  /* Game 2 State (Asteroid Word Defense) */
  const astState = {
    wave: 0,
    running: false,
    paused: false,
    completed: false,
    waveLocked: false,
    awaitingVoice: false,
    speedMultiplier: 1,
    targetWord: null,
    bossRockEl: null,
    usedTargets: new Set(),
    rocks: [],
    rafId: null,
    lastFrameTs: 0,
    nextTimer: null,
    pendingNextWave: null,
    laserTimer: null
  };

  /* Game 3 State (Zorg's Silly Translator) */
  const zorgState = {
    cases: [],
    index: 0,
    step: 1,
    nextTimer: null
  };

  /* --------------------------------------------------------------------------
   * Defensive Helpers & Curriculum Access
   * ------------------------------------------------------------------------ */
  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeShuffle(arr) {
    const copy = Array.isArray(arr) ? arr.slice() : [];
    if (typeof shuffleList === 'function') {
      const shuffled = shuffleList(copy);
      return Array.isArray(shuffled) ? shuffled : copy;
    }
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getUnitKey() {
    if (typeof getActiveKey === 'function') {
      const k = getActiveKey();
      if (k) return k;
    }
    if (typeof CURRICULUM !== 'undefined' && CURRICULUM) {
      const keys = Object.keys(CURRICULUM);
      if (keys.length) return keys[0];
    }
    return '';
  }

  function getUnitData() {
    if (typeof CURRICULUM === 'undefined' || !CURRICULUM) {
      return { words: FALLBACK_WORDS.slice(), sentences: [] };
    }
    const key = getUnitKey();
    const unit = CURRICULUM[key] || Object.values(CURRICULUM)[0];
    if (!unit) return { words: FALLBACK_WORDS.slice(), sentences: [] };
    return unit;
  }

  function getAllCurriculumWords() {
    const out = [];
    const seen = new Set();
    const active = getUnitData();
    const addList = function (list) {
      if (!Array.isArray(list)) return;
      for (let i = 0; i < list.length; i++) {
        const w = list[i];
        if (!w || !w.en) continue;
        const norm = String(w.en).trim().toLowerCase();
        if (!norm || seen.has(norm)) continue;
        seen.add(norm);
        out.push(w);
      }
    };
    addList(active.words);
    if (typeof CURRICULUM !== 'undefined' && CURRICULUM) {
      const keys = Object.keys(CURRICULUM);
      for (let i = 0; i < keys.length; i++) {
        addList(CURRICULUM[keys[i]] && CURRICULUM[keys[i]].words);
      }
    }
    addList(FALLBACK_WORDS);
    return out;
  }

  function getActiveUnitWords() {
    const unit = getUnitData();
    const list = Array.isArray(unit.words) ? unit.words.filter(function (w) { return w && w.en; }) : [];
    return list.length ? list : FALLBACK_WORDS.slice();
  }

  function getActiveUnitSentences() {
    const unit = getUnitData();
    return Array.isArray(unit.sentences)
      ? unit.sentences.filter(function (s) { return s && s.en; })
      : [];
  }

  function cleanAlphaWord(token) {
    return String(token || '').replace(/[^A-Za-z']/g, '');
  }

  function matchCase(sample, word) {
    if (!sample || !word) return word;
    if (sample[0] >= 'A' && sample[0] <= 'Z') {
      return word.charAt(0).toUpperCase() + word.slice(1);
    }
    return word.toLowerCase();
  }

  function safeSpeak(text, rate) {
    if (!text) return;
    if (typeof speakEnglish === 'function') {
      speakEnglish(text, typeof rate === 'number' ? rate : 0.85);
    }
  }

  function safeCosmo(msg) {
    if (typeof setCosmoSpeech === 'function' && msg) {
      setCosmoSpeech(msg);
    }
  }

  function safeConfetti() {
    if (typeof fireConfetti === 'function') {
      fireConfetti();
    }
  }

  function updateScoreLabel() {
    const el = $('arcade-score-label');
    if (el) {
      el.textContent = '🏆 ניקוד ארקייד: ' + arcadeScore;
    }
  }

  function updateUnitLabel() {
    const el = $('arcade-unit-label');
    if (!el) return;
    const key = getUnitKey();
    const unit = getUnitData();
    const label = unit.label || unit.title || unit.unitTitle || unit.name || key || 'Unit 1';
    el.textContent = label;
  }

  function awardArcadeReward(coins, stars, scorePts) {
    if (typeof state !== 'undefined' && state) {
      state.coins = (Number(state.coins) || 0) + coins;
      state.stars = (Number(state.stars) || 0) + stars;
    }
    arcadeScore += (typeof scorePts === 'number' ? scorePts : coins * 10);
    updateScoreLabel();
    if (typeof saveState === 'function') saveState();
    if (typeof renderHUDAndMeter === 'function') renderHUDAndMeter();
  }

  function showFeedback(el, type, html) {
    if (!el) return;
    el.className = 'feedback-card' + (type ? ' ' + type : '');
    el.innerHTML = html;
    el.classList.remove('hidden');
  }

  function hideFeedback(el) {
    if (!el) return;
    el.classList.add('hidden');
    el.innerHTML = '';
  }

  function triggerWobble(el) {
    if (!el) return;
    el.classList.remove('wobble');
    void el.offsetWidth;
    el.classList.add('wobble');
    setTimeout(function () {
      el.classList.remove('wobble');
    }, 450);
  }

  function pickDistinctWordDistractors(excludeLowerSet, count, singleWordOnly) {
    const unitWords = safeShuffle(getActiveUnitWords());
    const allWords = safeShuffle(getAllCurriculumWords());
    const picked = [];
    const used = new Set();
    excludeLowerSet.forEach(function (v) { used.add(v); });

    function tryAdd(rawEn) {
      if (picked.length >= count) return;
      const trimmed = String(rawEn || '').trim();
      if (!trimmed) return;
      if (singleWordOnly && /\s/.test(trimmed)) return;
      const lower = trimmed.toLowerCase();
      if (used.has(lower)) return;
      used.add(lower);
      picked.push(trimmed);
    }

    for (let i = 0; i < unitWords.length && picked.length < count; i++) {
      tryAdd(unitWords[i].en);
    }
    for (let i = 0; i < allWords.length && picked.length < count; i++) {
      tryAdd(allWords[i].en);
    }
    const extra = safeShuffle(FUNNY_FALLBACK_SINGLE_WORDS);
    for (let i = 0; i < extra.length && picked.length < count; i++) {
      tryAdd(extra[i]);
    }
    return picked;
  }

  /* --------------------------------------------------------------------------
   * Shared Speech Recognition & Simulator Helper
   * ------------------------------------------------------------------------ */
  function restoreMicButton(btnEl) {
    if (!btnEl) return;
    btnEl.classList.remove('listening');
    btnEl.disabled = false;
    if (btnEl.dataset.origLabel) {
      btnEl.textContent = btnEl.dataset.origLabel;
    }
  }

  function stopArcadeMic() {
    if (activeRecognition) {
      try {
        activeRecognition.onresult = null;
        activeRecognition.onerror = null;
        activeRecognition.onend = null;
        activeRecognition.abort();
      } catch (_) {
        /* ignore abort errors */
      }
      activeRecognition = null;
    }
    if (activeMicBtn) {
      restoreMicButton(activeMicBtn);
      activeMicBtn = null;
    }
  }

  function buildSimulatedSpoken(targetText, simMode) {
    const clean = String(targetText || '').trim();
    if (simMode === 'exact') return clean;
    if (simMode === 'wrong') return 'purple elephant banana';

    const words = clean.split(/\s+/).filter(Boolean);
    if (words.length >= 3) {
      return words.slice(0, words.length - 1).join(' ');
    }
    if (words.length === 2) {
      const second = words[1];
      const tweaked = second.length > 3 ? second.slice(0, -1) : second + 's';
      return words[0] + ' ' + tweaked;
    }
    if (words.length === 1) {
      const w = words[0];
      return w.length >= 4 ? w.slice(0, -1) : w + 's';
    }
    return clean;
  }

  function fallbackEvaluateSpeech(targetText, spokenText) {
    const norm = function (s) {
      return String(s || '')
        .toLowerCase()
        .replace(/[^a-z0-9'\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    };
    const t = norm(targetText);
    const sp = norm(spokenText);
    if (!t || !sp) return { stars: 0 };
    if (t === sp) return { stars: 3 };
    const tWords = t.split(' ');
    const sWords = sp.split(' ');
    let hits = 0;
    for (let i = 0; i < tWords.length; i++) {
      if (sWords.indexOf(tWords[i]) !== -1) hits++;
    }
    const ratio = hits / tWords.length;
    if (ratio >= 0.85) return { stars: 3 };
    if (ratio >= 0.5) return { stars: 2 };
    return { stars: 0 };
  }

  function runArcadeSpeechEval(targetText, spokenText, simMode) {
    const raw = typeof evaluateSpeech === 'function'
      ? evaluateSpeech(targetText, spokenText)
      : fallbackEvaluateSpeech(targetText, spokenText);

    let stars = raw && typeof raw.stars === 'number' ? raw.stars : 0;
    if (simMode === 'exact' && stars < 3) stars = 3;
    if (simMode === 'partial' && stars !== 2) stars = 2;
    if (simMode === 'wrong' && stars >= 2) stars = 0;

    return {
      stars: stars,
      spokenText: spokenText,
      raw: raw
    };
  }

  function startArcadeMic(targetText, btnEl, onTranscript) {
    stopArcadeMic();
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      const activeFb = activeGame === 'fill'
        ? $('feedback-fill')
        : activeGame === 'asteroids'
          ? $('feedback-ast')
          : $('feedback-zorg');
      showFeedback(
        activeFb,
        'info',
        '🎙️ הדפדפן אינו תומך בזיהוי קול — אפשר להשתמש בכפתורי הסימולטור למטה!'
      );
      return;
    }

    if (btnEl) {
      if (!btnEl.dataset.origLabel) {
        btnEl.dataset.origLabel = btnEl.textContent;
      }
      btnEl.classList.add('listening');
      btnEl.textContent = '🎧 מקשיב... דברו באנגלית!';
      btnEl.disabled = true;
      activeMicBtn = btnEl;
    }

    const recognition = new SpeechRec();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;
    activeRecognition = recognition;

    let handled = false;

    recognition.onresult = function (event) {
      handled = true;
      let bestText = '';
      let bestStars = -1;
      const resultList = event && event.results && event.results[0];
      if (resultList) {
        for (let i = 0; i < resultList.length; i++) {
          const alt = resultList[i] && resultList[i].transcript ? resultList[i].transcript.trim() : '';
          if (!alt) continue;
          const ev = runArcadeSpeechEval(targetText, alt, null);
          if (ev.stars > bestStars) {
            bestStars = ev.stars;
            bestText = alt;
          }
        }
      }
      const prevBtn = activeMicBtn;
      activeRecognition = null;
      activeMicBtn = null;
      restoreMicButton(prevBtn);
      if (typeof onTranscript === 'function') {
        onTranscript(bestText);
      }
    };

    recognition.onerror = function (event) {
      const err = event && event.error ? event.error : '';
      const prevBtn = activeMicBtn;
      activeRecognition = null;
      activeMicBtn = null;
      restoreMicButton(prevBtn);
      if (!handled) {
        const activeFb = activeGame === 'fill'
          ? $('feedback-fill')
          : activeGame === 'asteroids'
            ? $('feedback-ast')
            : $('feedback-zorg');
        const msg = err === 'not-allowed'
          ? '🎙️ אין גישה למיקרופון — אשרו הרשאה או השתמשו בכפתורי הסימולטור למטה.'
          : '🎙️ לא שמענו טוב — נסו שוב או השתמשו בכפתורי הסימולטור!';
        showFeedback(activeFb, 'info', msg);
      }
    };

    recognition.onend = function () {
      const prevBtn = activeMicBtn;
      activeRecognition = null;
      activeMicBtn = null;
      restoreMicButton(prevBtn);
    };

    try {
      recognition.start();
    } catch (_) {
      stopArcadeMic();
    }
  }

  /* --------------------------------------------------------------------------
   * GAME 1: Laser Fill-in-the-Blank (#arcade-panel-fill)
   * ------------------------------------------------------------------------ */
  function clearFillTimers() {
    if (fillState.nextTimer) {
      clearTimeout(fillState.nextTimer);
      fillState.nextTimer = null;
    }
  }

  function buildLetterDistractorChar(targetChar, avoidSet) {
    const lower = targetChar.toLowerCase();
    const pool = safeShuffle(VOWELS.indexOf(lower) !== -1 ? VOWELS.concat(CONSONANTS) : CONSONANTS.concat(VOWELS));
    for (let i = 0; i < pool.length; i++) {
      if (!avoidSet.has(pool[i])) return pool[i];
    }
    return 'e';
  }

  function buildLettersItem(wordObj) {
    const en = String(wordObj.en || '').trim();
    const alphaIndices = [];
    for (let i = 0; i < en.length; i++) {
      if (/[A-Za-z]/.test(en[i])) alphaIndices.push(i);
    }
    const compactLen = en.replace(/\s+/g, '').length;
    const hideCount = compactLen >= 5 && alphaIndices.length >= 3 ? 2 : 1;

    // Prefer non-initial letter indices when available so first letter anchors the child
    const preferred = alphaIndices.length > hideCount ? alphaIndices.slice(1) : alphaIndices.slice();
    const chosenIndices = safeShuffle(preferred).slice(0, hideCount).sort(function (a, b) { return a - b; });
    const hiddenChars = chosenIndices.map(function (idx) { return en[idx].toLowerCase(); });
    const correctLabel = hiddenChars.join(' , ');

    const choiceSet = new Set([correctLabel]);
    const choices = [correctLabel];
    let guard = 0;
    while (choices.length < 4 && guard < 80) {
      guard++;
      let candidate = '';
      if (hideCount === 1) {
        const avoid = new Set([hiddenChars[0]]);
        candidate = buildLetterDistractorChar(hiddenChars[0], avoid);
      } else {
        const c1 = buildLetterDistractorChar(hiddenChars[0], new Set());
        const c2 = buildLetterDistractorChar(hiddenChars[1], new Set());
        candidate = c1 + ' , ' + c2;
      }
      if (!choiceSet.has(candidate)) {
        choiceSet.add(candidate);
        choices.push(candidate);
      }
    }

    return {
      mode: 'letters',
      fullEn: en,
      he: wordObj.he || '',
      emoji: wordObj.emoji || '',
      hiddenIndices: chosenIndices,
      hiddenChars: chosenIndices.map(function (idx) { return en[idx]; }),
      correctChoice: correctLabel,
      choices: safeShuffle(choices)
    };
  }

  function buildSentenceItem(sentenceObj, unitWords) {
    const en = String(sentenceObj.en || '').trim();
    const unitSingleSet = new Set();
    for (let i = 0; i < unitWords.length; i++) {
      const w = String(unitWords[i].en || '').trim();
      if (w && !/\s/.test(w)) unitSingleSet.add(w.toLowerCase());
    }

    const tokenMatches = [];
    const regex = /[A-Za-z]+(?:'[A-Za-z]+)?/g;
    let m;
    while ((m = regex.exec(en)) !== null) {
      tokenMatches.push({
        word: m[0],
        start: m.index,
        end: m.index + m[0].length
      });
    }

    if (!tokenMatches.length) return null;

    // Prefer longest word from unit vocabulary; else longest non-stopword; else longest word
    let chosen = null;
    const vocabMatches = tokenMatches.filter(function (t) {
      return unitSingleSet.has(t.word.toLowerCase());
    });
    if (vocabMatches.length) {
      vocabMatches.sort(function (a, b) { return b.word.length - a.word.length; });
      chosen = vocabMatches[0];
    } else {
      const contentMatches = tokenMatches.filter(function (t) {
        return t.word.length >= 3 && !STOPWORDS.has(t.word.toLowerCase());
      });
      const pool = contentMatches.length ? contentMatches : tokenMatches;
      pool.sort(function (a, b) { return b.word.length - a.word.length; });
      chosen = pool[0];
    }

    const correctWord = chosen.word;
    const distractors = pickDistinctWordDistractors(
      new Set([correctWord.toLowerCase()]),
      3,
      true
    ).map(function (w) {
      return matchCase(correctWord, w);
    });

    const choices = safeShuffle([correctWord].concat(distractors.slice(0, 3)));
    const matchedUnitWord = unitWords.find(function (w) {
      return w && w.en && w.en.trim().toLowerCase() === correctWord.toLowerCase();
    });

    return {
      mode: 'sentence',
      fullEn: en,
      he: sentenceObj.he || '',
      emoji: sentenceObj.emoji || (matchedUnitWord && matchedUnitWord.emoji) || '✨',
      beforeText: en.slice(0, chosen.start),
      afterText: en.slice(chosen.end),
      correctChoice: correctWord,
      choices: choices
    };
  }

  function buildFillDeck() {
    const unitWords = getActiveUnitWords();
    const eligibleWords = safeShuffle(
      unitWords.filter(function (w) {
        return String(w.en || '').replace(/\s+/g, '').length >= 3;
      })
    );
    const wordPool = eligibleWords.length ? eligibleWords : safeShuffle(FALLBACK_WORDS);
    const sentencePool = safeShuffle(getActiveUnitSentences());

    const deck = [];
    let wIdx = 0;
    let sIdx = 0;

    for (let i = 0; i < FILL_TOTAL_ROUNDS; i++) {
      const wantSentence = (i % 2 === 1) && sentencePool.length > 0;
      if (wantSentence) {
        const sObj = sentencePool[sIdx % sentencePool.length];
        sIdx++;
        const item = buildSentenceItem(sObj, unitWords);
        if (item) {
          deck.push(item);
          continue;
        }
      }
      const wObj = wordPool[wIdx % wordPool.length];
      wIdx++;
      deck.push(buildLettersItem(wObj));
    }

    return deck;
  }

  function renderFillBlankHtml(item, filled) {
    if (item.mode === 'letters') {
      const idxMap = {};
      for (let i = 0; i < item.hiddenIndices.length; i++) {
        idxMap[item.hiddenIndices[i]] = item.hiddenChars[i];
      }
      let html = '';
      for (let i = 0; i < item.fullEn.length; i++) {
        if (Object.prototype.hasOwnProperty.call(idxMap, i)) {
          const ch = filled ? escapeHtml(idxMap[i]) : '_';
          html += '<span class="fill-slot' + (filled ? ' filled' : '') + '">' + ch + '</span>';
        } else {
          html += escapeHtml(item.fullEn[i]);
        }
      }
      return html;
    }

    const slotText = filled ? escapeHtml(item.correctChoice) : '___';
    return (
      escapeHtml(item.beforeText) +
      '<span class="fill-slot' + (filled ? ' filled' : '') + '">' + slotText + '</span>' +
      escapeHtml(item.afterText)
    );
  }

  function renderFillRound() {
    clearFillTimers();
    stopArcadeMic();

    const progressEl = $('fill-progress-label');
    const badgeEl = $('fill-mode-badge');
    const promptEl = $('fill-he-prompt');
    const displayEl = $('fill-blank-display');
    const gridEl = $('fill-choices-grid');
    const voiceBox = $('fill-voice-box');
    const feedbackEl = $('feedback-fill');

    if (voiceBox) voiceBox.classList.add('hidden');
    hideFeedback(feedbackEl);

    if (fillState.index >= fillState.deck.length) {
      if (progressEl) progressEl.textContent = 'הושלם! ' + FILL_TOTAL_ROUNDS + ' מתוך ' + FILL_TOTAL_ROUNDS + ' 🎉';
      if (badgeEl) badgeEl.textContent = '🏆 אלופי ההשלמות!';
      if (promptEl) promptEl.textContent = 'כל הכבוד! סיימתם את כל 8 הסבבים!';
      if (displayEl) displayEl.innerHTML = '<span class="fill-slot filled">MISSION COMPLETE!</span>';
      if (gridEl) gridEl.innerHTML = '';
      safeConfetti();
      safeCosmo('וואו! סיימתם את כל 8 סבבי ההשלמה! רוצים עוד סבב?');
      showFeedback(
        feedbackEl,
        'success',
        '🎉 מדהים! השלמתם 8 מתוך 8 סבבים בהצלחה! ' +
        '<div style="margin-top:10px;">' +
        '<button type="button" class="btn btn-gold btn-sm" id="btn-fill-play-again">🎲 התחילו 8 סבבים חדשים</button>' +
        '</div>'
      );
      const againBtn = $('btn-fill-play-again');
      if (againBtn) {
        againBtn.addEventListener('click', initFillGame);
      }
      return;
    }

    const item = fillState.deck[fillState.index];
    fillState.locked = false;
    fillState.awaitingVoice = false;

    if (progressEl) {
      progressEl.textContent = 'סבב ' + (fillState.index + 1) + ' מתוך ' + fillState.deck.length;
    }
    if (badgeEl) {
      badgeEl.textContent = item.mode === 'letters' ? '🧩 אותיות חסרות' : '📝 השלמת משפט';
    }
    if (promptEl) {
      promptEl.textContent = item.mode === 'letters'
        ? 'השלימו את האותיות החסרות: "' + item.he + '"'
        : 'השלימו את המילה החסרה: "' + item.he + '"';
    }
    if (displayEl) {
      displayEl.innerHTML = renderFillBlankHtml(item, false);
    }

    if (gridEl) {
      gridEl.innerHTML = '';
      for (let i = 0; i < item.choices.length; i++) {
        const choiceText = item.choices[i];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'battery-choice-btn choice-btn ltr';
        btn.textContent = choiceText; // Pure text ONLY — ZERO emojis!
        btn.addEventListener('click', function () {
          handleFillChoiceClick(choiceText, btn);
        });
        gridEl.appendChild(btn);
      }
    }
  }

  function handleFillChoiceClick(choiceText, btnEl) {
    if (fillState.locked || fillState.awaitingVoice) return;
    const item = fillState.deck[fillState.index];
    if (!item) return;

    const feedbackEl = $('feedback-fill');

    if (choiceText !== item.correctChoice) {
      triggerWobble(btnEl);
      btnEl.classList.add('wrong');
      setTimeout(function () { btnEl.classList.remove('wrong'); }, 500);
      showFeedback(feedbackEl, 'error', '🤔 כמעט! הקשיבו לרמז באנגלית ונסו שוב!');
      safeSpeak(item.fullEn, 0.75);
      return;
    }

    // Correct choice!
    fillState.locked = true;
    btnEl.classList.add('correct');

    const gridEl = $('fill-choices-grid');
    if (gridEl) {
      const allBtns = gridEl.querySelectorAll('button');
      for (let i = 0; i < allBtns.length; i++) {
        allBtns[i].disabled = true;
      }
    }

    const displayEl = $('fill-blank-display');
    if (displayEl) {
      displayEl.innerHTML = renderFillBlankHtml(item, true);
    }

    const needsVoice = (item.mode === 'sentence') || (fillState.index % 3 === 2);
    const emojiPrefix = item.emoji ? item.emoji + ' ' : '🌟 ';

    if (needsVoice) {
      fillState.awaitingVoice = true;
      showFeedback(
        feedbackEl,
        'success',
        emojiPrefix + 'נכון מאוד! <strong class="ltr">' + escapeHtml(item.fullEn) + '</strong> — עכשיו קראו בקול באנגלית לבונוס!'
      );
      const voiceTarget = $('fill-voice-target');
      const voiceBox = $('fill-voice-box');
      if (voiceTarget) voiceTarget.textContent = item.fullEn;
      if (voiceBox) voiceBox.classList.remove('hidden');
      safeSpeak(item.fullEn, 0.85);
    } else {
      awardArcadeReward(4, 1, 40);
      showFeedback(
        feedbackEl,
        'success',
        emojiPrefix + 'כל הכבוד! <strong class="ltr">' + escapeHtml(item.fullEn) + '</strong> = ' + escapeHtml(item.he) + ' (+4 🪙, +1 ⭐)'
      );
      safeSpeak(item.fullEn, 0.9);
      fillState.nextTimer = setTimeout(function () {
        fillState.index++;
        renderFillRound();
      }, 1000);
    }
  }

  function handleFillSpeech(spokenText, simMode) {
    if (!fillState.awaitingVoice) return;
    const item = fillState.deck[fillState.index];
    if (!item) return;

    const feedbackEl = $('feedback-fill');
    const result = runArcadeSpeechEval(item.fullEn, spokenText, simMode);

    if (result.stars >= 2) {
      fillState.awaitingVoice = false;
      const voiceBox = $('fill-voice-box');
      if (voiceBox) voiceBox.classList.add('hidden');

      awardArcadeReward(8, 2, 80);
      const emojiPrefix = item.emoji ? item.emoji + ' ' : '🌟 ';
      const starIcons = '⭐'.repeat(Math.min(3, Math.max(2, result.stars)));
      showFeedback(
        feedbackEl,
        'success',
        emojiPrefix + 'הגייה נהדרת! ' + starIcons + ' <strong class="ltr">' + escapeHtml(item.fullEn) + '</strong> (+8 🪙, +2 ⭐)'
      );
      fillState.nextTimer = setTimeout(function () {
        fillState.index++;
        renderFillRound();
      }, 1000);
    } else {
      showFeedback(
        feedbackEl,
        'error',
        '🐢 לאט לאט כמו צב! הקשיבו ונסו לקרוא שוב: <strong class="ltr">' + escapeHtml(item.fullEn) + '</strong>'
      );
      safeSpeak(item.fullEn, 0.72);
    }
  }

  function initFillGame() {
    clearFillTimers();
    stopArcadeMic();
    fillState.deck = buildFillDeck();
    fillState.index = 0;
    fillState.locked = false;
    fillState.awaitingVoice = false;
    renderFillRound();
  }

  /* --------------------------------------------------------------------------
   * GAME 2: Asteroid Word Defense (#arcade-panel-asteroids)
   * ------------------------------------------------------------------------ */
  function stopAsteroidLoop() {
    if (astState.rafId !== null) {
      cancelAnimationFrame(astState.rafId);
      astState.rafId = null;
    }
    astState.lastFrameTs = 0;
  }

  function clearAsteroidTimers() {
    if (astState.nextTimer) {
      clearTimeout(astState.nextTimer);
      astState.nextTimer = null;
    }
    if (astState.laserTimer) {
      clearTimeout(astState.laserTimer);
      astState.laserTimer = null;
    }
  }

  function resetAsteroidState() {
    stopAsteroidLoop();
    clearAsteroidTimers();
    stopArcadeMic();
    astState.wave = 0;
    astState.running = false;
    astState.paused = false;
    astState.completed = false;
    astState.waveLocked = false;
    astState.awaitingVoice = false;
    astState.speedMultiplier = 1;
    astState.targetWord = null;
    astState.bossRockEl = null;
    astState.usedTargets = new Set();
    astState.rocks = [];
    astState.pendingNextWave = null;

    const layer = $('asteroid-layer');
    if (layer) layer.innerHTML = '';
    const laser = $('asteroid-laser');
    if (laser) laser.classList.add('hidden');
    const voiceBox = $('ast-voice-box');
    if (voiceBox) voiceBox.classList.add('hidden');
    hideFeedback($('feedback-ast'));

    const waveLabel = $('ast-wave-label');
    if (waveLabel) waveLabel.textContent = 'גל 1/' + AST_TOTAL_WAVES;
    const targetText = $('ast-target-text');
    if (targetText) targetText.textContent = 'לחצו "התחל" ליירט מטאורים!';
  }

  function isAudioOnlyMode() {
    const chk = $('ast-audio-only');
    return !!(chk && chk.checked);
  }

  function updateAstTargetPrompt(autoSpeakIfAudioOnly) {
    const targetEl = $('ast-target-text');
    if (!targetEl || !astState.targetWord) return;
    const isGolden = astState.wave === 3 || astState.wave === 6;
    if (isAudioOnlyMode()) {
      targetEl.textContent = (isGolden ? '🌟 בוס זהב! ' : '') + '🎧 הקשיבו למילה באנגלית ויירטו את המטאור!';
      if (autoSpeakIfAudioOnly) {
        safeSpeak(astState.targetWord.en, 0.85);
      }
    } else {
      targetEl.textContent = (isGolden ? '🌟 בוס זהב! ' : '') + 'יירטו: "' + (astState.targetWord.he || astState.targetWord.en) + '"';
    }
  }

  function fireLaserAtRock(rockEl) {
    const arena = $('asteroid-arena');
    const cannon = $('asteroid-cannon');
    const laser = $('asteroid-laser');
    if (!arena || !cannon || !laser || !rockEl) return;

    const arenaRect = arena.getBoundingClientRect();
    const cannonRect = cannon.getBoundingClientRect();
    const rockRect = rockEl.getBoundingClientRect();

    const cx = (cannonRect.left + cannonRect.width / 2) - arenaRect.left;
    const cy = (cannonRect.top + cannonRect.height / 2) - arenaRect.top;
    const rx = (rockRect.left + rockRect.width / 2) - arenaRect.left;
    const ry = (rockRect.top + rockRect.height / 2) - arenaRect.top;

    const dx = rx - cx;
    const dy = ry - cy;
    const dist = Math.max(20, Math.hypot(dx, dy));
    const angleDeg = Math.atan2(dx, -dy) * (180 / Math.PI);

    laser.style.left = cx + 'px';
    laser.style.top = (cy - dist) + 'px';
    laser.style.height = dist + 'px';
    laser.style.transformOrigin = '50% 100%';
    laser.style.transform = 'translateX(-50%) rotate(' + angleDeg.toFixed(1) + 'deg)';
    laser.classList.remove('hidden');

    if (astState.laserTimer) clearTimeout(astState.laserTimer);
    astState.laserTimer = setTimeout(function () {
      laser.classList.add('hidden');
    }, 280);
  }

  function pickAsteroidWaveWords() {
    const unitWords = getActiveUnitWords();
    let unused = unitWords.filter(function (w) {
      return !astState.usedTargets.has(String(w.en).trim().toLowerCase());
    });
    if (!unused.length) {
      astState.usedTargets.clear();
      unused = unitWords.slice();
    }
    const target = safeShuffle(unused)[0];
    astState.usedTargets.add(String(target.en).trim().toLowerCase());

    const distractors = pickDistinctWordDistractors(
      new Set([String(target.en).trim().toLowerCase()]),
      3,
      false
    ).map(function (enText) {
      return { en: enText, he: '', emoji: '' };
    });

    const fourWords = safeShuffle([target].concat(distractors.slice(0, 3)));
    return { target: target, fourWords: fourWords };
  }

  function spawnAsteroidWave(keepTarget) {
    stopAsteroidLoop();
    clearAsteroidTimers();
    stopArcadeMic();

    const layer = $('asteroid-layer');
    const voiceBox = $('ast-voice-box');
    const waveLabel = $('ast-wave-label');
    if (voiceBox) voiceBox.classList.add('hidden');

    if (astState.wave > AST_TOTAL_WAVES) {
      astState.running = false;
      astState.completed = true;
      astState.paused = false;
      if (layer) layer.innerHTML = '';
      if (waveLabel) waveLabel.textContent = 'הושלם! ' + AST_TOTAL_WAVES + '/' + AST_TOTAL_WAVES + ' 🏆';
      const targetText = $('ast-target-text');
      if (targetText) targetText.textContent = '🏆 כל הכבוד! השלמתם את כל 6 הגלים!';
      safeConfetti();
      safeCosmo('מדהים! הגנתם על החללית וניצחתם את כל 6 הגלים!');
      showFeedback(
        $('feedback-ast'),
        'success',
        '🚀 ניצחון אדיר! יירטתם את כל 6 גלי המטאורים! לחצו על "🚀 התחל / גל חדש" למשימה חדשה!'
      );
      return;
    }

    const isGoldenWave = astState.wave === 3 || astState.wave === 6;
    if (waveLabel) {
      waveLabel.textContent = 'גל ' + astState.wave + '/' + AST_TOTAL_WAVES + (isGoldenWave ? ' 🌟' : '');
    }

    let fourWords;
    if (keepTarget && astState.targetWord) {
      const distractors = pickDistinctWordDistractors(
        new Set([String(astState.targetWord.en).trim().toLowerCase()]),
        3,
        false
      ).map(function (enText) {
        return { en: enText, he: '', emoji: '' };
      });
      fourWords = safeShuffle([astState.targetWord].concat(distractors.slice(0, 3)));
    } else {
      const picked = pickAsteroidWaveWords();
      astState.targetWord = picked.target;
      fourWords = picked.fourWords;
    }

    astState.running = true;
    astState.paused = false;
    astState.completed = false;
    astState.waveLocked = false;
    astState.awaitingVoice = false;
    astState.bossRockEl = null;
    astState.rocks = [];

    if (!keepTarget) {
      hideFeedback($('feedback-ast'));
    }

    updateAstTargetPrompt(true);

    if (layer) {
      layer.innerHTML = '';
      const staggeredYs = safeShuffle(AST_STAGGER_Y);
      const targetLower = String(astState.targetWord.en).trim().toLowerCase();

      for (let i = 0; i < fourWords.length; i++) {
        const w = fourWords[i];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'asteroid-rock ltr' + (isGoldenWave ? ' golden-boss' : '');
        btn.textContent = w.en; // Pure English text ONLY — ZERO emojis!
        const lanePct = AST_LANES_PCT[i % AST_LANES_PCT.length];
        const startY = staggeredYs[i % staggeredYs.length];
        btn.style.left = lanePct + '%';
        btn.style.top = startY + 'px';

        const isCorrect = String(w.en).trim().toLowerCase() === targetLower;
        const baseSpeed = 22 + Math.random() * 6; // 22-28 px/sec

        const rockObj = {
          el: btn,
          word: w,
          isCorrect: isCorrect,
          y: startY,
          speed: baseSpeed * astState.speedMultiplier
        };
        astState.rocks.push(rockObj);

        btn.addEventListener('click', function () {
          handleAsteroidClick(rockObj);
        });

        layer.appendChild(btn);
      }
    }

    if (isArcadeVisible && activeGame === 'asteroids') {
      startAsteroidLoop();
    }
  }

  function handleAsteroidClick(rockObj) {
    if (!astState.running || astState.waveLocked || astState.awaitingVoice) return;
    const target = astState.targetWord;
    if (!target) return;

    const feedbackEl = $('feedback-ast');

    if (!rockObj.isCorrect) {
      triggerWobble(rockObj.el);
      safeSpeak(target.en, 0.75);
      showFeedback(feedbackEl, 'error', '☄️ לא המטאור הזה! הקשיבו טוב ונסו שוב!');
      return;
    }

    const isGoldenWave = astState.wave === 3 || astState.wave === 6;
    fireLaserAtRock(rockObj.el);

    if (isGoldenWave) {
      astState.paused = true;
      astState.awaitingVoice = true;
      astState.bossRockEl = rockObj.el;
      stopAsteroidLoop();

      const voiceWord = $('ast-voice-word');
      const voiceBox = $('ast-voice-box');
      if (voiceWord) voiceWord.textContent = target.en;
      if (voiceBox) voiceBox.classList.remove('hidden');

      showFeedback(
        feedbackEl,
        'info',
        '🌟 פגעתם במטאור הזהב! עכשיו אמרו את המילה <strong class="ltr">' + escapeHtml(target.en) + '</strong> בקול לבונוס x3!'
      );
      safeSpeak(target.en, 0.85);
    } else {
      astState.waveLocked = true;
      stopAsteroidLoop();
      rockObj.el.classList.add('exploded');
      rockObj.el.disabled = true;

      awardArcadeReward(5, 1, 50);
      safeSpeak(target.en, 0.9);

      const emojiPrefix = target.emoji ? target.emoji + ' ' : '💥 ';
      showFeedback(
        feedbackEl,
        'success',
        emojiPrefix + 'בול פגיעה! <strong class="ltr">' + escapeHtml(target.en) + '</strong> = ' + escapeHtml(target.he) + ' (+5 🪙, +1 ⭐)'
      );

      astState.pendingNextWave = 'next';
      astState.nextTimer = setTimeout(function () {
        astState.nextTimer = null;
        astState.pendingNextWave = null;
        astState.wave++;
        astState.speedMultiplier = 1;
        spawnAsteroidWave(false);
      }, 900);
    }
  }

  function handleAstSpeech(spokenText, simMode) {
    if (!astState.awaitingVoice || !astState.targetWord) return;
    const target = astState.targetWord;
    const feedbackEl = $('feedback-ast');
    const result = runArcadeSpeechEval(target.en, spokenText, simMode);

    if (result.stars >= 2) {
      astState.awaitingVoice = false;
      astState.waveLocked = true;

      const voiceBox = $('ast-voice-box');
      if (voiceBox) voiceBox.classList.add('hidden');

      if (astState.bossRockEl) {
        fireLaserAtRock(astState.bossRockEl);
        astState.bossRockEl.classList.add('exploded');
        astState.bossRockEl.disabled = true;
      }

      awardArcadeReward(15, 3, 150);
      const emojiPrefix = target.emoji ? target.emoji + ' ' : '🌟 ';
      showFeedback(
        feedbackEl,
        'success',
        emojiPrefix + 'בום! פיצוץ זהב x3! <strong class="ltr">' + escapeHtml(target.en) + '</strong> = ' + escapeHtml(target.he) + ' (+15 🪙, +3 ⭐)'
      );

      astState.pendingNextWave = 'next';
      astState.nextTimer = setTimeout(function () {
        astState.nextTimer = null;
        astState.pendingNextWave = null;
        astState.wave++;
        astState.speedMultiplier = 1;
        spawnAsteroidWave(false);
      }, 900);
    } else {
      showFeedback(
        feedbackEl,
        'error',
        '🐢 כמעט! אמרו לאט וברור: <strong class="ltr">' + escapeHtml(target.en) + '</strong>'
      );
      safeSpeak(target.en, 0.72);
    }
  }

  function handleTurtleShieldCatch() {
    astState.waveLocked = true;
    stopAsteroidLoop();
    const target = astState.targetWord;

    showFeedback(
      $('feedback-ast'),
      'info',
      '🐢 מגן הצב עצר את המטאורים! בואו ננסה שוב את הגל לאט יותר'
    );
    if (target) safeSpeak(target.en, 0.75);

    astState.speedMultiplier = Math.max(0.55, astState.speedMultiplier * 0.8);
    astState.pendingNextWave = 'retry';
    astState.nextTimer = setTimeout(function () {
      astState.nextTimer = null;
      if (isArcadeVisible && activeGame === 'asteroids') {
        astState.pendingNextWave = null;
        spawnAsteroidWave(true);
      }
    }, 1200);
  }

  function asteroidFrame(now) {
    if (!isArcadeVisible || activeGame !== 'asteroids' || !astState.running || astState.paused || astState.waveLocked || astState.completed) {
      astState.rafId = null;
      return;
    }

    if (!astState.lastFrameTs) {
      astState.lastFrameTs = now;
    }
    const dt = Math.min(0.05, Math.max(0, (now - astState.lastFrameTs) / 1000));
    astState.lastFrameTs = now;

    const arena = $('asteroid-arena');
    const arenaHeight = (arena && arena.clientHeight) ? arena.clientHeight : 340;
    const shieldLimit = arenaHeight - 58;

    let hitShield = false;
    for (let i = 0; i < astState.rocks.length; i++) {
      const r = astState.rocks[i];
      r.y += r.speed * dt;
      r.el.style.top = r.y.toFixed(1) + 'px';
      if (r.y >= shieldLimit) {
        hitShield = true;
      }
    }

    if (hitShield) {
      handleTurtleShieldCatch();
      return;
    }

    astState.rafId = requestAnimationFrame(asteroidFrame);
  }

  function startAsteroidLoop() {
    if (astState.rafId !== null) return;
    if (!isArcadeVisible || activeGame !== 'asteroids' || !astState.running || astState.paused || astState.waveLocked || astState.completed) {
      return;
    }
    astState.lastFrameTs = 0;
    astState.rafId = requestAnimationFrame(asteroidFrame);
  }

  function startAsteroidGame() {
    resetAsteroidState();
    astState.wave = 1;
    astState.speedMultiplier = 1;
    spawnAsteroidWave(false);
  }

  /* --------------------------------------------------------------------------
   * GAME 3: Zorg's Silly Translator (#arcade-panel-zorg)
   * ------------------------------------------------------------------------ */
  function clearZorgTimers() {
    if (zorgState.nextTimer) {
      clearTimeout(zorgState.nextTimer);
      zorgState.nextTimer = null;
    }
  }

  function buildZorgCase(sentenceObj, unitWords) {
    const rawWords = (Array.isArray(sentenceObj.words) && sentenceObj.words.length)
      ? sentenceObj.words.slice()
      : String(sentenceObj.en || '').replace(/[.!?]+$/g, '').split(/\s+/).filter(Boolean);

    if (!rawWords.length) return null;

    // Pick targetWordIdx: length >= 3 and not in STOPWORDS; fallback to longest word
    const validIndices = [];
    let longestIdx = 0;
    let longestLen = -1;

    for (let i = 0; i < rawWords.length; i++) {
      const cleaned = cleanAlphaWord(rawWords[i]);
      if (cleaned.length > longestLen) {
        longestLen = cleaned.length;
        longestIdx = i;
      }
      if (cleaned.length >= 3 && !STOPWORDS.has(cleaned.toLowerCase())) {
        validIndices.push(i);
      }
    }

    const targetWordIdx = validIndices.length
      ? safeShuffle(validIndices)[0]
      : longestIdx;

    const correctWordRaw = rawWords[targetWordIdx];
    const correctClean = cleanAlphaWord(correctWordRaw) || correctWordRaw;

    const sentenceWordSet = new Set();
    for (let i = 0; i < rawWords.length; i++) {
      const c = cleanAlphaWord(rawWords[i]).toLowerCase();
      if (c) sentenceWordSet.add(c);
    }

    // Pick funny wrong single-word replacement from active unit's words (different from all sentence words)
    const singleUnitWords = safeShuffle(
      unitWords
        .map(function (w) { return String(w.en || '').trim(); })
        .filter(function (en) {
          return en && !/\s/.test(en) && !sentenceWordSet.has(cleanAlphaWord(en).toLowerCase());
        })
    );

    let sillyBase = singleUnitWords[0];
    if (!sillyBase) {
      const fb = safeShuffle(FUNNY_FALLBACK_SINGLE_WORDS).find(function (w) {
        return !sentenceWordSet.has(w.toLowerCase());
      });
      sillyBase = fb || 'banana';
    }
    const sillyWord = matchCase(correctWordRaw, sillyBase);

    // Build 4 replacement choices for Step 2 (1 correct + 3 distinct single English words)
    const excludeForReplace = new Set([
      correctClean.toLowerCase(),
      cleanAlphaWord(sillyWord).toLowerCase()
    ]);
    const wrongReplacements = pickDistinctWordDistractors(excludeForReplace, 3, true).map(function (w) {
      return matchCase(correctClean, w);
    });
    const replaceChoices = safeShuffle([correctClean].concat(wrongReplacements.slice(0, 3)));

    return {
      sentence: sentenceObj,
      words: rawWords,
      targetWordIdx: targetWordIdx,
      correctWord: correctWordRaw,
      correctChoice: correctClean,
      sillyWord: sillyWord,
      replaceChoices: replaceChoices
    };
  }

  function buildZorgCases() {
    const unitWords = getActiveUnitWords();
    let sentences = safeShuffle(getActiveUnitSentences());

    if (!sentences.length) {
      sentences = safeShuffle(unitWords).slice(0, ZORG_TOTAL_CASES).map(function (w) {
        const en = 'I see a ' + w.en + '.';
        return {
          en: en,
          he: 'אני רואה ' + (w.he || w.en),
          words: ['I', 'see', 'a', w.en]
        };
      });
    }

    const cases = [];
    for (let i = 0; i < ZORG_TOTAL_CASES; i++) {
      const sObj = sentences[i % sentences.length];
      const built = buildZorgCase(sObj, unitWords);
      if (built) cases.push(built);
    }
    return cases;
  }

  function renderZorgCase() {
    clearZorgTimers();
    stopArcadeMic();

    const caseLabel = $('zorg-case-label');
    const stepBadge = $('zorg-step-badge');
    const heGoal = $('zorg-he-goal');
    const tilesEl = $('zorg-sentence-tiles');
    const replaceBox = $('zorg-replace-box');
    const voiceBox = $('zorg-voice-box');
    const feedbackEl = $('feedback-zorg');

    if (replaceBox) replaceBox.classList.add('hidden');
    if (voiceBox) voiceBox.classList.add('hidden');
    hideFeedback(feedbackEl);

    if (zorgState.index >= zorgState.cases.length) {
      if (caseLabel) caseLabel.textContent = 'הושלם! ' + ZORG_TOTAL_CASES + ' מתוך ' + ZORG_TOTAL_CASES + ' 🎉';
      if (stepBadge) stepBadge.textContent = '🏆 כל התיקים פוענחו!';
      if (heGoal) heGoal.textContent = 'זורג סוף סוף מדבר אנגלית מושלמת בזכותכם!';
      if (tilesEl) tilesEl.innerHTML = '';
      safeConfetti();
      safeCosmo('כל הכבוד בלשי חלל! תיקנתם לזורג את כל 6 המשפטים!');
      showFeedback(
        feedbackEl,
        'success',
        '👾🎉 מדהים! פענחתם את כל 6 תיקי הבלשות של זורג! ' +
        '<div style="margin-top:10px;">' +
        '<button type="button" class="btn btn-gold btn-sm" id="btn-zorg-play-again">🎲 6 תיקים חדשים</button>' +
        '</div>'
      );
      const againBtn = $('btn-zorg-play-again');
      if (againBtn) {
        againBtn.addEventListener('click', initZorgGame);
      }
      return;
    }

    const c = zorgState.cases[zorgState.index];
    zorgState.step = 1;

    if (caseLabel) {
      caseLabel.textContent = 'תיק בלשות ' + (zorgState.index + 1) + ' מתוך ' + zorgState.cases.length;
    }
    if (stepBadge) {
      stepBadge.textContent = 'שלב 1: תפסו את המילה המצחיקה!';
    }
    if (heGoal) {
      heGoal.textContent = '"' + (c.sentence.he || '') + '"';
    }

    if (tilesEl) {
      tilesEl.innerHTML = '';
      for (let i = 0; i < c.words.length; i++) {
        const displayWord = i === c.targetWordIdx ? c.sillyWord : c.words[i];
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'zorg-word-tile';
        tile.dataset.wordIdx = String(i);
        tile.textContent = displayWord; // Pure English words ONLY — ZERO emojis!
        tile.addEventListener('click', function () {
          handleZorgTileClick(i, displayWord, tile);
        });
        tilesEl.appendChild(tile);
      }
    }
  }

  function handleZorgTileClick(wordIdx, displayWord, tileEl) {
    if (zorgState.step !== 1) return;
    const c = zorgState.cases[zorgState.index];
    if (!c) return;

    const feedbackEl = $('feedback-zorg');

    if (wordIdx !== c.targetWordIdx) {
      triggerWobble(tileEl);
      showFeedback(
        feedbackEl,
        'info',
        'לא זאת! המילה "<strong class="ltr">' + escapeHtml(displayWord) + '</strong>" דווקא נכונה — חפשו את המילה המצחיקה של זורג!'
      );
      return;
    }

    // Found the silly word! Move to Step 2
    zorgState.step = 2;
    tileEl.classList.add('silly-found');
    hideFeedback(feedbackEl);

    const stepBadge = $('zorg-step-badge');
    if (stepBadge) stepBadge.textContent = 'שלב 2: בחרו את המילה הנכונה!';

    const replacePrompt = $('zorg-replace-prompt');
    if (replacePrompt) {
      replacePrompt.textContent = 'תפסתם את הטעות! 🔍 במה מחליפים את "' + c.sillyWord + '"?';
    }

    const replaceGrid = $('zorg-replace-grid');
    if (replaceGrid) {
      replaceGrid.innerHTML = '';
      for (let i = 0; i < c.replaceChoices.length; i++) {
        const choiceWord = c.replaceChoices[i];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'battery-choice-btn choice-btn ltr';
        btn.textContent = choiceWord; // Pure English text ONLY — ZERO emojis!
        btn.addEventListener('click', function () {
          handleZorgReplaceClick(choiceWord, btn);
        });
        replaceGrid.appendChild(btn);
      }
    }

    const replaceBox = $('zorg-replace-box');
    if (replaceBox) replaceBox.classList.remove('hidden');
  }

  function handleZorgReplaceClick(choiceWord, btnEl) {
    if (zorgState.step !== 2) return;
    const c = zorgState.cases[zorgState.index];
    if (!c) return;

    const feedbackEl = $('feedback-zorg');

    if (choiceWord.toLowerCase() !== c.correctChoice.toLowerCase()) {
      triggerWobble(btnEl);
      btnEl.classList.add('wrong');
      setTimeout(function () { btnEl.classList.remove('wrong'); }, 500);
      showFeedback(
        feedbackEl,
        'error',
        '🤔 לא בדיוק! קראו שוב מה זורג רצה להגיד בעברית ונסו מילה אחרת!'
      );
      return;
    }

    // Right replacement! Move to Step 3
    zorgState.step = 3;
    btnEl.classList.add('correct');

    const tilesEl = $('zorg-sentence-tiles');
    if (tilesEl) {
      const targetTile = tilesEl.querySelector('[data-word-idx="' + c.targetWordIdx + '"]');
      if (targetTile) {
        targetTile.textContent = c.correctWord;
        targetTile.classList.remove('silly-found');
        targetTile.classList.add('fixed-word');
      }
    }

    const replaceBox = $('zorg-replace-box');
    if (replaceBox) replaceBox.classList.add('hidden');

    const stepBadge = $('zorg-step-badge');
    if (stepBadge) stepBadge.textContent = 'שלב 3: למדו את זורג בקול!';

    const voiceTarget = $('zorg-voice-target');
    if (voiceTarget) voiceTarget.textContent = c.sentence.en;

    const voiceBox = $('zorg-voice-box');
    if (voiceBox) voiceBox.classList.remove('hidden');

    showFeedback(
      feedbackEl,
      'success',
      '✨ תיקון מעולה! עכשיו קראו לזורג את המשפט המתוקן בקול באנגלית!'
    );
    safeSpeak(c.sentence.en, 0.85);
  }

  function handleZorgSpeech(spokenText, simMode) {
    if (zorgState.step !== 3) return;
    const c = zorgState.cases[zorgState.index];
    if (!c) return;

    const feedbackEl = $('feedback-zorg');
    const result = runArcadeSpeechEval(c.sentence.en, spokenText, simMode);

    if (result.stars >= 2) {
      zorgState.step = 4;
      const voiceBox = $('zorg-voice-box');
      if (voiceBox) voiceBox.classList.add('hidden');

      awardArcadeReward(10, 3, 100);
      const quote = ZORG_THANKS_QUOTES[zorgState.index % ZORG_THANKS_QUOTES.length];
      showFeedback(
        feedbackEl,
        'success',
        quote + ' (+10 🪙, +3 ⭐)'
      );

      zorgState.nextTimer = setTimeout(function () {
        zorgState.index++;
        renderZorgCase();
      }, 1200);
    } else {
      showFeedback(
        feedbackEl,
        'error',
        '🐢 זורג כמעט הבין! הקשיבו ונסו לקרוא לאט: <strong class="ltr">' + escapeHtml(c.sentence.en) + '</strong>'
      );
      safeSpeak(c.sentence.en, 0.72);
    }
  }

  function initZorgGame() {
    clearZorgTimers();
    stopArcadeMic();
    zorgState.cases = buildZorgCases();
    zorgState.index = 0;
    zorgState.step = 1;
    renderZorgCase();
  }

  /* --------------------------------------------------------------------------
   * Arcade Tab Switching & Event Wiring
   * ------------------------------------------------------------------------ */
  function setActiveArcadeTabUI(gameId) {
    activeGame = VALID_GAMES.indexOf(gameId) !== -1 ? gameId : 'fill';

    for (let i = 0; i < VALID_GAMES.length; i++) {
      const g = VALID_GAMES[i];
      const tab = $('arcade-tab-' + g);
      const panel = $('arcade-panel-' + g);
      const isActive = g === activeGame;
      if (tab) {
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
      }
      if (panel) {
        panel.classList.toggle('active', isActive);
      }
    }
  }

  function switchArcadeTab(gameId) {
    const nextGame = VALID_GAMES.indexOf(gameId) !== -1 ? gameId : 'fill';
    stopArcadeMic();

    if (activeGame === 'asteroids' && nextGame !== 'asteroids') {
      stopAsteroidLoop();
    }

    setActiveArcadeTabUI(nextGame);

    if (nextGame === 'fill') {
      if (!fillState.deck.length) initFillGame();
    } else if (nextGame === 'asteroids') {
      resumeOrInitAsteroids();
    } else if (nextGame === 'zorg') {
      if (!zorgState.cases.length) initZorgGame();
    }
  }

  function resumeOrInitAsteroids() {
    if (astState.pendingNextWave && !astState.nextTimer) {
      const action = astState.pendingNextWave;
      astState.pendingNextWave = null;
      if (action === 'next') {
        astState.wave++;
        astState.speedMultiplier = 1;
        spawnAsteroidWave(false);
      } else {
        spawnAsteroidWave(true);
      }
      return;
    }
    if (!astState.running && !astState.completed && astState.wave === 0) {
      startAsteroidGame();
    } else if (isArcadeVisible && astState.running && !astState.paused && !astState.waveLocked) {
      startAsteroidLoop();
    }
  }

  function wireArcadeEvents() {
    if (domWired) return;
    domWired = true;

    // 3-game switcher tabs
    const tabBtns = document.querySelectorAll('[data-arcade-game]');
    for (let i = 0; i < tabBtns.length; i++) {
      tabBtns[i].addEventListener('click', function () {
        const g = this.getAttribute('data-arcade-game');
        switchArcadeTab(g);
      });
    }

    // Back-to-hub button safety cleanup inside arcade
    const backBtn = document.querySelector('#screen-arcade [data-back-hub]');
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        window.onLeaveSpaceArcade();
      });
    }

    // Game 1 controls
    const btnFillNew = $('btn-fill-new');
    if (btnFillNew) btnFillNew.addEventListener('click', initFillGame);

    const btnFillListen = $('btn-fill-listen');
    if (btnFillListen) {
      btnFillListen.addEventListener('click', function () {
        const item = fillState.deck[fillState.index];
        if (item) safeSpeak(item.fullEn, 0.85);
      });
    }

    const btnFillMic = $('btn-fill-mic');
    if (btnFillMic) {
      btnFillMic.addEventListener('click', function () {
        const item = fillState.deck[fillState.index];
        if (!item || !fillState.awaitingVoice) return;
        startArcadeMic(item.fullEn, btnFillMic, function (spoken) {
          handleFillSpeech(spoken, null);
        });
      });
    }

    // Game 2 controls
    const btnAstStart = $('btn-ast-start');
    if (btnAstStart) btnAstStart.addEventListener('click', startAsteroidGame);

    const btnAstListen = $('btn-ast-listen');
    if (btnAstListen) {
      btnAstListen.addEventListener('click', function () {
        if (astState.targetWord) safeSpeak(astState.targetWord.en, 0.85);
      });
    }

    const chkAstAudioOnly = $('ast-audio-only');
    if (chkAstAudioOnly) {
      chkAstAudioOnly.addEventListener('change', function () {
        updateAstTargetPrompt(chkAstAudioOnly.checked);
      });
    }

    const btnAstMic = $('btn-ast-mic');
    if (btnAstMic) {
      btnAstMic.addEventListener('click', function () {
        if (!astState.awaitingVoice || !astState.targetWord) return;
        startArcadeMic(astState.targetWord.en, btnAstMic, function (spoken) {
          handleAstSpeech(spoken, null);
        });
      });
    }

    // Game 3 controls
    const btnZorgNew = $('btn-zorg-new');
    if (btnZorgNew) btnZorgNew.addEventListener('click', initZorgGame);

    const btnZorgListen = $('btn-zorg-listen');
    if (btnZorgListen) {
      btnZorgListen.addEventListener('click', function () {
        const c = zorgState.cases[zorgState.index];
        if (c) safeSpeak(c.sentence.en, 0.85);
      });
    }

    const btnZorgMic = $('btn-zorg-mic');
    if (btnZorgMic) {
      btnZorgMic.addEventListener('click', function () {
        const c = zorgState.cases[zorgState.index];
        if (!c || zorgState.step !== 3) return;
        startArcadeMic(c.sentence.en, btnZorgMic, function (spoken) {
          handleZorgSpeech(spoken, null);
        });
      });
    }

    // Unified Simulator buttons for all 3 games
    const simBtns = document.querySelectorAll('[data-arcade-sim]');
    for (let i = 0; i < simBtns.length; i++) {
      simBtns[i].addEventListener('click', function () {
        const game = this.getAttribute('data-arcade-sim');
        const simMode = this.getAttribute('data-sim-mode') || 'exact';

        if (game === 'fill') {
          const item = fillState.deck[fillState.index];
          if (!item || !fillState.awaitingVoice) return;
          const spoken = buildSimulatedSpoken(item.fullEn, simMode);
          handleFillSpeech(spoken, simMode);
        } else if (game === 'asteroids') {
          if (!astState.awaitingVoice || !astState.targetWord) return;
          const spoken = buildSimulatedSpoken(astState.targetWord.en, simMode);
          handleAstSpeech(spoken, simMode);
        } else if (game === 'zorg') {
          const c = zorgState.cases[zorgState.index];
          if (!c || zorgState.step !== 3) return;
          const spoken = buildSimulatedSpoken(c.sentence.en, simMode);
          handleZorgSpeech(spoken, simMode);
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
   * Public Window API
   * ------------------------------------------------------------------------ */
  window.openArcadeGame = function (gameId) {
    wireArcadeEvents();
    stopArcadeMic();
    const targetGame = VALID_GAMES.indexOf(gameId) !== -1 ? gameId : 'fill';
    if (activeGame === 'asteroids' && targetGame !== 'asteroids') {
      stopAsteroidLoop();
    }
    setActiveArcadeTabUI(targetGame);
    if (typeof navigateToScreen === 'function') {
      navigateToScreen('screen-arcade');
    }
    window.onEnterSpaceArcade();
  };

  window.onEnterSpaceArcade = function () {
    wireArcadeEvents();
    isArcadeVisible = true;
    updateUnitLabel();
    updateScoreLabel();

    const currentKey = getUnitKey();
    if (builtUnitKey !== currentKey) {
      window.refreshArcadeOnUnitChange();
      return;
    }

    if (activeGame === 'fill') {
      if (!fillState.deck.length) initFillGame();
    } else if (activeGame === 'asteroids') {
      resumeOrInitAsteroids();
    } else if (activeGame === 'zorg') {
      if (!zorgState.cases.length) initZorgGame();
    }
  };

  window.onLeaveSpaceArcade = function () {
    isArcadeVisible = false;
    stopAsteroidLoop();
    clearAsteroidTimers();
    stopArcadeMic();
  };

  window.refreshArcadeOnUnitChange = function () {
    wireArcadeEvents();
    builtUnitKey = getUnitKey();
    updateUnitLabel();
    updateScoreLabel();

    clearFillTimers();
    clearZorgTimers();
    resetAsteroidState();

    initFillGame();
    initZorgGame();

    if (isArcadeVisible && activeGame === 'asteroids') {
      startAsteroidGame();
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireArcadeEvents);
  } else {
    wireArcadeEvents();
  }
})();
