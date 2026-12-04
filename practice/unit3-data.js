/* ============================================================================
 * Unit 3: Exam Mastery — 3 Full 4th-Grade English Exam Packs
 *   - exam1: Original Exam Reconstruction (Tim's Birthday) — 34 items
 *   - exam2: New Practice Exam A (Dana's Sunday)           — 32 items
 *   - exam3: New Practice Exam B (Ben's Kitchen Party)     — 32 items
 * Total: 98 items (34 original + 64 new, >= 8 new items in every single part)
 * ============================================================================ */

const UNIT3_SVG_SCENES = {
  exam1: `
    <svg viewBox="0 0 560 280" class="scene-svg" role="img" aria-label="תמונה לתיאור: חתול על כיסא, שעון ושני ספרים על שולחן, נעליים מתחת לשולחן וכלב בתוך קופסה ליד השולחן">
      <!-- Room background -->
      <rect x="0" y="0" width="560" height="205" fill="#f8fafc" />
      <rect x="0" y="205" width="560" height="75" fill="#e2e8f0" />
      <line x1="0" y1="205" x2="560" y2="205" stroke="#cbd5e1" stroke-width="2" />

      <!-- Chair (left) -->
      <g id="s1-chair">
        <!-- Backrest -->
        <rect x="52" y="88" width="14" height="76" rx="4" fill="#92400e" />
        <rect x="66" y="96" width="54" height="10" rx="3" fill="#b45309" />
        <rect x="66" y="116" width="54" height="10" rx="3" fill="#b45309" />
        <rect x="116" y="88" width="10" height="76" rx="3" fill="#92400e" />
        <!-- Seat -->
        <rect x="52" y="156" width="84" height="14" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2" />
        <!-- Legs -->
        <rect x="58" y="170" width="10" height="58" rx="3" fill="#78350f" />
        <rect x="120" y="170" width="10" height="58" rx="3" fill="#78350f" />
      </g>

      <!-- Cat sitting ON the chair -->
      <g id="s1-cat">
        <!-- Tail -->
        <path d="M 74 148 Q 52 135 58 118" fill="none" stroke="#64748b" stroke-width="7" stroke-linecap="round" />
        <!-- Body -->
        <ellipse cx="96" cy="138" rx="22" ry="20" fill="#94a3b8" stroke="#334155" stroke-width="2" />
        <!-- Belly patch -->
        <ellipse cx="98" cy="142" rx="11" ry="12" fill="#e2e8f0" />
        <!-- Head -->
        <circle cx="96" cy="105" r="18" fill="#94a3b8" stroke="#334155" stroke-width="2" />
        <!-- Ears -->
        <polygon points="81,93 85,74 95,88" fill="#94a3b8" stroke="#334155" stroke-width="2" />
        <polygon points="111,93 107,74 97,88" fill="#94a3b8" stroke="#334155" stroke-width="2" />
        <polygon points="84,90 86,80 92,88" fill="#fda4af" />
        <polygon points="108,90 106,80 100,88" fill="#fda4af" />
        <!-- Face -->
        <circle cx="90" cy="103" r="2.6" fill="#0f172a" />
        <circle cx="102" cy="103" r="2.6" fill="#0f172a" />
        <polygon points="94,108 98,108 96,111" fill="#fb7185" />
        <line x1="76" y1="107" x2="86" y2="108" stroke="#334155" stroke-width="1.5" />
        <line x1="76" y1="112" x2="86" y2="111" stroke="#334155" stroke-width="1.5" />
        <line x1="106" y1="108" x2="116" y2="107" stroke="#334155" stroke-width="1.5" />
        <line x1="106" y1="111" x2="116" y2="112" stroke="#334155" stroke-width="1.5" />
        <!-- Paws -->
        <ellipse cx="87" cy="155" rx="6" ry="4" fill="#cbd5e1" stroke="#334155" stroke-width="1.5" />
        <ellipse cx="105" cy="155" rx="6" ry="4" fill="#cbd5e1" stroke="#334155" stroke-width="1.5" />
      </g>

      <!-- Table (center) -->
      <g id="s1-table">
        <!-- Back legs -->
        <rect x="172" y="136" width="12" height="92" rx="3" fill="#92400e" />
        <rect x="366" y="136" width="12" height="92" rx="3" fill="#92400e" />
        <!-- Tabletop -->
        <polygon points="148,132 396,132 380,108 164,108" fill="#f59e0b" stroke="#78350f" stroke-width="2" />
        <rect x="148" y="132" width="248" height="14" rx="3" fill="#d97706" stroke="#78350f" stroke-width="2" />
        <!-- Front legs -->
        <rect x="158" y="146" width="14" height="94" rx="3" fill="#b45309" stroke="#78350f" stroke-width="1.5" />
        <rect x="372" y="146" width="14" height="94" rx="3" fill="#b45309" stroke="#78350f" stroke-width="1.5" />
      </g>

      <!-- Two Books ON the table -->
      <g id="s1-books">
        <!-- Bottom book -->
        <rect x="192" y="102" width="66" height="16" rx="3" fill="#2563eb" stroke="#1e3a8a" stroke-width="2" />
        <rect x="196" y="106" width="58" height="8" rx="1" fill="#eff6ff" />
        <!-- Top book -->
        <rect x="198" y="88" width="60" height="15" rx="3" fill="#16a34a" stroke="#14532d" stroke-width="2" />
        <rect x="202" y="92" width="52" height="7" rx="1" fill="#f0fdf4" />
      </g>

      <!-- Alarm Clock ON the table -->
      <g id="s1-clock">
        <!-- Bells -->
        <circle cx="305" cy="77" r="8" fill="#ef4444" stroke="#7f1d1d" stroke-width="2" />
        <circle cx="337" cy="77" r="8" fill="#ef4444" stroke="#7f1d1d" stroke-width="2" />
        <!-- Feet -->
        <line x1="308" y1="114" x2="303" y2="120" stroke="#334155" stroke-width="3" stroke-linecap="round" />
        <line x1="334" y1="114" x2="339" y2="120" stroke="#334155" stroke-width="3" stroke-linecap="round" />
        <!-- Body -->
        <circle cx="321" cy="96" r="20" fill="#dc2626" stroke="#7f1d1d" stroke-width="2" />
        <circle cx="321" cy="96" r="15" fill="#ffffff" />
        <!-- Hands -->
        <line x1="321" y1="96" x2="321" y2="85" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" />
        <line x1="321" y1="96" x2="330" y2="96" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="321" cy="96" r="2" fill="#dc2626" />
      </g>

      <!-- Shoes UNDER the table -->
      <g id="s1-shoes">
        <!-- Left shoe -->
        <path d="M 224 232 L 224 214 Q 238 214 246 222 L 266 225 Q 272 227 272 234 L 224 234 Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="2" />
        <rect x="223" y="232" width="50" height="5" rx="2" fill="#f8fafc" stroke="#0c4a6e" stroke-width="1.5" />
        <line x1="242" y1="220" x2="248" y2="223" stroke="#ffffff" stroke-width="2" />
        <!-- Right shoe -->
        <path d="M 284 236 L 284 218 Q 298 218 306 226 L 326 229 Q 332 231 332 238 L 284 238 Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="2" />
        <rect x="283" y="236" width="50" height="5" rx="2" fill="#f8fafc" stroke="#0c4a6e" stroke-width="1.5" />
        <line x1="302" y1="224" x2="308" y2="227" stroke="#ffffff" stroke-width="2" />
      </g>

      <!-- Box NEXT TO the table with Dog IN the box -->
      <g id="s1-box-dog">
        <!-- Back of box -->
        <polygon points="416,192 522,192 508,176 430,176" fill="#a16207" stroke="#713f12" stroke-width="2" />
        <!-- Dog sitting inside -->
        <ellipse cx="468" cy="186" rx="22" ry="18" fill="#d97706" stroke="#78350f" stroke-width="2" />
        <circle cx="466" cy="154" r="19" fill="#f59e0b" stroke="#78350f" stroke-width="2" />
        <!-- Floppy ears -->
        <ellipse cx="446" cy="158" rx="7" ry="14" fill="#92400e" stroke="#78350f" stroke-width="2" />
        <ellipse cx="486" cy="158" rx="7" ry="14" fill="#92400e" stroke="#78350f" stroke-width="2" />
        <!-- Snout & Face -->
        <ellipse cx="466" cy="160" rx="9" ry="7" fill="#fef3c7" />
        <ellipse cx="466" cy="157" rx="4" ry="3" fill="#0f172a" />
        <circle cx="459" cy="149" r="2.5" fill="#0f172a" />
        <circle cx="473" cy="149" r="2.5" fill="#0f172a" />
        <path d="M 462 163 Q 466 167 470 163" fill="none" stroke="#78350f" stroke-width="1.8" />
        <!-- Front paws peeking over box -->
        <ellipse cx="452" cy="192" rx="7" ry="5" fill="#f59e0b" stroke="#78350f" stroke-width="1.8" />
        <ellipse cx="482" cy="192" rx="7" ry="5" fill="#f59e0b" stroke="#78350f" stroke-width="1.8" />
        <!-- Front of box -->
        <rect x="416" y="192" width="106" height="52" rx="3" fill="#ca8a04" stroke="#713f12" stroke-width="2" />
        <line x1="416" y1="208" x2="522" y2="208" stroke="#a16207" stroke-width="2" />
      </g>
    </svg>
  `,

  exam2: `
    <svg viewBox="0 0 560 280" class="scene-svg" role="img" aria-label="תמונה לתיאור חדר: תפוח על השולחן, תיק ליד המיטה, שני ספרים מתחת לכיסא ושלושה עפרונות בתוך קופסה">
      <!-- Room background -->
      <rect x="0" y="0" width="560" height="205" fill="#eff6ff" />
      <rect x="0" y="205" width="560" height="75" fill="#e2e8f0" />
      <line x1="0" y1="205" x2="560" y2="205" stroke="#cbd5e1" stroke-width="2" />

      <!-- Bed (left) -->
      <g id="s2-bed">
        <rect x="20" y="118" width="14" height="114" rx="4" fill="#7c2d12" />
        <rect x="148" y="152" width="12" height="80" rx="4" fill="#7c2d12" />
        <!-- Mattress & blanket -->
        <rect x="34" y="154" width="114" height="36" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="2" />
        <rect x="64" y="154" width="84" height="38" rx="6" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2" />
        <!-- Pillow -->
        <rect x="38" y="140" width="32" height="16" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8" />
        <!-- Bed frame -->
        <rect x="20" y="186" width="140" height="16" rx="3" fill="#9a3412" />
      </g>

      <!-- Bag NEXT TO the bed -->
      <g id="s2-bag">
        <path d="M 186 178 Q 198 160 210 178" fill="none" stroke="#7c3aed" stroke-width="5" stroke-linecap="round" />
        <rect x="174" y="178" width="48" height="58" rx="12" fill="#8b5cf6" stroke="#4c1d95" stroke-width="2.2" />
        <rect x="182" y="204" width="32" height="22" rx="6" fill="#a78bfa" stroke="#4c1d95" stroke-width="1.8" />
        <line x1="186" y1="210" x2="210" y2="210" stroke="#4c1d95" stroke-width="2" />
      </g>

      <!-- Table (center) -->
      <g id="s2-table">
        <rect x="252" y="140" width="118" height="12" rx="3" fill="#d97706" stroke="#78350f" stroke-width="2" />
        <rect x="262" y="152" width="12" height="86" rx="3" fill="#92400e" />
        <rect x="348" y="152" width="12" height="86" rx="3" fill="#92400e" />
      </g>

      <!-- Red Apple ON the table -->
      <g id="s2-apple">
        <circle cx="310" cy="122" r="18" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
        <path d="M 310 104 Q 312 94 316 92" fill="none" stroke="#78350f" stroke-width="3" stroke-linecap="round" />
        <ellipse cx="320" cy="99" rx="8" ry="4" transform="rotate(-20 320 99)" fill="#22c55e" stroke="#15803d" stroke-width="1.5" />
        <ellipse cx="303" cy="116" rx="4" ry="7" fill="#fca5a5" opacity="0.65" />
      </g>

      <!-- Chair (right-center) with TWO BOOKS UNDER it -->
      <g id="s2-chair">
        <rect x="394" y="102" width="12" height="134" rx="3" fill="#0f766e" />
        <rect x="406" y="114" width="58" height="10" rx="2" fill="#14b8a6" />
        <rect x="406" y="132" width="58" height="10" rx="2" fill="#14b8a6" />
        <rect x="394" y="160" width="76" height="12" rx="3" fill="#0d9488" stroke="#115e59" stroke-width="2" />
        <rect x="458" y="172" width="10" height="64" rx="3" fill="#0f766e" />
      </g>

      <!-- Two Books UNDER the chair -->
      <g id="s2-books">
        <rect x="406" y="220" width="50" height="14" rx="3" fill="#2563eb" stroke="#1e3a8a" stroke-width="2" />
        <rect x="410" y="224" width="42" height="6" fill="#eff6ff" />
        <rect x="410" y="206" width="46" height="14" rx="3" fill="#f59e0b" stroke="#92400e" stroke-width="2" />
        <rect x="414" y="210" width="38" height="6" fill="#fef3c7" />
      </g>

      <!-- Box with THREE PENCILS IN the box (far right) -->
      <g id="s2-box-pencils">
        <!-- Three pencils sticking up inside box -->
        <g transform="rotate(-12 504 190)">
          <rect x="494" y="146" width="10" height="54" fill="#facc15" stroke="#a16207" stroke-width="1.5" />
          <polygon points="494,146 504,146 499,134" fill="#fde68a" stroke="#a16207" stroke-width="1.5" />
          <polygon points="497,138 501,138 499,134" fill="#0f172a" />
        </g>
        <g>
          <rect x="510" y="142" width="10" height="58" fill="#fb923c" stroke="#9a3412" stroke-width="1.5" />
          <polygon points="510,142 520,142 515,130" fill="#fde68a" stroke="#9a3412" stroke-width="1.5" />
          <polygon points="513,134 517,134 515,130" fill="#0f172a" />
        </g>
        <g transform="rotate(14 528 190)">
          <rect x="524" y="148" width="10" height="52" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5" />
          <polygon points="524,148 534,148 529,136" fill="#fde68a" stroke="#0369a1" stroke-width="1.5" />
          <polygon points="527,140 531,140 529,136" fill="#0f172a" />
        </g>
        <!-- Box front -->
        <rect x="484" y="188" width="62" height="50" rx="4" fill="#ca8a04" stroke="#713f12" stroke-width="2" />
        <line x1="484" y1="202" x2="546" y2="202" stroke="#a16207" stroke-width="2" />
      </g>
    </svg>
  `,

  exam3: `
    <svg viewBox="0 0 560 280" class="scene-svg" role="img" aria-label="תמונה לתיאור מטבח: תפוז בתוך קופסה, ספל ושני כריכים על השולחן, כיסא ליד השולחן ושני גזרים מתחת לכיסא">
      <!-- Kitchen background -->
      <rect x="0" y="0" width="560" height="205" fill="#fefce8" />
      <rect x="0" y="205" width="560" height="75" fill="#e2e8f0" />
      <line x1="0" y1="205" x2="560" y2="205" stroke="#cbd5e1" stroke-width="2" />

      <!-- Box (far left) with AN ORANGE IN it -->
      <g id="s3-box-orange">
        <polygon points="30,192 114,192 104,178 40,178" fill="#a16207" stroke="#713f12" stroke-width="2" />
        <!-- Orange inside -->
        <circle cx="72" cy="182" r="22" fill="#f97316" stroke="#9a3412" stroke-width="2" />
        <circle cx="66" cy="176" r="2" fill="#fed7aa" />
        <circle cx="76" cy="174" r="2" fill="#fed7aa" />
        <ellipse cx="78" cy="160" rx="8" ry="4" transform="rotate(-18 78 160)" fill="#22c55e" stroke="#15803d" stroke-width="1.5" />
        <!-- Box front -->
        <rect x="30" y="192" width="84" height="48" rx="3" fill="#ca8a04" stroke="#713f12" stroke-width="2" />
        <line x1="30" y1="206" x2="114" y2="206" stroke="#a16207" stroke-width="2" />
      </g>

      <!-- Kitchen Table (center) -->
      <g id="s3-table">
        <rect x="148" y="136" width="236" height="14" rx="3" fill="#d97706" stroke="#78350f" stroke-width="2" />
        <rect x="160" y="150" width="14" height="90" rx="3" fill="#92400e" />
        <rect x="358" y="150" width="14" height="90" rx="3" fill="#92400e" />
      </g>

      <!-- A Cup ON the table -->
      <g id="s3-cup">
        <path d="M 218 112 Q 232 112 232 122 Q 232 130 218 130" fill="none" stroke="#0284c7" stroke-width="4" />
        <rect x="184" y="102" width="36" height="34" rx="6" fill="#38bdf8" stroke="#0369a1" stroke-width="2" />
        <ellipse cx="202" cy="104" rx="16" ry="4" fill="#bae6fd" stroke="#0369a1" stroke-width="1.5" />
      </g>

      <!-- TWO SANDWICHES ON the table -->
      <g id="s3-sandwiches">
        <!-- Sandwich 1 -->
        <polygon points="256,134 306,134 281,106" fill="#fde68a" stroke="#b45309" stroke-width="2" />
        <line x1="262" y1="128" x2="300" y2="128" stroke="#22c55e" stroke-width="4" />
        <line x1="265" y1="124" x2="297" y2="124" stroke="#ef4444" stroke-width="3" />
        <!-- Sandwich 2 -->
        <polygon points="314,134 364,134 339,106" fill="#fde68a" stroke="#b45309" stroke-width="2" />
        <line x1="320" y1="128" x2="358" y2="128" stroke="#22c55e" stroke-width="4" />
        <line x1="323" y1="124" x2="355" y2="124" stroke="#facc15" stroke-width="3" />
      </g>

      <!-- Chair NEXT TO the table (right) -->
      <g id="s3-chair">
        <rect x="494" y="96" width="12" height="142" rx="3" fill="#7c2d12" />
        <rect x="424" y="110" width="70" height="10" rx="2" fill="#b45309" />
        <rect x="424" y="128" width="70" height="10" rx="2" fill="#b45309" />
        <rect x="418" y="158" width="88" height="12" rx="3" fill="#d97706" stroke="#78350f" stroke-width="2" />
        <rect x="424" y="170" width="12" height="68" rx="3" fill="#7c2d12" />
      </g>

      <!-- TWO CARROTS UNDER the chair -->
      <g id="s3-carrots">
        <!-- Carrot 1 -->
        <polygon points="434,218 482,212 482,224" fill="#f97316" stroke="#9a3412" stroke-width="1.8" />
        <path d="M 482 218 L 494 212 M 482 218 L 496 218 M 482 218 L 494 224" stroke="#16a34a" stroke-width="2.5" stroke-linecap="round" />
        <!-- Carrot 2 -->
        <polygon points="436,236 484,230 484,242" fill="#f97316" stroke="#9a3412" stroke-width="1.8" />
        <path d="M 484 236 L 496 230 M 484 236 L 498 236 M 484 236 L 496 242" stroke="#16a34a" stroke-width="2.5" stroke-linecap="round" />
      </g>
    </svg>
  `
};

const UNIT3_EXAMS = [
  /* ========================================================================
   * EXAM 1 — ORIGINAL 4TH GRADE EXAM (Faithful Reconstruction)
   * ======================================================================== */
  {
    id: 'exam1',
    badge: '📄 המבחן המקורי',
    title: "מבחן 1: Tim's Birthday (שחזור המבחן המקורי)",
    shortTitle: "מבחן 1: המקורי (Tim's Birthday)",
    subtitle: 'שחזור מלא של כל 4 עמודי המבחן · 34 שאלות · 100 נקודות',
    reading: {
      title: "Tim's Birthday",
      paragraphs: [[0, 1, 2], [3, 4, 5, 6], [7, 8, 9]],
      lines: [
        "This is Tim.",
        "It is his birthday.",
        "Tim is eleven years old.",
        "His family brings food to his party.",
        "His grandmother brings fruit.",
        "His father brings banana milkshakes.",
        "His mother makes his favorite cake.",
        "His grandfather brings a gift for him.",
        "It has a mouth and teeth.",
        "Tim is happy! What is it?"
      ],
      fillItems: [
        {
          id: 'e1-r1',
          before: 'Tim is',
          after: 'years old.',
          answers: ['eleven', '11'],
          displayAnswer: 'eleven',
          evidenceLine: 2,
          points: 3,
          hint: 'חפשו באזור המודגש בקטע את המספר של הגיל של טים (years old).'
        },
        {
          id: 'e1-r2',
          before: "Tim's family brings",
          after: 'to the party.',
          answers: ['food'],
          displayAnswer: 'food',
          evidenceLine: 3,
          points: 3,
          hint: 'חפשו באזור המודגש בקטע את הביטוי family brings ___.'
        },
        {
          id: 'e1-r3',
          before: "Tim's father brings banana",
          after: '.',
          answers: ['milkshakes', 'milkshake'],
          displayAnswer: 'milkshakes',
          evidenceLine: 5,
          points: 3,
          hint: 'חפשו באזור המודגש בקטע מה אבא מביא (father brings banana ___).'
        },
        {
          id: 'e1-r4',
          before: "Tim's grandfather brings",
          after: '.',
          answers: ['a gift', 'gift', 'a gift for him'],
          displayAnswer: 'a gift',
          evidenceLine: 7,
          points: 3,
          hint: 'חפשו באזור המודגש בקטע מה סבא מביא (grandfather brings ___).'
        }
      ],
      mcq: {
        id: 'e1-r5',
        prompt: 'The gift has ……',
        options: ['a cake', 'a sandwich', 'a mouth', 'a hat'],
        answer: 'a mouth',
        evidenceLine: 8,
        points: 3,
        hint: 'קראו את המשפט המודגש בקטע: "It has a mouth and teeth."'
      },
      yesNoItems: [
        {
          id: 'e1-r6',
          statement: 'Tim is twelve years old.',
          answer: 'no',
          evidenceLine: 2,
          points: 2,
          hint: 'בקטע המודגש כתוב eleven (11), לא twelve (12)!'
        },
        {
          id: 'e1-r7',
          statement: 'His grandfather brings a cake for him.',
          answer: 'no',
          evidenceLine: 7,
          points: 2,
          hint: 'בקטע המודגש סבא מביא מתנה (a gift). אמא מכינה את העוגה!'
        },
        {
          id: 'e1-r8',
          statement: 'His grandmother brings fruit.',
          answer: 'yes',
          evidenceLine: 4,
          points: 2,
          hint: 'בדקו במשפט המודגש בקטע: "His grandmother brings fruit."'
        },
        {
          id: 'e1-r9',
          statement: 'His father brings chocolate milkshakes.',
          answer: 'no',
          evidenceLine: 5,
          points: 2,
          hint: 'בדקו במשפט המודגש בקטע: banana milkshakes — לא chocolate!'
        },
        {
          id: 'e1-r10',
          statement: 'His mother makes a cake.',
          answer: 'yes',
          evidenceLine: 6,
          points: 2,
          hint: 'בדקו במשפט המודגש בקטע: "His mother makes his favorite cake."'
        }
      ]
    },
    cloze: {
      wordBank: ['bread', 'favorite', 'lunch', 'thirsty', 'vegetables'],
      wordTranslations: {
        bread: 'לחם',
        favorite: 'אהוב / מועדף',
        lunch: 'ארוחת צהריים',
        thirsty: 'צמא',
        vegetables: 'ירקות'
      },
      items: [
        {
          id: 'e1-c1',
          before: 'My',
          after: 'food is sushi.',
          answer: 'favorite',
          anchorText: 'food is sushi',
          points: 3,
          hint: 'מילת העוגן: "food is sushi" — האוכל ה**אהוב** עליי = favorite!'
        },
        {
          id: 'e1-c2',
          before: "I'm",
          after: '. I want to drink milk.',
          answer: 'thirsty',
          anchorText: 'drink milk',
          points: 3,
          hint: 'מילת העוגן: "drink milk" (לשתות חלב) ← כשרוצים לשתות אנחנו **צמאים** = thirsty!'
        },
        {
          id: 'e1-c3',
          before: 'Peppers, onions and carrots are',
          after: '.',
          answer: 'vegetables',
          anchorText: 'Peppers, onions and carrots',
          points: 3,
          hint: 'מילות העוגן: פלפלים, בצלים וגזרים הם כולם **ירקות** = vegetables!'
        },
        {
          id: 'e1-c4',
          before: 'We need',
          after: 'to make a sandwich.',
          answer: 'bread',
          anchorText: 'make a sandwich',
          points: 3,
          hint: 'מילת העוגן: "make a sandwich" (להכין כריך) ← מה צריך כדי להכין כריך? **לחם** = bread!'
        },
        {
          id: 'e1-c5',
          before: 'Anne likes to eat pasta for',
          after: '.',
          answer: 'lunch',
          anchorText: 'eat pasta for',
          points: 3,
          hint: 'מילת העוגן: "eat pasta for ___" — אוכלים פסטה ל**ארוחת צהריים** = lunch!'
        }
      ]
    },
    matching: {
      items: [
        {
          id: 'e1-m1',
          left: "I'm hungry!",
          right: 'I want to eat fish and chips',
          points: 3,
          hint: 'hungry = רעב ← רוצה לאכול (eat fish and chips).'
        },
        {
          id: 'e1-m2',
          left: 'Mix',
          right: 'the salad',
          points: 3,
          hint: 'Mix = לערבב 🥗 ← מה מערבבים? את הסלט (the salad)!'
        },
        {
          id: 'e1-m3',
          left: 'Come',
          right: 'to the party',
          points: 3,
          hint: 'Come = בואו 🎉 ← לאן באים? למסיבה (to the party)!'
        },
        {
          id: 'e1-m4',
          left: 'Where do you live?',
          right: 'in Tel-Aviv',
          points: 3,
          hint: 'Where do you live? = איפה אתה גר? ← בתל-אביב (in Tel-Aviv).'
        },
        {
          id: 'e1-m5',
          left: 'Wash',
          right: 'the apples',
          points: 3,
          hint: 'Wash = לשטוף 🍎 ← מה שוטפים לפני שאוכלים? את התפוחים (the apples)!'
        }
      ]
    },
    pronouns: {
      bank: ['I', 'you', 'we', 'they', 'he', 'she', 'it'],
      items: [
        {
          id: 'e1-p1',
          lead: 'Shira and I are friends.',
          after: 'are at the restaurant.',
          answer: 'We',
          points: 2,
          subjectHighlight: 'Shira and I',
          ruleTag: 'קבוצה + I = We',
          hint: 'יש כאן "and I" (שירה **ואני**). כש"אני" בתוך הקבוצה — תמיד We!',
          trapFeedback: {
            they: 'זהירות! Many kids mix up We & They. כי יש פה "and I" (אני בתוך הקבוצה) — זה חייב להיות We (אנחנו), לא They (הם)!'
          }
        },
        {
          id: 'e1-p2',
          lead: 'My name is Lior.',
          after: 'am nine years old.',
          answer: 'I',
          points: 2,
          subjectHighlight: 'My name',
          ruleTag: 'אני (+ am) = I',
          hint: 'שימו לב לפועל "am" ולמשפט "My name is Lior" — מדבר על עצמו: I!',
          trapFeedback: {}
        },
        {
          id: 'e1-p3',
          lead: 'Sara is my mother.',
          after: 'is a doctor.',
          answer: 'She',
          points: 2,
          subjectHighlight: 'Sara (my mother)',
          ruleTag: 'בת אחת = She',
          hint: 'אל תתבלבלו מהמילה "my"! מדברים על שרה (אמא = בת אחת) ← She.',
          trapFeedback: {
            i: 'אל תיפלו במלכודת של "my"! הנושא הוא Sara (אמא שלי) — בת אחת = She, לא I!'
          }
        },
        {
          id: 'e1-p4',
          lead: 'This is my fish.',
          after: 'is orange.',
          answer: 'It',
          points: 2,
          subjectHighlight: 'my fish',
          ruleTag: 'חיה/חפץ אחד = It',
          hint: 'בעברית דג הוא "הוא" וחיה היא "היא", אבל באנגלית חיה אחת או חפץ אחד הם תמיד It!',
          trapFeedback: {
            she: 'מלכודת עברית! באנגלית חיה אחת (fish) היא לא He ולא She — תמיד It!',
            he: 'מלכודת עברית! באנגלית חיה אחת (fish) היא לא He ולא She — תמיד It!'
          }
        },
        {
          id: 'e1-p5',
          lead: 'Ron and Dan are brothers.',
          after: 'are twins (תאומים).',
          answer: 'They',
          points: 2,
          subjectHighlight: 'Ron and Dan',
          ruleTag: 'רבים בלי I = They',
          hint: 'רון ודן הם שניים — האם "I" (אני) נמצא שם? לא! לכן They (הם).',
          trapFeedback: {
            we: 'שימו לב: האם "I" (אני) נמצא ב-"Ron and Dan"? לא! כשאני לא בקבוצה זה They (הם), לא We (אנחנו)!'
          }
        }
      ]
    },
    picture: {
      sceneKey: 'exam1',
      title: 'תארו את התמונה (מתוך המבחן המקורי)',
      wordBank: ['box', 'chair', 'shoes (נעליים)', 'clock', 'table', 'cat', 'dog', 'books'],
      allowedPreps: ['in', 'on', 'under', 'next to', 'near'],
      tasks: [
        {
          id: 'e1-pic1',
          promptHe: 'כתבו משפט יחיד (There is) על **הכלב והקופסה**:',
          expectedStarter: 'There is',
          expectedArticle: 'a',
          expectedObject: 'dog',
          expectedPrep: 'in',
          expectedPlace: 'the box',
          acceptPlaces: ['the box', 'a box'],
          acceptPreps: ['in'],
          points: 5,
          legoOptions: {
            starters: ['There is', 'There are'],
            articles: ['a', 'an', '— (ללא, לרבים)'],
            objects: ['dog', 'cat', 'clock', 'shoes', 'books'],
            preps: ['in', 'on', 'under', 'next to', 'near'],
            places: ['the box', 'the chair', 'the table']
          },
          modelAnswer: 'There is a dog in the box.',
          hint: 'כלב אחד = There is + a dog + בתוך = in + the box.'
        },
        {
          id: 'e1-pic2',
          promptHe: 'כתבו משפט יחיד (There is) על **החתול והכיסא**:',
          expectedStarter: 'There is',
          expectedArticle: 'a',
          expectedObject: 'cat',
          expectedPrep: 'on',
          expectedPlace: 'the chair',
          acceptPlaces: ['the chair', 'a chair'],
          acceptPreps: ['on'],
          points: 5,
          legoOptions: {
            starters: ['There is', 'There are'],
            articles: ['a', 'an', '— (ללא, לרבים)'],
            objects: ['cat', 'dog', 'clock', 'shoes', 'books'],
            preps: ['in', 'on', 'under', 'next to', 'near'],
            places: ['the chair', 'the table', 'the box']
          },
          modelAnswer: 'There is a cat on the chair.',
          hint: 'חתול אחד = There is + a cat + על = on + the chair (שימו לב לאיות chair במחסן!).'
        },
        {
          id: 'e1-pic3',
          promptHe: 'כתבו משפט רבים (There are) על **הנעליים והשולחן**:',
          expectedStarter: 'There are',
          expectedArticle: '— (ללא, לרבים)',
          expectedObject: 'shoes',
          expectedPrep: 'under',
          expectedPlace: 'the table',
          acceptPlaces: ['the table', 'a table'],
          acceptPreps: ['under'],
          points: 5,
          legoOptions: {
            starters: ['There is', 'There are'],
            articles: ['— (ללא, לרבים)', 'a', 'an'],
            objects: ['shoes', 'dog', 'cat', 'clock', 'books'],
            preps: ['in', 'on', 'under', 'next to', 'near'],
            places: ['the table', 'the chair', 'the box']
          },
          modelAnswer: 'There are shoes under the table.',
          hint: 'נעליים (shoes) זה רבים! לכן מתחילים ב-There are (בלי a!) + shoes + מתחת = under + the table.'
        },
        {
          id: 'e1-pic4',
          promptHe: 'כתבו משפט רבים (There are) על **שני הספרים והשולחן** (או השעון על השולחן):',
          expectedStarter: 'There are',
          expectedArticle: '— (ללא, לרבים)',
          expectedObject: 'books',
          expectedPrep: 'on',
          expectedPlace: 'the table',
          acceptObjects: ['books', 'two books'],
          acceptPlaces: ['the table', 'a table'],
          acceptPreps: ['on'],
          points: 5,
          legoOptions: {
            starters: ['There is', 'There are'],
            articles: ['— (ללא, לרבים)', 'a', 'an'],
            objects: ['books', 'shoes', 'clock', 'cat', 'dog'],
            preps: ['in', 'on', 'under', 'next to', 'near'],
            places: ['the table', 'the chair', 'the box']
          },
          modelAnswer: 'There are books on the table.',
          hint: 'יש שני ספרים (רבים!) ← There are + books + על = on + the table.'
        }
      ]
    },
    translation: {
      items: [
        {
          id: 'e1-t1',
          en: 'On Friday I eat fish and chips.',
          correctChunks: ['ביום שישי', 'אני אוכל', 'דג וצ׳יפס.'],
          distractors: [
            {
              text: 'על שישי',
              trapNote: 'מלכודת תרגום! לפני יום בשבוע (On Friday), המילה On מתורגמת ל-"ביום", לא "על"!'
            },
            {
              text: 'עוף וצ׳יפס.',
              trapNote: 'fish = דג (chicken = עוף).'
            }
          ],
          points: 3,
          hint: 'On + יום בשבוע = ביום... | fish and chips = דג וצ׳יפס.'
        },
        {
          id: 'e1-t2',
          en: 'My brother eats lunch at twelve o\'clock.',
          correctChunks: ['אח שלי', 'אוכל ארוחת צהריים', 'בשעה שתים-עשרה.'],
          distractors: [
            {
              text: 'אני אחות',
              trapNote: 'זהירות! My = שלי (לא "אני"), ו-brother = אח (sister = אחות)!'
            },
            {
              text: 'בשעה עשר.',
              trapNote: 'twelve = 12 (שתים-עשרה), לא 10!'
            }
          ],
          points: 3,
          hint: 'My brother = אח שלי | lunch = ארוחת צהריים | twelve = 12.'
        },
        {
          id: 'e1-t3',
          en: 'There are fourteen peppers on the table.',
          correctChunks: ['יש', 'ארבעה-עשר פלפלים', 'על השולחן.'],
          distractors: [
            {
              text: 'ארבעה פלפלים',
              trapNote: 'שימו לב לסיומת -teen: four = 4, אבל fourteen = 14 (ארבעה-עשר)!'
            },
            {
              text: 'מתחת לשולחן.',
              trapNote: 'on = על (under = מתחת).'
            }
          ],
          points: 3,
          hint: 'There are = יש | fourteen = 14 | peppers = פלפלים | on = על.'
        },
        {
          id: 'e1-t4',
          en: 'Grandpa likes to drink tea for dinner.',
          correctChunks: ['סבא אוהב', 'לשתות תה', 'לארוחת ערב.'],
          distractors: [
            {
              text: 'לארוחת בוקר.',
              trapNote: 'dinner = ארוחת ערב! (breakfast = ארוחת בוקר).'
            },
            {
              text: 'סבתא אוהבת',
              trapNote: 'Grandpa = סבא (Grandma = סבתא).'
            }
          ],
          points: 3,
          hint: 'Grandpa = סבא | drink tea = לשתות תה | dinner = ארוחת ערב.'
        },
        {
          id: 'e1-t5',
          en: 'He is thirsty. He wants to drink juice.',
          correctChunks: ['הוא צמא.', 'הוא רוצה', 'לשתות מיץ.'],
          distractors: [
            {
              text: 'הוא רעב.',
              trapNote: 'thirsty = צמא (hungry = רעב). רואים לפי drink juice!'
            },
            {
              text: 'לשתות חלב.',
              trapNote: 'juice = מיץ (milk = חלב).'
            }
          ],
          points: 3,
          hint: 'thirsty = צמא | wants = רוצה | juice = מיץ.'
        }
      ]
    }
  },

  /* ========================================================================
   * EXAM 2 — NEW PRACTICE EXAM A (Dana's Sunday) — 32 items, 100 pts
   * ======================================================================== */
  {
    id: 'exam2',
    badge: '🌟 מבחן תרגול חדש א׳',
    title: "מבחן 2: Dana's Sunday",
    shortTitle: "מבחן 2: Dana's Sunday",
    subtitle: 'מבחן מלא חדש באותו מבנה · 32 שאלות · 100 נקודות',
    reading: {
      title: "Dana's Sunday",
      paragraphs: [[0, 1, 2], [3, 4, 5], [6, 7]],
      lines: [
        "This is Dana.",
        "Today is Sunday.",
        "Dana is ten years old.",
        "She is in the kitchen with her brother, Tom.",
        "Dana makes a cheese sandwich and a green salad.",
        "Tom is thirsty. He drinks cold water.",
        "Their mother brings an apple and two cookies.",
        "Dana and Tom are happy!"
      ],
      fillItems: [
        {
          id: 'e2-r1',
          before: 'Today is',
          after: '.',
          answers: ['sunday'],
          displayAnswer: 'Sunday',
          evidenceLine: 1,
          points: 3,
          hint: 'חפשו באזור המודגש בקטע איזה יום היום (Today is ___).'
        },
        {
          id: 'e2-r2',
          before: 'Dana is in the',
          after: 'with her brother.',
          answers: ['kitchen'],
          displayAnswer: 'kitchen',
          evidenceLine: 3,
          points: 3,
          hint: 'חפשו באזור המודגש בקטע באיזה חדר דנה נמצאת (in the ___).'
        },
        {
          id: 'e2-r3',
          before: 'Dana makes a cheese',
          after: 'and a green salad.',
          answers: ['sandwich'],
          displayAnswer: 'sandwich',
          evidenceLine: 4,
          points: 3,
          hint: 'חפשו באזור המודגש בקטע מה דנה מכינה (makes a cheese ___).'
        }
      ],
      mcq: {
        id: 'e2-r4',
        prompt: 'What does Tom drink?',
        options: ['milk', 'juice', 'cold water', 'hot tea'],
        answer: 'cold water',
        evidenceLine: 5,
        points: 4,
        hint: 'בדקו במשפט המודגש בקטע: "Tom is thirsty. He drinks cold water."'
      },
      yesNoItems: [
        {
          id: 'e2-r5',
          statement: 'Dana is twelve years old.',
          answer: 'no',
          evidenceLine: 2,
          points: 3,
          hint: 'באזור המודגש בקטע כתוב ten (10), לא twelve (12)!'
        },
        {
          id: 'e2-r6',
          statement: 'Tom is Dana\'s brother.',
          answer: 'yes',
          evidenceLine: 3,
          points: 3,
          hint: 'בדקו במשפט המודגש בקטע: "with her brother, Tom."'
        },
        {
          id: 'e2-r7',
          statement: 'Their mother brings bananas.',
          answer: 'no',
          evidenceLine: 6,
          points: 3,
          hint: 'באזור המודגש בקטע אמא מביאה תפוח ושתי עוגיות (an apple and two cookies) — לא בננות!'
        },
        {
          id: 'e2-r8',
          statement: 'Dana and Tom are happy.',
          answer: 'yes',
          evidenceLine: 7,
          points: 3,
          hint: 'בדקו במשפט המודגש בסוף הקטע: "Dana and Tom are happy!"'
        }
      ]
    },
    cloze: {
      wordBank: ['hungry', 'kitchen', 'fruit', 'breakfast', 'water'],
      wordTranslations: {
        hungry: 'רעב',
        kitchen: 'מטבח',
        fruit: 'פרי / פירות',
        breakfast: 'ארוחת בוקר',
        water: 'מים'
      },
      items: [
        {
          id: 'e2-c1',
          before: 'Apples, bananas and oranges are',
          after: '.',
          answer: 'fruit',
          anchorText: 'Apples, bananas and oranges',
          points: 3,
          hint: 'תפוחים, בננות ותפוזים הם כולם **פירות** = fruit!'
        },
        {
          id: 'e2-c2',
          before: "I'm",
          after: '. I want to eat a big sandwich.',
          answer: 'hungry',
          anchorText: 'eat a big sandwich',
          points: 3,
          hint: 'מילת העוגן: "eat a big sandwich" (לאכול כריך) ← כשרוצים לאכול אנחנו **רעבים** = hungry!'
        },
        {
          id: 'e2-c3',
          before: 'Mom makes dinner in the',
          after: '.',
          answer: 'kitchen',
          anchorText: 'makes dinner in the',
          points: 3,
          hint: 'איפה מכינים אוכל בבית? ב**מטבח** = kitchen!'
        },
        {
          id: 'e2-c4',
          before: 'Dan eats bread and cheese for',
          after: 'in the morning.',
          answer: 'breakfast',
          anchorText: 'in the morning',
          points: 3,
          hint: 'מילת העוגן: "in the morning" (בבוקר) ← **ארוחת בוקר** = breakfast!'
        },
        {
          id: 'e2-c5',
          before: 'I am thirsty. Please give me cold',
          after: '.',
          answer: 'water',
          anchorText: 'thirsty',
          points: 3,
          hint: 'מילת העוגן: "thirsty" (צמא) + "cold" (קרים) ← **מים** = water!'
        }
      ]
    },
    matching: {
      items: [
        {
          id: 'e2-m1',
          left: 'Open',
          right: 'the window',
          points: 3,
          hint: 'Open = לפתוח 🪟 ← לפתוח את החלון (the window).'
        },
        {
          id: 'e2-m2',
          left: 'Wash',
          right: 'your hands',
          points: 3,
          hint: 'Wash = לשטוף 🧼 ← לשטוף את הידיים (your hands).'
        },
        {
          id: 'e2-m3',
          left: 'Put',
          right: 'the book on the table',
          points: 3,
          hint: 'Put = לשים 📖 ← לשים את הספר על השולחן (the book on the table).'
        },
        {
          id: 'e2-m4',
          left: "I'm thirsty!",
          right: 'I want to drink cold juice',
          points: 3,
          hint: 'thirsty = צמא 🧃 ← רוצה לשתות מיץ קר (drink cold juice).'
        },
        {
          id: 'e2-m5',
          left: 'What time is it?',
          right: "It is eleven o'clock",
          points: 3,
          hint: 'What time is it? = מה השעה? ⏰ ← השעה אחת-עשרה (eleven o\'clock).'
        }
      ]
    },
    pronouns: {
      bank: ['I', 'you', 'we', 'they', 'he', 'she', 'it'],
      items: [
        {
          id: 'e2-p1',
          lead: 'Noa and I like pizza.',
          after: 'eat at the restaurant.',
          answer: 'We',
          points: 2,
          subjectHighlight: 'Noa and I',
          ruleTag: 'קבוצה + I = We',
          hint: 'רואים "and I" (נועה **ואני**). אני בפנים ← תמיד We!',
          trapFeedback: {
            they: 'זהירות! יש פה "and I" — כש"אני" בתוך הקבוצה זה We (אנחנו), לא They!'
          }
        },
        {
          id: 'e2-p2',
          lead: 'This is my dog.',
          after: 'is under the table.',
          answer: 'It',
          points: 2,
          subjectHighlight: 'my dog',
          ruleTag: 'חיה/חפץ אחד = It',
          hint: 'כלב (dog) הוא בעל חיים אחד. באנגלית חיה אחת = It!',
          trapFeedback: {
            he: 'מלכודת עברית! בעברית כלב הוא "הוא", אבל באנגלית בעל חיים אחד = It!',
            she: 'באנגלית בעל חיים אחד = It!'
          }
        },
        {
          id: 'e2-p3',
          lead: 'Avi is my father.',
          after: 'makes banana milkshakes.',
          answer: 'He',
          points: 2,
          subjectHighlight: 'Avi (my father)',
          ruleTag: 'בן אחד = He',
          hint: 'אל תתבלבלו מ-"my"! מדברים על אבי (אבא = בן אחד) ← He.',
          trapFeedback: {
            i: 'אל תיפלו במלכודת של "my"! הנושא הוא Avi (אבא שלי) ← He, לא I!'
          }
        },
        {
          id: 'e2-p4',
          lead: 'Maya and Tal are sisters.',
          after: 'have a big room.',
          answer: 'They',
          points: 2,
          subjectHighlight: 'Maya and Tal',
          ruleTag: 'רבים בלי I = They',
          hint: 'מאיה וטל הן שתיים בלי "I" ← They (הן).',
          trapFeedback: {
            we: 'האם "I" נמצא ב-"Maya and Tal"? לא! לכן They, לא We!'
          }
        },
        {
          id: 'e2-p5',
          lead: 'My sister is Gal.',
          after: 'likes chocolate cookies.',
          answer: 'She',
          points: 2,
          subjectHighlight: 'My sister (Gal)',
          ruleTag: 'בת אחת = She',
          hint: 'גל היא אחות (בת אחת) ← She.',
          trapFeedback: {
            i: 'אל תתבלבלו מ-"My"! מדברים על האחות (sister) ← She!'
          }
        }
      ]
    },
    picture: {
      sceneKey: 'exam2',
      title: 'תארו את התמונה: In My Room (שימו לב ל-an לפני apple!)',
      wordBank: ['apple', 'bag', 'bed', 'books', 'chair', 'pencils', 'box', 'table'],
      allowedPreps: ['in', 'on', 'under', 'next to', 'near'],
      tasks: [
        {
          id: 'e2-pic1',
          promptHe: 'כתבו משפט יחיד (There is + **an**) על **התפוח והשולחן**:',
          expectedStarter: 'There is',
          expectedArticle: 'an',
          expectedObject: 'apple',
          expectedPrep: 'on',
          expectedPlace: 'the table',
          acceptPlaces: ['the table', 'a table'],
          acceptPreps: ['on'],
          points: 5,
          legoOptions: {
            starters: ['There is', 'There are'],
            articles: ['an', 'a', '— (ללא, לרבים)'],
            objects: ['apple', 'bag', 'books', 'pencils'],
            preps: ['in', 'on', 'under', 'next to', 'near'],
            places: ['the table', 'the bed', 'the chair', 'the box']
          },
          modelAnswer: 'There is an apple on the table.',
          hint: 'apple מתחיל באות ניקוד a! לכן חייבים **an** (ולא a): There is an apple on the table.'
        },
        {
          id: 'e2-pic2',
          promptHe: 'כתבו משפט יחיד (There is + **a**) על **התיק והמיטה**:',
          expectedStarter: 'There is',
          expectedArticle: 'a',
          expectedObject: 'bag',
          expectedPrep: 'next to',
          expectedPlace: 'the bed',
          acceptPlaces: ['the bed', 'a bed'],
          acceptPreps: ['next to', 'near'],
          points: 5,
          legoOptions: {
            starters: ['There is', 'There are'],
            articles: ['a', 'an', '— (ללא, לרבים)'],
            objects: ['bag', 'apple', 'books', 'pencils'],
            preps: ['in', 'on', 'under', 'next to', 'near'],
            places: ['the bed', 'the table', 'the chair', 'the box']
          },
          modelAnswer: 'There is a bag next to the bed.',
          hint: 'תיק אחד ליד המיטה: There is + a bag + next to (או near) + the bed.'
        },
        {
          id: 'e2-pic3',
          promptHe: 'כתבו משפט רבים (There are) על **שני הספרים והכיסא**:',
          expectedStarter: 'There are',
          expectedArticle: 'two',
          expectedObject: 'books',
          expectedPrep: 'under',
          expectedPlace: 'the chair',
          acceptObjects: ['books', 'two books'],
          acceptPlaces: ['the chair', 'a chair'],
          acceptPreps: ['under'],
          points: 5,
          legoOptions: {
            starters: ['There is', 'There are'],
            articles: ['two', '— (ללא, לרבים)', 'a', 'an'],
            objects: ['books', 'pencils', 'apple', 'bag'],
            preps: ['in', 'on', 'under', 'next to', 'near'],
            places: ['the chair', 'the table', 'the bed', 'the box']
          },
          modelAnswer: 'There are two books under the chair.',
          hint: 'שני ספרים (רבים!) ← There are + two books (או books) + under + the chair.'
        },
        {
          id: 'e2-pic4',
          promptHe: 'כתבו משפט רבים (There are) על **שלושת העפרונות והקופסה**:',
          expectedStarter: 'There are',
          expectedArticle: 'three',
          expectedObject: 'pencils',
          expectedPrep: 'in',
          expectedPlace: 'the box',
          acceptObjects: ['pencils', 'three pencils'],
          acceptPlaces: ['the box', 'a box'],
          acceptPreps: ['in'],
          points: 5,
          legoOptions: {
            starters: ['There is', 'There are'],
            articles: ['three', '— (ללא, לרבים)', 'a', 'an'],
            objects: ['pencils', 'books', 'apple', 'bag'],
            preps: ['in', 'on', 'under', 'next to', 'near'],
            places: ['the box', 'the table', 'the chair', 'the bed']
          },
          modelAnswer: 'There are three pencils in the box.',
          hint: 'שלושה עפרונות בתוך הקופסה ← There are + three pencils + in + the box.'
        }
      ]
    },
    translation: {
      items: [
        {
          id: 'e2-t1',
          en: 'On Sunday I eat breakfast at eight o\'clock.',
          correctChunks: ['ביום ראשון', 'אני אוכל ארוחת בוקר', 'בשעה שמונה.'],
          distractors: [
            {
              text: 'על ראשון',
              trapNote: 'זוכרים את הכלל? On + יום בשבוע = "ביום...", אף פעם לא "על"!'
            },
            {
              text: 'ארוחת ערב',
              trapNote: 'breakfast = ארוחת בוקר (dinner = ארוחת ערב).'
            }
          ],
          points: 3,
          hint: 'On Sunday = ביום ראשון | breakfast = ארוחת בוקר | eight = 8.'
        },
        {
          id: 'e2-t2',
          en: 'My sister likes to eat fruit for lunch.',
          correctChunks: ['אחות שלי', 'אוהבת לאכול פירות', 'לארוחת צהריים.'],
          distractors: [
            {
              text: 'אח שלי',
              trapNote: 'sister = אחות (brother = אח)!'
            },
            {
              text: 'אוהבת לאכול ירקות',
              trapNote: 'fruit = פירות (vegetables = ירקות).'
            }
          ],
          points: 3,
          hint: 'My sister = אחות שלי | fruit = פירות | lunch = ארוחת צהריים.'
        },
        {
          id: 'e2-t3',
          en: 'There are twelve cookies in the box.',
          correctChunks: ['יש', 'שתים-עשרה עוגיות', 'בתוך הקופסה.'],
          distractors: [
            {
              text: 'עשרים עוגיות',
              trapNote: 'twelve = 12 (שתים-עשרה), twenty = 20!'
            },
            {
              text: 'ליד הקופסה.',
              trapNote: 'in = בתוך (next to = ליד).'
            }
          ],
          points: 3,
          hint: 'There are = יש | twelve = 12 | cookies = עוגיות | in = בתוך.'
        },
        {
          id: 'e2-t4',
          en: 'My father makes a salad in the kitchen.',
          correctChunks: ['אבא שלי', 'מכין סלט', 'במטבח.'],
          distractors: [
            {
              text: 'אני אבא',
              trapNote: 'My father = אבא שלי (My = שלי, לא "אני")!'
            },
            {
              text: 'במסעדה.',
              trapNote: 'kitchen = מטבח (restaurant = מסעדה).'
            }
          ],
          points: 3,
          hint: 'My father = אבא שלי | makes a salad = מכין סלט | in the kitchen = במטבח.'
        },
        {
          id: 'e2-t5',
          en: 'She is hungry. She wants bread and cheese.',
          correctChunks: ['היא רעבה.', 'היא רוצה', 'לחם וגבינה.'],
          distractors: [
            {
              text: 'היא צמאה.',
              trapNote: 'hungry = רעבה (thirsty = צמאה).'
            },
            {
              text: 'בשר וגבינה.',
              trapNote: 'bread = לחם (meat = בשר).'
            }
          ],
          points: 3,
          hint: 'She = היא | hungry = רעבה | bread and cheese = לחם וגבינה.'
        }
      ]
    }
  },

  /* ========================================================================
   * EXAM 3 — NEW PRACTICE EXAM B (Ben's Kitchen Party) — 32 items, 100 pts
   * ======================================================================== */
  {
    id: 'exam3',
    badge: '🚀 מבחן תרגול חדש ב׳',
    title: "מבחן 3: Ben's Kitchen Party",
    shortTitle: "מבחן 3: Ben's Kitchen",
    subtitle: 'מבחן מלא נוסף לחיזוק ביטחון עצמי · 32 שאלות · 100 נקודות',
    reading: {
      title: "Ben's Kitchen Party",
      paragraphs: [[0, 1, 2], [3, 4, 5], [6, 7]],
      lines: [
        "This is Ben.",
        "On Thursday, Ben has a sandwich party at home.",
        "Ben is nine years old.",
        "His friends come to his house at five o'clock.",
        "They wash the tomatoes and cut the peppers.",
        "Ben's sister brings sweet chocolate cookies.",
        "His dog sits under the table and wants a cookie!",
        "The children eat and play together."
      ],
      fillItems: [
        {
          id: 'e3-r1',
          before: 'Ben is',
          after: 'years old.',
          answers: ['nine', '9'],
          displayAnswer: 'nine',
          evidenceLine: 2,
          points: 3,
          hint: 'חפשו באזור המודגש בקטע בן כמה בן (years old).'
        },
        {
          id: 'e3-r2',
          before: 'His friends come at',
          after: "o'clock.",
          answers: ['five', '5'],
          displayAnswer: 'five',
          evidenceLine: 3,
          points: 3,
          hint: 'חפשו באזור המודגש בקטע באיזו שעה החברים באים (at ___ o\'clock).'
        },
        {
          id: 'e3-r3',
          before: "Ben's sister brings sweet chocolate",
          after: '.',
          answers: ['cookies', 'cookie'],
          displayAnswer: 'cookies',
          evidenceLine: 5,
          points: 3,
          hint: 'חפשו באזור המודגש בקטע מה האחות של בן מביאה.'
        }
      ],
      mcq: {
        id: 'e3-r4',
        prompt: 'Where does Ben\'s dog sit?',
        options: ['on the chair', 'in the box', 'under the table', 'at school'],
        answer: 'under the table',
        evidenceLine: 6,
        points: 4,
        hint: 'קראו את המשפט המודגש בקטע: "His dog sits under the table..."'
      },
      yesNoItems: [
        {
          id: 'e3-r5',
          statement: 'The party is on Monday.',
          answer: 'no',
          evidenceLine: 1,
          points: 3,
          hint: 'באזור המודגש בקטע כתוב On Thursday (יום חמישי), לא Monday!'
        },
        {
          id: 'e3-r6',
          statement: 'They wash the tomatoes.',
          answer: 'yes',
          evidenceLine: 4,
          points: 3,
          hint: 'בדקו במשפט המודגש בקטע: "They wash the tomatoes..."'
        },
        {
          id: 'e3-r7',
          statement: 'Ben\'s dog wants a sandwich.',
          answer: 'no',
          evidenceLine: 6,
          points: 3,
          hint: 'באזור המודגש בקטע הכלב רוצה עוגייה (wants a cookie), לא כריך!'
        },
        {
          id: 'e3-r8',
          statement: 'The children eat and play together.',
          answer: 'yes',
          evidenceLine: 7,
          points: 3,
          hint: 'בדקו במשפט המודגש בסוף הקטע: "The children eat and play together."'
        }
      ]
    },
    cloze: {
      wordBank: ['dinner', 'share', 'birthday', 'shop', 'chocolate'],
      wordTranslations: {
        dinner: 'ארוחת ערב',
        share: 'לחלוק / לשתף',
        birthday: 'יום הולדת',
        shop: 'חנות',
        chocolate: 'שוקולד'
      },
      items: [
        {
          id: 'e3-c1',
          before: 'Today is my',
          after: '! I am ten years old.',
          answer: 'birthday',
          anchorText: 'I am ten years old',
          points: 3,
          hint: 'מילת העוגן: "I am ten years old" — חוגגים גיל חדש ב**יום הולדת** = birthday!'
        },
        {
          id: 'e3-c2',
          before: 'My favorite cake is a',
          after: 'cake.',
          answer: 'chocolate',
          anchorText: 'cake',
          points: 3,
          hint: 'איזה טעם מתוק מתאים לעוגה (cake)? **שוקולד** = chocolate!'
        },
        {
          id: 'e3-c3',
          before: 'We buy bread and milk at the',
          after: '.',
          answer: 'shop',
          anchorText: 'buy bread and milk',
          points: 3,
          hint: 'מילת העוגן: "buy" (קונים) ← איפה קונים לחם וחלב? ב**חנות** = shop!'
        },
        {
          id: 'e3-c4',
          before: 'My family eats fish and salad for',
          after: 'at seven o\'clock.',
          answer: 'dinner',
          anchorText: 'at seven o\'clock',
          points: 3,
          hint: 'מילת העוגן: "at seven o\'clock" (בשעה שבע בערב) ← **ארוחת ערב** = dinner!'
        },
        {
          id: 'e3-c5',
          before: 'Good friends always',
          after: 'their cookies.',
          answer: 'share',
          anchorText: 'Good friends',
          points: 3,
          hint: 'מה חברים טובים עושים עם העוגיות שלהם? **חולקים** = share!'
        }
      ]
    },
    matching: {
      items: [
        {
          id: 'e3-m1',
          left: 'Make',
          right: 'a cheese sandwich',
          points: 3,
          hint: 'Make = להכין 🥪 ← להכין כריך גבינה (a cheese sandwich).'
        },
        {
          id: 'e3-m2',
          left: 'Drink',
          right: 'a banana milkshake',
          points: 3,
          hint: 'Drink = לשתות 🥤 ← לשתות מילקשייק בננה (a banana milkshake).'
        },
        {
          id: 'e3-m3',
          left: 'Sit',
          right: 'on the chair',
          points: 3,
          hint: 'Sit = לשבת 🪑 ← לשבת על הכיסא (on the chair).'
        },
        {
          id: 'e3-m4',
          left: 'What day is it today?',
          right: 'Today is Thursday',
          points: 3,
          hint: 'What day is it today? = איזה יום היום? 📅 ← Today is Thursday.'
        },
        {
          id: 'e3-m5',
          left: 'Do you want salad?',
          right: 'Yes, I do!',
          points: 3,
          hint: 'שאלה שמתחילה ב-Do you... נענית ב-Yes, I do! / No, I don\'t.'
        }
      ]
    },
    pronouns: {
      bank: ['I', 'you', 'we', 'they', 'he', 'she', 'it'],
      items: [
        {
          id: 'e3-p1',
          lead: 'My cat is white.',
          after: 'sleeps on the bed.',
          answer: 'It',
          points: 2,
          subjectHighlight: 'My cat',
          ruleTag: 'חיה/חפץ אחד = It',
          hint: 'חתול אחד (cat) הוא בעל חיים ← באנגלית תמיד It!',
          trapFeedback: {
            he: 'מלכודת עברית! חתול הוא בעל חיים אחד — באנגלית תמיד It!',
            she: 'מלכודת עברית! חתול הוא בעל חיים אחד — באנגלית תמיד It!'
          }
        },
        {
          id: 'e3-p2',
          lead: 'Tom and I are in 4th grade.',
          after: 'study English.',
          answer: 'We',
          points: 2,
          subjectHighlight: 'Tom and I',
          ruleTag: 'קבוצה + I = We',
          hint: 'תום ואני (and I) ← אני בתוך הקבוצה = We!',
          trapFeedback: {
            they: 'זהירות! יש פה "and I" — כשאני בפנים זה We (אנחנו), לא They!'
          }
        },
        {
          id: 'e3-p3',
          lead: 'The apples are red.',
          after: 'are on the table.',
          answer: 'They',
          points: 2,
          subjectHighlight: 'The apples (רבים!)',
          ruleTag: 'רבים (גם חפצים!) = They',
          hint: 'שימו לב! תפוח אחד = It, אבל תפוחים ברבים (apples) = They!',
          trapFeedback: {
            it: 'מלכודת מעולה לתרגול! It זה רק ליחיד אחד! כשיש רבים (apples + are) משתמשים ב-They!'
          }
        },
        {
          id: 'e3-p4',
          lead: 'My grandfather is happy.',
          after: 'brings a gift.',
          answer: 'He',
          points: 2,
          subjectHighlight: 'My grandfather',
          ruleTag: 'בן אחד = He',
          hint: 'סבא (grandfather) = בן אחד ← He (ולא I בגלל המילה My!).',
          trapFeedback: {
            i: 'אל תיפלו במלכודת של "My"! מדברים על סבא (grandfather) ← He!'
          }
        },
        {
          id: 'e3-p5',
          lead: 'Hello! My name is Ben.',
          after: 'am nine years old.',
          answer: 'I',
          points: 2,
          subjectHighlight: 'My name (am)',
          ruleTag: 'אני (+ am) = I',
          hint: 'הפועל "am" הולך אך ורק עם I!',
          trapFeedback: {}
        }
      ]
    },
    picture: {
      sceneKey: 'exam3',
      title: 'תארו את התמונה: In The Kitchen (שימו לב ל-an לפני orange!)',
      wordBank: ['orange', 'cup', 'sandwiches', 'carrots', 'box', 'table', 'chair'],
      allowedPreps: ['in', 'on', 'under', 'next to', 'near'],
      tasks: [
        {
          id: 'e3-pic1',
          promptHe: 'כתבו משפט יחיד (There is + **an**) על **התפוז והקופסה**:',
          expectedStarter: 'There is',
          expectedArticle: 'an',
          expectedObject: 'orange',
          expectedPrep: 'in',
          expectedPlace: 'the box',
          acceptPlaces: ['the box', 'a box'],
          acceptPreps: ['in'],
          points: 5,
          legoOptions: {
            starters: ['There is', 'There are'],
            articles: ['an', 'a', '— (ללא, לרבים)'],
            objects: ['orange', 'cup', 'sandwiches', 'carrots'],
            preps: ['in', 'on', 'under', 'next to', 'near'],
            places: ['the box', 'the table', 'the chair']
          },
          modelAnswer: 'There is an orange in the box.',
          hint: 'orange מתחיל באות ניקוד o! לכן חייבים **an**: There is an orange in the box.'
        },
        {
          id: 'e3-pic2',
          promptHe: 'כתבו משפט יחיד (There is + **a**) על **הספל והשולחן**:',
          expectedStarter: 'There is',
          expectedArticle: 'a',
          expectedObject: 'cup',
          expectedPrep: 'on',
          expectedPlace: 'the table',
          acceptPlaces: ['the table', 'a table'],
          acceptPreps: ['on'],
          points: 5,
          legoOptions: {
            starters: ['There is', 'There are'],
            articles: ['a', 'an', '— (ללא, לרבים)'],
            objects: ['cup', 'orange', 'sandwiches', 'carrots'],
            preps: ['in', 'on', 'under', 'next to', 'near'],
            places: ['the table', 'the box', 'the chair']
          },
          modelAnswer: 'There is a cup on the table.',
          hint: 'ספל אחד על השולחן: There is + a cup + on + the table.'
        },
        {
          id: 'e3-pic3',
          promptHe: 'כתבו משפט רבים (There are) על **שני הכריכים והשולחן**:',
          expectedStarter: 'There are',
          expectedArticle: 'two',
          expectedObject: 'sandwiches',
          expectedPrep: 'on',
          expectedPlace: 'the table',
          acceptObjects: ['sandwiches', 'two sandwiches'],
          acceptPlaces: ['the table', 'a table'],
          acceptPreps: ['on'],
          points: 5,
          legoOptions: {
            starters: ['There is', 'There are'],
            articles: ['two', '— (ללא, לרבים)', 'a', 'an'],
            objects: ['sandwiches', 'carrots', 'cup', 'orange'],
            preps: ['in', 'on', 'under', 'next to', 'near'],
            places: ['the table', 'the chair', 'the box']
          },
          modelAnswer: 'There are two sandwiches on the table.',
          hint: 'שני כריכים (רבים!) ← There are + two sandwiches (או sandwiches) + on + the table.'
        },
        {
          id: 'e3-pic4',
          promptHe: 'כתבו משפט רבים (There are) על **שני הגזרים והכיסא**:',
          expectedStarter: 'There are',
          expectedArticle: 'two',
          expectedObject: 'carrots',
          expectedPrep: 'under',
          expectedPlace: 'the chair',
          acceptObjects: ['carrots', 'two carrots'],
          acceptPlaces: ['the chair', 'a chair'],
          acceptPreps: ['under'],
          points: 5,
          legoOptions: {
            starters: ['There is', 'There are'],
            articles: ['two', '— (ללא, לרבים)', 'a', 'an'],
            objects: ['carrots', 'sandwiches', 'cup', 'orange'],
            preps: ['in', 'on', 'under', 'next to', 'near'],
            places: ['the chair', 'the table', 'the box']
          },
          modelAnswer: 'There are two carrots under the chair.',
          hint: 'שני גזרים מתחת לכיסא ← There are + two carrots + under + the chair.'
        }
      ]
    },
    translation: {
      items: [
        {
          id: 'e3-t1',
          en: 'On Thursday we eat chicken and salad.',
          correctChunks: ['ביום חמישי', 'אנחנו אוכלים', 'עוף וסלט.'],
          distractors: [
            {
              text: 'על חמישי',
              trapNote: 'זכרו! On + יום בשבוע = "ביום...", לא "על"!'
            },
            {
              text: 'ביום שלישי',
              trapNote: 'Thursday (עם Th) = יום חמישי! Tuesday = יום שלישי.'
            }
          ],
          points: 3,
          hint: 'On Thursday = ביום חמישי | we = אנחנו | chicken = עוף.'
        },
        {
          id: 'e3-t2',
          en: 'My mother drinks coffee at seven o\'clock.',
          correctChunks: ['אמא שלי', 'שותה קפה', 'בשעה שבע.'],
          distractors: [
            {
              text: 'אני אמא',
              trapNote: 'My mother = אמא שלי (My = שלי, לא "אני")!'
            },
            {
              text: 'שותה תה',
              trapNote: 'coffee = קפה (tea = תה).'
            }
          ],
          points: 3,
          hint: 'My mother = אמא שלי | drinks coffee = שותה קפה | seven = 7.'
        },
        {
          id: 'e3-t3',
          en: 'There are fifteen carrots under the chair.',
          correctChunks: ['יש', 'חמישה-עשר גזרים', 'מתחת לכיסא.'],
          distractors: [
            {
              text: 'חמישה גזרים',
              trapNote: 'fifteen = 15 (חמישה-עשר), five = 5!'
            },
            {
              text: 'על הכיסא.',
              trapNote: 'under = מתחת (on = על).'
            }
          ],
          points: 3,
          hint: 'There are = יש | fifteen = 15 | carrots = גזרים | under = מתחת.'
        },
        {
          id: 'e3-t4',
          en: 'Grandma brings fresh fruit to the party.',
          correctChunks: ['סבתא מביאה', 'פירות טריים', 'למסיבה.'],
          distractors: [
            {
              text: 'סבא מביא',
              trapNote: 'Grandma = סבתא (Grandpa = סבא).'
            },
            {
              text: 'לבית הספר.',
              trapNote: 'party = מסיבה (school = בית ספר).'
            }
          ],
          points: 3,
          hint: 'Grandma = סבתא | brings = מביאה | fruit = פירות | party = מסיבה.'
        },
        {
          id: 'e3-t5',
          en: 'They are hungry. They want to eat pasta.',
          correctChunks: ['הם רעבים.', 'הם רוצים', 'לאכול פסטה.'],
          distractors: [
            {
              text: 'אנחנו רעבים.',
              trapNote: 'They = הם (We = אנחנו)!'
            },
            {
              text: 'הם צמאים.',
              trapNote: 'hungry = רעבים (thirsty = צמאים).'
            }
          ],
          points: 3,
          hint: 'They = הם | hungry = רעבים | want to eat = רוצים לאכול.'
        }
      ]
    }
  }
];
