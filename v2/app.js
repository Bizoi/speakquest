/* SpeakQuest V2 — מבצע חילוץ החללית של קוסמו */

const CURRICULUM = {
  g2_u1: {
    label: 'כיתות ב׳–ג׳ — Unit 1',
    words: [
      { id: 'cat', en: 'cat', he: 'חתול', emoji: '🐱', phonetic: 'קאט (ca-t)', partialSim: 'ca', fact: '🐱 הידעתם? לחתולים יש 32 שרירים בכל אוזן והם יכולים לסובב אותן כמו רדאר של חללית!' },
      { id: 'dog', en: 'dog', he: 'כלב', emoji: '🐶', phonetic: 'דוג (do-g)', partialSim: 'do', fact: '🐶 הידעתם? טביעת האף של כל כלב היא ייחודית בעולם — בדיוק כמו טביעת אצבע של אסטרונאוט!' },
      { id: 'fish', en: 'fish', he: 'דג', emoji: '🐟', phonetic: 'פִיש (fi-sh)', partialSim: 'fi', fact: '🐟 הידעתם? יש דגים מעופפים שיכולים לדאות מעל פני המים למרחק של 200 מטרים!' },
      { id: 'bird', en: 'bird', he: 'ציפור', emoji: '🐦', phonetic: 'בֶּרְד (bir-d)', partialSim: 'bir', fact: '🐦 הידעתם? יש ציפורים שיכולות לישון תוך כדי תעופה בשמיים!' },
      { id: 'frog', en: 'frog', he: 'צפרדע', emoji: '🐸', phonetic: 'פְרוֹג (fro-g)', partialSim: 'fro', fact: '🐸 הידעתם? צפרדעים שותות מים דרך העור שלהן ולא דרך הפה!' },
      { id: 'lion', en: 'lion', he: 'אריה', emoji: '🦁', phonetic: 'לַאי-וֹן (li-on)', partialSim: 'lio', fact: '🦁 הידעתם? שאגה של אריה אפשר לשמוע ממרחק של 8 קילומטרים!' },
      { id: 'red', en: 'red', he: 'אדום', emoji: '🔴', phonetic: 'רֶד (re-d)', partialSim: 're', fact: '🔴 הידעתם? כוכב הלכת מאדים נקרא "הכוכב האדום" (The Red Planet) בגלל אבק ברזל על פניו!' },
      { id: 'blue', en: 'blue', he: 'כחול', emoji: '🔵', phonetic: 'בּלוּ (bl-ue)', partialSim: 'bu', fact: '🔵 הידעתם? כדור הארץ נראה כמו גולה כחולה מהחלל כי רובו מכוסה באוקיינוסים!' },
      { id: 'green', en: 'green', he: 'ירוק', emoji: '🟢', phonetic: 'גְרִין (gr-een)', partialSim: 'gree', fact: '🟢 הידעתם? העין האנושית מבחינה ביותר גוונים של ירוק מכל צבע אחר!' },
      { id: 'yellow', en: 'yellow', he: 'צהוב', emoji: '🟡', phonetic: 'יֶלוֹ (yel-low)', partialSim: 'yelo', fact: '🟡 הידעתם? השמש שלנו נראית צהובה מכדור הארץ, אבל מהחלל היא בעצם לבנה!' },
      { id: 'pink', en: 'pink', he: 'ורוד', emoji: '🩷', phonetic: 'פִּינְק (pin-k)', partialSim: 'pin', fact: '🩷 הידעתם? ציפורי הפלמינגו נולדות אפורות והופכות לוורודות בגלל האוכל שלהן!' },
      { id: 'one', en: 'one', he: 'אחת (1)', emoji: '1️⃣', phonetic: 'וואן (o-ne)', partialSim: 'on', fact: '1️⃣ הידעתם? לכדור הארץ יש רק ירח טבעי אחד שמקיף אותו!' },
      { id: 'two', en: 'two', he: 'שתיים (2)', emoji: '2️⃣', phonetic: 'טוּ (t-wo)', partialSim: 'to', fact: '2️⃣ הידעתם? לכוכב הלכת מאדים יש שני ירחים קטנים בשם פובוס ודיימוס!' },
      { id: 'three', en: 'three', he: 'שלוש (3)', emoji: '3️⃣', phonetic: 'ת׳רי (th-ree)', partialSim: 'tree', fact: '3️⃣ הידעתם? לתמנון יש שלושה לבבות (Three hearts)!' },
      { id: 'five', en: 'five', he: 'חמש (5)', emoji: '5️⃣', phonetic: 'פַייב (fi-ve)', partialSim: 'fiv', fact: '5️⃣ הידעתם? לכוכב ים יש בדרך כלל חמש זרועות!' },
      { id: 'seven', en: 'seven', he: 'שבע (7)', emoji: '7️⃣', phonetic: 'סֶבֶן (sev-en)', partialSim: 'sevn', fact: '7️⃣ הידעתם? בקשת בענן יש שבעה צבעים עיקריים!' },
      { id: 'eight', en: 'eight', he: 'שמונה (8)', emoji: '8️⃣', phonetic: 'אֵייט (eigh-t)', partialSim: 'eit', fact: '8️⃣ הידעתם? במערכת השמש שלנו יש שמונה כוכבי לכת!' },
      { id: 'nine', en: 'nine', he: 'תשע (9)', emoji: '9️⃣', phonetic: 'נַיין (ni-ne)', partialSim: 'nin', fact: '9️⃣ הידעתם? משחק בייסבול רגיל נמשך תשעה סיבובים!' },
      { id: 'ten', en: 'ten', he: 'עשר (10)', emoji: '🔟', phonetic: 'טֶן (te-n)', partialSim: 'te', fact: '🔟 הידעתם? הספירה לאחור לפני שיגור חללית תמיד מתחילה מעשר!' },
      { id: 'sun', en: 'sun', he: 'שמש', emoji: '☀️', phonetic: 'סַאן (su-n)', partialSim: 'su', fact: '☀️ הידעתם? לאור מהשמש לוקח בדיוק 8 דקות ו-20 שניות להגיע בחללית לכדור הארץ!' },
      { id: 'star', en: 'star', he: 'כוכב', emoji: '⭐', phonetic: 'סְטָאר (st-ar)', partialSim: 'sta', fact: '⭐ הידעתם? בלילה בהיר אפשר לראות בשמיים אלפי כוכבים נוצצים!' },
      { id: 'football', en: 'football', he: 'כדורגל', emoji: '⚽', phonetic: 'פוּט-בּוֹל (foot-ball)', partialSim: 'futbal', fact: '⚽ הידעתם? כדורגל הוא ענף הספורט הפופולרי ביותר בעולם!' },
      { id: 'game', en: 'game', he: 'משחק', emoji: '🎮', phonetic: 'גֵיים (ga-me)', partialSim: 'gam', fact: '🎮 הידעתם? האסטרונאוטים בתחנת החלל משחקים לפעמים משחקי חשיבה בזמן הפנוי!' },
      { id: 'friend', en: 'friend', he: 'חבר', emoji: '🤝', phonetic: 'פְרֶנְד (frien-d)', partialSim: 'frend', fact: '🤝 הידעתם? גם לווייתנים ודולפינים יוצרים חברויות לכל החיים!' },
      { id: 'name', en: 'name', he: 'שם', emoji: '🏷️', phonetic: 'נֵיים (na-me)', partialSim: 'nam', fact: '🏷️ הידעתם? לכל חללית ומעבורת של נאס"א יש שם מיוחד משלה!' },
      { id: 'Israel', en: 'Israel', he: 'ישראל', emoji: '🇮🇱', phonetic: 'יִזְ-רָאֵל (Is-ra-el)', partialSim: 'izrael', fact: '🇮🇱 הידעתם? ישראל בנתה ושיגרה לחלל לוויינים ואת החללית בראשית!' }
    ],
    sentences: [
      { id: 'u1_s1', en: 'I am seven', he: 'אני בן / בת 7', words: ['I', 'am', 'seven'], partialSim: 'I am 7' },
      { id: 'u1_s2', en: 'I am eight', he: 'אני בן / בת 8', words: ['I', 'am', 'eight'], partialSim: 'I am 8' },
      { id: 'u1_s3', en: 'I like football', he: 'אני אוהב כדורגל', words: ['I', 'like', 'football'], partialSim: 'like football' },
      { id: 'u1_s4', en: 'I am from Israel', he: 'אני מישראל', words: ['I', 'am', 'from', 'Israel'], partialSim: 'from Israel' },
      { id: 'u1_s5', en: 'What is your name', he: 'איך קוראים לך?', words: ['What', 'is', 'your', 'name'], partialSim: 'your name' },
      { id: 'u1_s6', en: 'Do you want to play', he: 'אתה רוצה לשחק?', words: ['Do', 'you', 'want', 'to', 'play'], partialSim: 'want to play' },
      { id: 'u1_s7', en: 'I play with my friend', he: 'אני משחק עם החבר שלי', words: ['I', 'play', 'with', 'my', 'friend'], partialSim: 'play with friend' },
      { id: 'u1_s8', en: 'I like video games', he: 'אני אוהב משחקי וידאו', words: ['I', 'like', 'video', 'games'], partialSim: 'video games' },
      { id: 'u1_s9', en: 'This game is fun', he: 'המשחק הזה כיפי', words: ['This', 'game', 'is', 'fun'], partialSim: 'game is fun' },
      { id: 'u1_s10', en: 'I see a big dog', he: 'אני רואה כלב גדול', words: ['I', 'see', 'a', 'big', 'dog'], partialSim: 'see big dog' }
    ],
    bossQuestions: [
      {
        id: 'u1_b1',
        qHe: 'זורג שואל: "בן או בת כמה את/ה, טייס/ת חלל?"',
        qEn: 'How old are you?',
        options: [
          { en: 'I am eight', he: 'אני בן / בת שמונה' },
          { en: 'I am blue', he: 'אני כחול' },
          { en: 'I am football', he: 'אני כדורגל' }
        ],
        correctEn: 'I am eight',
        partialSim: 'eight',
        hitQuote: '👾 זורג: "אוי ויי! המגן הראשון שלי נסדק! איזה גיל נהדר לטוס בחלל!"'
      },
      {
        id: 'u1_b2',
        qHe: 'זורג שואל: "איזה ספורט את/ה אוהב/ת לשחק?"',
        qEn: 'What sport do you like?',
        options: [
          { en: 'I like football', he: 'אני אוהב כדורגל' },
          { en: 'I like yellow', he: 'אני אוהב צהוב' },
          { en: 'I like frog', he: 'אני אוהב צפרדע' }
        ],
        correctEn: 'I like football',
        partialSim: 'like football',
        hitQuote: '👾 זורג: "בום! 💥 גם המגן השני התנפץ! בעיטה ישר לשער של זורג!"'
      },
      {
        id: 'u1_b3',
        qHe: 'זורג שואל: "מאיזו ארץ הגעתם לחלל?"',
        qEn: 'Where are you from?',
        options: [
          { en: 'I am from Israel', he: 'אני מישראל' },
          { en: 'I am from sun', he: 'אני מהשמש' },
          { en: 'I am from seven', he: 'אני משבע' }
        ],
        correctEn: 'I am from Israel',
        partialSim: 'from Israel',
        hitQuote: '👾 זורג: "וואו! 💥 המגן השלישי שלי נשבר! הגעתם כבר לחצי הדרך!"'
      },
      {
        id: 'u1_b4',
        qHe: 'זורג שואל: "מה שואלים חבר חדש באנגלית כשרוצים לדעת את שמו?"',
        qEn: 'How do you ask a new friend for their name?',
        options: [
          { en: 'What is your name', he: 'איך קוראים לך?' },
          { en: 'What is your frog', he: 'מה הצפרדע שלך?' },
          { en: 'What is your star', he: 'מה הכוכב שלך?' }
        ],
        correctEn: 'What is your name',
        partialSim: 'what your name',
        hitQuote: '👾 זורג: "זאפ! 💥 המגן הרביעי התפוצץ! איזה שאלה נהדרת להכיר חברים!"'
      },
      {
        id: 'u1_b5',
        qHe: 'זורג שואל: "איך מזמינים חבר לשחק יחד באנגלית?"',
        qEn: 'How do you invite a friend to play?',
        options: [
          { en: 'Do you want to play', he: 'אתה רוצה לשחק?' },
          { en: 'Do you want to blue', he: 'אתה רוצה לכחול?' },
          { en: 'Do you want to ten', he: 'אתה רוצה לעשר?' }
        ],
        correctEn: 'Do you want to play',
        partialSim: 'want to play',
        hitQuote: '👾 זורג: "בזזזט! 💥 המגן החמישי נשבר! נשאר לי רק מגן אחרון!"'
      },
      {
        id: 'u1_b6',
        qHe: 'זורג שואל: "מה אתם רואים בחלון של תחנת החלל?"',
        qEn: 'What animal do you see?',
        options: [
          { en: 'I see a big dog', he: 'אני רואה כלב גדול' },
          { en: 'I see a big pink', he: 'אני רואה ורוד גדול' },
          { en: 'I see a big nine', he: 'אני רואה תשע גדול' }
        ],
        correctEn: 'I see a big dog',
        partialSim: 'see big dog',
        hitQuote: '👾 זורג: "אאאאההה! כל 6 המגנים שלי נשברו! החללית שלכם משוחררת להמריא לחלל! 🚀"'
      }
    ]
  },
  g2_u2: {
    label: 'כיתות ב׳–ג׳ — Unit 2',
    words: [
      { id: 'pasta', en: 'pasta', he: 'פסטה', emoji: '🍝', phonetic: 'פָּסְ-טָה (pas-ta)', partialSim: 'past', fact: '🍝 הידעתם? יש בעולם יותר מ-600 צורות שונות של פסטה!' },
      { id: 'pizza', en: 'pizza', he: 'פיצה', emoji: '🍕', phonetic: 'פִּיצָה (piz-za)', partialSim: 'piza', fact: '🍕 הידעתם? האסטרונאוטים בתחנת החלל אכלו פיצה אמיתית שצפה באוויר!' },
      { id: 'ice_cream', en: 'ice cream', he: 'גלידה', emoji: '🍦', phonetic: 'אַייס קְרִים (ice-cream)', partialSim: 'ice', fact: '🍦 הידעתם? יש אפילו "גלידת אסטרונאוטים" מיובשת בהקפאה שלא נמסה בחלל!' },
      { id: 'chocolate', en: 'chocolate', he: 'שוקולד', emoji: '🍫', phonetic: 'צ׳וֹ-קוֹ-לֵייט (cho-co-late)', partialSim: 'choco', fact: '🍫 הידעתם? שוקולד מיוצר מפולי קקאו שגדלים על עצים באזורים טרופיים!' },
      { id: 'water', en: 'water', he: 'מים', emoji: '💧', phonetic: 'ווֹ-טֶר (wa-ter)', partialSim: 'wate', fact: '💧 הידעתם? בחלל טיפות מים מרחפות כמו כדורי בדולח ואסטרונאוטים שותים אותן עם קשית מיוחדת!' },
      { id: 'apple', en: 'apple', he: 'תפוח', emoji: '🍎', phonetic: 'אֵפּ-אֶל (ap-ple)', partialSim: 'apel', fact: '🍎 הידעתם? תפוחים צפים במים כי 25% מהנפח של התפוח הוא בכלל אוויר!' },
      { id: 'milk', en: 'milk', he: 'חלב', emoji: '🥛', phonetic: 'מִילְק (mil-k)', partialSim: 'mil', fact: '🥛 הידעתם? חלב עשיר בסידן שעוזר לשמור על עצמות חזקות גם אצל אסטרונאוטים!' },
      { id: 'cake', en: 'cake', he: 'עוגה', emoji: '🎂', phonetic: 'קֵייק (ca-ke)', partialSim: 'cak', fact: '🎂 הידעתם? עוגת יום ההולדת העתיקה ביותר הייתה קיימת כבר ביוון העתיקה!' },
      { id: 'banana', en: 'banana', he: 'בננה', emoji: '🍌', phonetic: 'בָּ-נָא-נָה (ba-na-na)', partialSim: 'banan', fact: '🍌 הידעתם? עצי בננה הם בעצם צמחי העשב הגדולים ביותר בעולם!' },
      { id: 'money', en: 'money', he: 'כסף', emoji: '💵', phonetic: 'מָא-נִי (mo-ney)', partialSim: 'mony', fact: '💵 הידעתם? לפני המצאת המטבעות והשטרות, אנשים שילמו בצדפים ובמלח!' },
      { id: 'shop', en: 'shop', he: 'חנות', emoji: '🏪', phonetic: 'שׁוֹפּ (sh-op)', partialSim: 'sho', fact: '🏪 הידעתם? כיום יש חנויות אוטומטיות שבהן רובוטים עוזרים לארוז את הקניות!' },
      { id: 'please', en: 'please', he: 'בבקשה', emoji: '🙏', phonetic: 'פְּלִיז (pl-ease)', partialSim: 'pleas', fact: '🙏 הידעתם? המילה "בבקשה" היא אחת ממילות הקסם הכי חשובות בכל שפה בעולם!' },
      { id: 'thank_you', en: 'thank you', he: 'תודה', emoji: '💛', phonetic: 'תֵ׳נְק יוּ (thank-you)', partialSim: 'thank', fact: '💛 הידעתם? אמירת תודה משפרת את מצב הרוח גם אצלכם וגם אצל מי ששומע אותה!' },
      { id: 'help', en: 'help', he: 'עזרה / לעזור', emoji: '🆘', phonetic: 'הֶלְפּ (hel-p)', partialSim: 'hel', fact: '🆘 הידעתם? צוותי חלל תמיד עובדים ביחד ועוזרים אחד לשני בכל משימה!' },
      { id: 'bathroom', en: 'bathroom', he: 'שירותים', emoji: '🚻', phonetic: 'בַּאת׳-רוּם (bath-room)', partialSim: 'bath', fact: '🚻 הידעתם? השירותים בתחנת החלל פועלים בעזרת שאיבת אוויר כי אין כוח כבידה!' },
      { id: 'mom', en: 'mom', he: 'אמא', emoji: '👩', phonetic: 'מָאם (mo-m)', partialSim: 'mo', fact: '👩 הידעתם? כמעט בכל השפות בעולם המילה לאמא מתחילה בצליל מ׳!' },
      { id: 'dad', en: 'dad', he: 'אבא', emoji: '👨', phonetic: 'דֵאד (da-d)', partialSim: 'da', fact: '👨 הידעתם? זכר פינגווין האבא שומר על הביצה בקור הקוטב במשך חודשיים!' },
      { id: 'brother', en: 'brother', he: 'אח', emoji: '👦', phonetic: 'בְּרָא-דֶר (bro-ther)', partialSim: 'bro', fact: '👦 הידעתם? האחים רייט היו שני אחים שבנו והטיסו את המטוס הראשון בעולם!' },
      { id: 'sister', en: 'sister', he: 'אחות', emoji: '👧', phonetic: 'סִיסְ-טֶר (sis-ter)', partialSim: 'sis', fact: '👧 הידעתם? במערכת השמש, כדור הארץ ונוגה מכונים "כוכבי לכת אחיות"!' },
      { id: 'family', en: 'family', he: 'משפחה', emoji: '👨‍👩‍👧‍👦', phonetic: 'פֵה-מִ-לִי (fa-mi-ly)', partialSim: 'famil', fact: '👨‍👩‍👧‍👦 הידעתם? משפחות של פילים מטיילות ביחד ודואגות לגורים הקטנים!' },
      { id: 'eyes', en: 'eyes', he: 'עיניים', emoji: '👀', phonetic: 'אַייז (ey-es)', partialSim: 'eye', fact: '👀 הידעתם? העין האנושית ממצמצת כ-15 עד 20 פעמים בכל דקה!' },
      { id: 'hands', en: 'hands', he: 'ידיים', emoji: '🙌', phonetic: 'הֵנְדְז (han-ds)', partialSim: 'hand', fact: '🙌 הידעתם? בכל כף יד שלנו יש 27 עצמות קטנות שעוזרות לנו לכתוב ולצייר!' },
      { id: 'mouth', en: 'mouth', he: 'פה', emoji: '👄', phonetic: 'מַאוּת׳ (mou-th)', partialSim: 'mout', fact: '👄 הידעתם? בלשון שבפה שלנו יש אלפי בלוטות טעם זעירות!' },
      { id: 'nose', en: 'nose', he: 'אף', emoji: '👃', phonetic: 'נוֹז (no-se)', partialSim: 'nos', fact: '👃 הידעתם? האף שלנו יכול להבחין בין יותר מטריליון ריחות שונים!' },
      { id: 'bed', en: 'bed', he: 'מיטה', emoji: '🛏️', phonetic: 'בֶּד (be-d)', partialSim: 'be', fact: '🛏️ הידעתם? בחלל האסטרונאוטים ישנים בתוך שק שינה שקשור לקיר כדי שלא ירחפו!' },
      { id: 'box', en: 'box', he: 'קופסה', emoji: '📦', phonetic: 'בּוֹקְס (bo-x)', partialSim: 'bo', fact: '📦 הידעתם? קופסאות של ציוד לחלל מעוצבות כך שלא יתפסו מקום מיותר בחללית!' },
      { id: 'book', en: 'book', he: 'ספר', emoji: '📖', phonetic: 'בּוּק (boo-k)', partialSim: 'boo', fact: '📖 הידעתם? אסטרונאוטים לוקחים ספרים לתחנת החלל ומקריאים סיפורים לילדים מהחלל!' },
      { id: 'bag', en: 'bag', he: 'תיק', emoji: '🎒', phonetic: 'בֵּאג (ba-g)', partialSim: 'ba', fact: '🎒 הידעתם? גם לאסטרונאוטים יש תיק מיוחד לכלי עבודה כשהם יוצאים להליכת חלל!' }
    ],
    sentences: [
      { id: 'u2_s1', en: 'I want pasta please', he: 'אני רוצה פסטה, בבקשה', words: ['I', 'want', 'pasta', 'please'], partialSim: 'want pasta' },
      { id: 'u2_s2', en: 'I want pizza please', he: 'אני רוצה פיצה, בבקשה', words: ['I', 'want', 'pizza', 'please'], partialSim: 'want pizza' },
      { id: 'u2_s3', en: 'How much is it', he: 'כמה זה עולה?', words: ['How', 'much', 'is', 'it'], partialSim: 'how much' },
      { id: 'u2_s4', en: 'Can I have water', he: 'אפשר לקבל מים?', words: ['Can', 'I', 'have', 'water'], partialSim: 'have water' },
      { id: 'u2_s5', en: 'I like ice cream', he: 'אני אוהב גלידה', words: ['I', 'like', 'ice', 'cream'], partialSim: 'like ice cream' },
      { id: 'u2_s6', en: 'Where is the bathroom', he: 'איפה השירותים?', words: ['Where', 'is', 'the', 'bathroom'], partialSim: 'where bathroom' },
      { id: 'u2_s7', en: 'Can you help me', he: 'אתה יכול לעזור לי?', words: ['Can', 'you', 'help', 'me'], partialSim: 'help me' },
      { id: 'u2_s8', en: 'Thank you very much', he: 'תודה רבה מאוד', words: ['Thank', 'you', 'very', 'much'], partialSim: 'thank you' },
      { id: 'u2_s9', en: 'I am hungry now', he: 'אני רעב עכשיו', words: ['I', 'am', 'hungry', 'now'], partialSim: 'hungry now' },
      { id: 'u2_s10', en: 'I love my family', he: 'אני אוהב את המשפחה שלי', words: ['I', 'love', 'my', 'family'], partialSim: 'love my family' }
    ],
    bossQuestions: [
      {
        id: 'u2_b1',
        qHe: 'זורג שואל: "מה תרצו לאכול במסעדת החלל?"',
        qEn: 'What do you want to eat?',
        options: [
          { en: 'I want pasta please', he: 'אני רוצה פסטה, בבקשה' },
          { en: 'I want a bed please', he: 'אני רוצה מיטה, בבקשה' },
          { en: 'I want a nose please', he: 'אני רוצה אף, בבקשה' }
        ],
        correctEn: 'I want pasta please',
        partialSim: 'want pasta',
        hitQuote: '👾 זורג: "קראק! 💥 המגן הראשון נסדק! איזה נימוסים נהדרים!"'
      },
      {
        id: 'u2_b2',
        qHe: 'זורג שואל: "מה שואלים בחנות כשרוצים לדעת את המחיר?"',
        qEn: 'What do you ask at the shop?',
        options: [
          { en: 'How much is it', he: 'כמה זה עולה?' },
          { en: 'Where is my nose', he: 'איפה האף שלי?' },
          { en: 'I am a banana', he: 'אני בננה' }
        ],
        correctEn: 'How much is it',
        partialSim: 'how much',
        hitQuote: '👾 זורג: "בזזזט! 💥 המגן השני התפוצץ! אתם קונים חכמים!"'
      },
      {
        id: 'u2_b3',
        qHe: 'זורג שואל: "איך מבקשים עזרה בנימוס באנגלית?"',
        qEn: 'How do you ask for help?',
        options: [
          { en: 'Can you help me', he: 'אתה יכול לעזור לי?' },
          { en: 'Can you eat a box', he: 'אתה יכול לאכול קופסה?' },
          { en: 'Can you sleep in milk', he: 'אתה יכול לישון בחלב?' }
        ],
        correctEn: 'Can you help me',
        partialSim: 'help me',
        hitQuote: '👾 זורג: "קראק! 💥 המגן השלישי שלי נשבר! הגעתם כבר לחצי הדרך!"'
      },
      {
        id: 'u2_b4',
        qHe: 'זורג שואל: "איך מבקשים מים כשצמאים במסעדה?"',
        qEn: 'How do you ask for water?',
        options: [
          { en: 'Can I have water', he: 'אפשר לקבל מים?' },
          { en: 'Can I have a bag', he: 'אפשר לקבל תיק?' },
          { en: 'Can I have eyes', he: 'אפשר לקבל עיניים?' }
        ],
        correctEn: 'Can I have water',
        partialSim: 'I have water',
        hitQuote: '👾 זורג: "ספלאש! 💥 המגן הרביעי התנפץ! איזה בקשה מנומסת!"'
      },
      {
        id: 'u2_b5',
        qHe: 'זורג שואל: "מה שואלים כשמחפשים את השירותים?"',
        qEn: 'What do you ask to find the bathroom?',
        options: [
          { en: 'Where is the bathroom', he: 'איפה השירותים?' },
          { en: 'Where is the chocolate', he: 'איפה השוקולד?' },
          { en: 'Where is the pasta', he: 'איפה הפסטה?' }
        ],
        correctEn: 'Where is the bathroom',
        partialSim: 'where is bathroom',
        hitQuote: '👾 זורג: "בזזזט! 💥 המגן החמישי נשבר! נשאר לי רק מגן אחד אחרון!"'
      },
      {
        id: 'u2_b6',
        qHe: 'זורג שואל: "מה אומרים באנגלית כשרוצים לספר כמה אוהבים את המשפחה?"',
        qEn: 'What do you say about your family?',
        options: [
          { en: 'I love my family', he: 'אני אוהב את המשפחה שלי' },
          { en: 'I love my box', he: 'אני אוהב את הקופסה שלי' },
          { en: 'I love my nose', he: 'אני אוהב את האף שלי' }
        ],
        correctEn: 'I love my family',
        partialSim: 'love my family',
        hitQuote: '👾 זורג: "בום טראח! 💥 כל 6 המגנים שלי נשברו! החללית שלכם מוכנה לשיגור! 🚀"'
      }
    ]
  },
  g2_u3: {
    label: 'כיתות ב׳–ג׳ — Unit 3',
    words: [
      { id: 'happy', en: 'happy', he: 'שמח', emoji: '😄', phonetic: 'הַא-פִּי (ha-ppy)', partialSim: 'hapi', fact: '😄 הידעתם? חיוך מפעיל מיד הורמוני שמחה במוח — גם כשמדברים באנגלית!' },
      { id: 'sad', en: 'sad', he: 'עצוב', emoji: '😢', phonetic: 'סֵאד (sa-d)', partialSim: 'sa', fact: '😢 הידעתם? גם פילים וכלבים מרגישים עצב ומנחמים אחד את השני כשחבר שלהם עצוב!' },
      { id: 'tired', en: 'tired', he: 'עייף', emoji: '😴', phonetic: 'טַאי-יֶרְד (ti-red)', partialSim: 'tire', fact: '😴 הידעתם? בחלל האסטרונאוטים רואים 16 זריחות בכל יום, ולכן הם צריכים שעון שיגיד להם מתי לישון!' },
      { id: 'thirsty', en: 'thirsty', he: 'צמא', emoji: '🥤', phonetic: 'תֵ׳רְס-טִי (thirs-ty)', partialSim: 'thirs', fact: '🥤 הידעתם? גמל יכול לשתות יותר מ-100 ליטר מים בפעם אחת כשהוא מאוד צמא!' },
      { id: 'excited', en: 'excited', he: 'נרגש', emoji: '🤩', phonetic: 'אֶקְסַיי-טֶד (ex-ci-ted)', partialSim: 'excit', fact: '🤩 הידעתם? כשמתרגשים לפני המראה לחלל, הלב פועם מהר יותר ושולח אנרגיה לכל הגוף!' },
      { id: 'scared', en: 'scared', he: 'מפחד', emoji: '😨', phonetic: 'סְקֵירְד (sca-red)', partialSim: 'scar', fact: '😨 הידעתם? אפילו אסטרונאוטים אמיצים מרגישים לפעמים קצת פחד לפני שיגור, ומתגברים עליו בעזרת תרגול!' },
      { id: 'run', en: 'run', he: 'לרוץ', emoji: '🏃', phonetic: 'רָאן (ru-n)', partialSim: 'ru', fact: '🏃 הידעתם? אסטרונאוטים רצים על הליכון בחלל כשהם קשורים בגומיות כדי לא לרחף לתקרה!' },
      { id: 'jump', en: 'jump', he: 'לקפוץ', emoji: '🦘', phonetic: 'ג׳אמְפּ (jum-p)', partialSim: 'jum', fact: '🦘 הידעתם? על הירח כוח הכבידה חלש פי 6, ולכן קפיצה אחת שם גבוהה פי 6 מבכדור הארץ!' },
      { id: 'swim', en: 'swim', he: 'לשחות', emoji: '🏊', phonetic: 'סְווִים (swi-m)', partialSim: 'swi', fact: '🏊 הידעתם? אסטרונאוטים מתאמנים להליכות חלל בתוך בריכת שחייה ענקית שבה מרגישים חוסר משקל!' },
      { id: 'read', en: 'read', he: 'לקרוא', emoji: '📚', phonetic: 'רִיד (rea-d)', partialSim: 'rea', fact: '📚 הידעתם? קריאה של 15 דקות ביום מוסיפה למוח אלפי מילים חדשות בכל שנה!' },
      { id: 'draw', en: 'draw', he: 'לצייר', emoji: '🎨', phonetic: 'דְרוֹ (dr-aw)', partialSim: 'dra', fact: '🎨 הידעתם? האסטרונאוט אלכסיי לאונוב היה האדם הראשון שלקח עפרונות צבעוניים וצייר זריחה מהחלל!' },
      { id: 'dance', en: 'dance', he: 'לרקוד', emoji: '💃', phonetic: 'דֵאנְס (dan-ce)', partialSim: 'danc', fact: '💃 הידעתם? דבורים "רוקדות" ריק מיוחד באוויר כדי לספר לחברות שלהן איפה יש פרחים מתוקים!' },
      { id: 'sleep', en: 'sleep', he: 'לישון', emoji: '🛌', phonetic: 'סְלִיפּ (slee-p)', partialSim: 'slee', fact: '🛌 הידעתם? בזמן השינה המוח שלנו מארגן ושומר את כל המילים החדשות שלמדנו באנגלית!' },
      { id: 'school', en: 'school', he: 'בית ספר', emoji: '🏫', phonetic: 'סְקוּל (sch-ool)', partialSim: 'scho', fact: '🏫 הידעתם? יש בית ספר מיוחד לאסטרונאוטים שבו לומדים להטיס חלליות ולתקן רובוטים!' },
      { id: 'park', en: 'park', he: 'פארק', emoji: '🌳', phonetic: 'פָּארְק (par-k)', partialSim: 'par', fact: '🌳 הידעתם? עצים בפארק מייצרים חמצן נקי שכולנו נושמים בכל רגע!' },
      { id: 'beach', en: 'beach', he: 'חוף ים', emoji: '🏖️', phonetic: 'בִּיץ׳ (bea-ch)', partialSim: 'beac', fact: '🏖️ הידעתם? הגלים בחוף הים מושפעים מכוח המשיכה של הירח שבחלל!' },
      { id: 'pool', en: 'pool', he: 'בריכה', emoji: '🏊‍♂️', phonetic: 'פּוּל (poo-l)', partialSim: 'poo', fact: '🏊‍♂️ הידעתם? בבריכת האימונים של נאס"א יש דגם אמיתי של תחנת החלל מתחת למים!' },
      { id: 'hotel', en: 'hotel', he: 'מלון', emoji: '🏨', phonetic: 'הוֹ-טֵל (ho-tel)', partialSim: 'hote', fact: '🏨 הידעתם? מדענים ומהנדסים כבר מתכננים לבנות בעתיד מלון אמיתי שמקיף את כדור הארץ!' },
      { id: 'bus', en: 'bus', he: 'אוטובוס', emoji: '🚌', phonetic: 'בָּאס (bu-s)', partialSim: 'bu', fact: '🚌 הידעתם? אוטובוס אחד יכול להסיע כ-50 נוסעים ולחסוך מקום של עשרות מכוניות על הכביש!' },
      { id: 'car', en: 'car', he: 'מכונית', emoji: '🚗', phonetic: 'קָאר (ca-r)', partialSim: 'ca', fact: '🚗 הידעתם? האסטרונאוטים של אפולו נהגו במכונית חשמלית מיוחדת על פני הירח!' },
      { id: 'plane', en: 'plane', he: 'מטוס', emoji: '✈️', phonetic: 'פְּלֵיין (pla-ne)', partialSim: 'plan', fact: '✈️ הידעתם? מטוס נוסעים טס בגובה של כ-10 קילומטרים מעל העננים!' },
      { id: 'teacher', en: 'teacher', he: 'מורה', emoji: '👩‍🏫', phonetic: 'טִי-צֶ׳ר (tea-cher)', partialSim: 'teach', fact: '👩‍🏫 הידעתם? אסטרונאוטים רבים מעבירים שיעורי מדע בשידור חי מהחלל יחד עם מורים בכיתה!' },
      { id: 'pencil', en: 'pencil', he: 'עיפרון', emoji: '✏️', phonetic: 'פֶּנְ-סִיל (pen-cil)', partialSim: 'penc', fact: '✏️ הידעתם? בעיפרון אחד רגיל אפשר לצייר קו באורך של כ-50 קילומטרים!' },
      { id: 'hat', en: 'hat', he: 'כובע', emoji: '🧢', phonetic: 'הֵאט (ha-t)', partialSim: 'ha', fact: '🧢 הידעתם? כובע מגן עלינו מהשמש בכדור הארץ, וקסדת חלל מגנה מקרינת השמש בחלל!' },
      { id: 'shoes', en: 'shoes', he: 'נעליים', emoji: '👟', phonetic: 'שׁוּז (sh-oes)', partialSim: 'shoe', fact: '👟 הידעתם? המגפיים של חליפת החלל השאירו על הירח עקבות שיישארו שם מיליוני שנים!' },
      { id: 'hot', en: 'hot', he: 'חם', emoji: '🥵', phonetic: 'הוֹט (ho-t)', partialSim: 'ho', fact: '🥵 הידעתם? כוכב הלכת נוגה הוא החם ביותר במערכת השמש — יותר מ-460 מעלות!' },
      { id: 'cold', en: 'cold', he: 'קר', emoji: '🥶', phonetic: 'קוֹלְד (co-ld)', partialSim: 'col', fact: '🥶 הידעתם? בחלל החיצון בצל כדור הארץ קר מאוד — יותר ממינוס 150 מעלות!' },
      { id: 'rain', en: 'rain', he: 'גשם', emoji: '🌧️', phonetic: 'רֵיין (rai-n)', partialSim: 'rai', fact: '🌧️ הידעתם? על כוכב הלכת נפטון מדענים משערים שיורד לפעמים גשם של יהלומים זעירים!' }
    ],
    sentences: [
      { id: 'u3_s1', en: 'I am happy today', he: 'אני שמח היום', words: ['I', 'am', 'happy', 'today'], partialSim: 'happy today' },
      { id: 'u3_s2', en: 'I am tired now', he: 'אני עייף עכשיו', words: ['I', 'am', 'tired', 'now'], partialSim: 'tired now' },
      { id: 'u3_s3', en: 'I am very thirsty', he: 'אני מאוד צמא', words: ['I', 'am', 'very', 'thirsty'], partialSim: 'very thirsty' },
      { id: 'u3_s4', en: 'I can swim', he: 'אני יודע לשחות', words: ['I', 'can', 'swim'], partialSim: 'can swim' },
      { id: 'u3_s5', en: 'I can jump high', he: 'אני יכול לקפוץ גבוה', words: ['I', 'can', 'jump', 'high'], partialSim: 'jump high' },
      { id: 'u3_s6', en: 'I like to draw', he: 'אני אוהב לצייר', words: ['I', 'like', 'to', 'draw'], partialSim: 'like to draw' },
      { id: 'u3_s7', en: 'Can we go to the pool', he: 'אפשר ללכת לבריכה?', words: ['Can', 'we', 'go', 'to', 'the', 'pool'], partialSim: 'go to pool' },
      { id: 'u3_s8', en: 'Can we go to the park', he: 'אפשר ללכת לפארק?', words: ['Can', 'we', 'go', 'to', 'the', 'park'], partialSim: 'go to park' },
      { id: 'u3_s9', en: 'I go to school', he: 'אני הולך לבית הספר', words: ['I', 'go', 'to', 'school'], partialSim: 'go to school' },
      { id: 'u3_s10', en: 'Where is my hat', he: 'איפה הכובע שלי?', words: ['Where', 'is', 'my', 'hat'], partialSim: 'where my hat' },
      { id: 'u3_s11', en: 'It is hot today', he: 'חם היום', words: ['It', 'is', 'hot', 'today'], partialSim: 'hot today' },
      { id: 'u3_s12', en: 'Excuse me please', he: 'סליחה, בבקשה', words: ['Excuse', 'me', 'please'], partialSim: 'excuse me' }
    ],
    bossQuestions: [
      {
        id: 'u3_b1',
        qHe: 'זורג שואל: "איך את/ה מרגיש/ה היום במסע החלל?"',
        qEn: 'How are you feeling today?',
        options: [
          { en: 'I am happy today', he: 'אני שמח היום' },
          { en: 'I am a pencil today', he: 'אני עיפרון היום' },
          { en: 'I am a bus today', he: 'אני אוטובוס היום' }
        ],
        correctEn: 'I am happy today',
        partialSim: 'happy today',
        hitQuote: '👾 זורג: "קראק! 💥 המגן הראשון נסדק! איזה מצב רוח מעולה!"'
      },
      {
        id: 'u3_b2',
        qHe: 'זורג שואל: "מה את/ה יודע/ת לעשות בתוך המים?"',
        qEn: 'What can you do in the water?',
        options: [
          { en: 'I can swim', he: 'אני יודע לשחות' },
          { en: 'I can drive a hotel', he: 'אני יכול לנהוג במלון' },
          { en: 'I can eat my shoes', he: 'אני יכול לאכול את הנעליים שלי' }
        ],
        correctEn: 'I can swim',
        partialSim: 'can swim',
        hitQuote: '👾 זורג: "ספלאש! 💥 המגן השני התפוצץ! שחייה אלופה!"'
      },
      {
        id: 'u3_b3',
        qHe: 'זורג שואל: "לאן מתחשק לכם ללכת ביום חם?"',
        qEn: 'Where do you want to go on a hot day?',
        options: [
          { en: 'Can we go to the pool', he: 'אפשר ללכת לבריכה?' },
          { en: 'Can we go to a pencil', he: 'אפשר ללכת לעיפרון?' },
          { en: 'Can we go inside a hat', he: 'אפשר ללכת לתוך כובע?' }
        ],
        correctEn: 'Can we go to the pool',
        partialSim: 'go to pool',
        hitQuote: '👾 זורג: "קראק! 💥 המגן השלישי שלי נשבר! הגעתם כבר לחצי הדרך!"'
      },
      {
        id: 'u3_b4',
        qHe: 'זורג שואל: "מה את/ה אוהב/ת לעשות עם צבעים ועיפרון?"',
        qEn: 'What do you like to do with pencils?',
        options: [
          { en: 'I like to draw', he: 'אני אוהב לצייר' },
          { en: 'I like to bus', he: 'אני אוהב לאוטובוס' },
          { en: 'I like to rain', he: 'אני אוהב לגשם' }
        ],
        correctEn: 'I like to draw',
        partialSim: 'I like draw',
        hitQuote: '👾 זורג: "זאפ! 💥 המגן הרביעי התפוצץ! איזה כישרון ציור!"'
      },
      {
        id: 'u3_b5',
        qHe: 'זורג שואל: "לאן הולכים בבוקר כדי ללמוד עם המורה?"',
        qEn: 'Where do you go in the morning?',
        options: [
          { en: 'I go to school', he: 'אני הולך לבית הספר' },
          { en: 'I go to shoes', he: 'אני הולך לנעליים' },
          { en: 'I go to cold', he: 'אני הולך לקר' }
        ],
        correctEn: 'I go to school',
        partialSim: 'I go school',
        hitQuote: '👾 זורג: "בזזזט! 💥 המגן החמישי נשבר! נשאר לי רק מגן אחרון!"'
      },
      {
        id: 'u3_b6',
        qHe: 'זורג שואל: "מה שואלים כשלא מוצאים את הכובע לפני טיול?"',
        qEn: 'What do you ask when you cannot find your hat?',
        options: [
          { en: 'Where is my hat', he: 'איפה הכובע שלי?' },
          { en: 'Where is my jump', he: 'איפה הקפיצה שלי?' },
          { en: 'Where is my happy', he: 'איפה השמח שלי?' }
        ],
        correctEn: 'Where is my hat',
        partialSim: 'where my hat',
        hitQuote: '👾 זורג: "בום טראח! 💥 כל 6 המגנים שלי נשברו! החללית שלכם ממריאה לטיול בגלקסיה! 🚀"'
      }
    ]
  },
  g4: {
    label: 'כיתה ד׳',
    words: [
      { id: 'vegetables', en: 'vegetables', he: 'ירקות', emoji: '🥦', phonetic: 'וֶג׳-טְבּוּלְז (veg-ta-bles)', partialSim: 'vegetable', fact: '🥦 הידעתם? האסטרונאוטים בתחנת החלל הבינלאומית הצליחו לגדל חסה וירקות בלי כוח כבידה!' },
      { id: 'teeth', en: 'teeth', he: 'שיניים', emoji: '🦷', phonetic: 'טִית׳ (tee-th)', partialSim: 'teet', fact: '🦷 הידעתם? לכריש יכולות לצמוח יותר מ-20,000 שיניים חדשות במהלך חייו!' },
      { id: 'table', en: 'table', he: 'שולחן', emoji: '🪑', phonetic: 'טֵיי-בּוֹל (ta-ble)', partialSim: 'tabel', fact: '🪑 הידעתם? בחללית השולחן מצויד בסקוטש ובמגנטים כדי שהצלחות לא ירחפו באוויר!' },
      { id: 'friends', en: 'friends', he: 'חברים', emoji: '🧑‍🤝‍🧑', phonetic: 'פְרֶנְדְז (frien-ds)', partialSim: 'friend', fact: '🧑‍🤝‍🧑 הידעתם? לוטרות ים מחזיקות ידיים עם החברים שלהן בזמן השינה כדי לא להיסחף!' },
      { id: 'ball', en: 'ball', he: 'כדור', emoji: '⚽', phonetic: 'בּוֹל (ba-ll)', partialSim: 'bal', fact: '⚽ הידעתם? בחלל כדור שזורקים לא נופל לרצפה אלא ממשיך לרחף בקו ישר!' },
      { id: 'water', en: 'water', he: 'מים', emoji: '💧', phonetic: 'ווֹ-טֶר (wa-ter)', partialSim: 'wate', fact: '💧 הידעתם? בחלל טיפות מים מרחפות כמו כדורי בדולח ואסטרונאוטים שותים אותן עם קשית מיוחדת!' },
      { id: 'happy', en: 'happy', he: 'שמח', emoji: '😄', phonetic: 'הַא-פִּי (ha-ppy)', partialSim: 'hapi', fact: '😄 הידעתם? חיוך מפעיל מיד חומרים משמחים במוח גם כשאנחנו מתרגלים אנגלית!' },
      { id: 'apple', en: 'apple', he: 'תפוח', emoji: '🍎', phonetic: 'אֵפּ-אֶל (ap-ple)', partialSim: 'apel', fact: '🍎 הידעתם? תפוחים צפים במים כי 25% מהנפח של התפוח הוא בכלל אוויר!' }
    ],
    sentences: [
      { id: 'g4_s1', en: 'I eat healthy vegetables', he: 'אני אוכל ירקות בריאים', words: ['I', 'eat', 'healthy', 'vegetables'], partialSim: 'I eat vegetables' },
      { id: 'g4_s2', en: 'We brush our teeth', he: 'אנחנו מצחצחים את השיניים שלנו', words: ['We', 'brush', 'our', 'teeth'], partialSim: 'We brush teeth' },
      { id: 'g4_s3', en: 'The apple is on the table', he: 'התפוח נמצא על השולחן', words: ['The', 'apple', 'is', 'on', 'the', 'table'], partialSim: 'apple on table' },
      { id: 'g4_s4', en: 'I play ball with my friends', he: 'אני משחק בכדור עם החברים שלי', words: ['I', 'play', 'ball', 'with', 'my', 'friends'], partialSim: 'I play ball friends' },
      { id: 'g4_s5', en: 'I drink clean water', he: 'אני שותה מים נקיים', words: ['I', 'drink', 'clean', 'water'], partialSim: 'I drink water' },
      { id: 'g4_s6', en: 'I am happy with my friends', he: 'אני שמח עם החברים שלי', words: ['I', 'am', 'happy', 'with', 'my', 'friends'], partialSim: 'happy with friends' }
    ],
    bossQuestions: [
      {
        id: 'g4_b1',
        qHe: 'זורג שואל: "מה אסטרונאוטים חייבים לעשות כל בוקר וערב כדי לשמור על השיניים?"',
        qEn: 'How do you keep your teeth clean?',
        options: [
          { en: 'We brush our teeth', he: 'אנחנו מצחצחים שיניים' },
          { en: 'We jump on the table', he: 'אנחנו קופצים על השולחן' },
          { en: 'We throw a ball', he: 'אנחנו זורקים כדור' }
        ],
        correctEn: 'We brush our teeth',
        partialSim: 'brush our teeth',
        hitQuote: '👾 זורג: "קראק! 💥 המגן הראשון נשבר! אנגלית מצוינת של כיתה ד׳!"'
      },
      {
        id: 'g4_b2',
        qHe: 'זורג שואל: "מה שותים האסטרונאוטים בחללית כשאין מיץ?"',
        qEn: 'What do astronauts drink in space?',
        options: [
          { en: 'They drink clean water', he: 'הם שותים מים נקיים' },
          { en: 'They drink a table', he: 'הם שותים שולחן' },
          { en: 'They drink a ball', he: 'הם שותים כדור' }
        ],
        correctEn: 'They drink clean water',
        partialSim: 'drink clean water',
        hitQuote: '👾 זורג: "בזזזט! 💥 המגן השני התפוצץ! אתם ממש חזקים באנגלית!"'
      },
      {
        id: 'g4_b3',
        qHe: 'זורג שואל: "עם מי הכי כיף לשחק כדורגל אחרי הנחיתה?"',
        qEn: 'Who do you play ball with?',
        options: [
          { en: 'I play with my friends', he: 'אני משחק עם החברים שלי' },
          { en: 'I play with my teeth', he: 'אני משחק עם השיניים שלי' },
          { en: 'I play with vegetables', he: 'אני משחק עם ירקות' }
        ],
        correctEn: 'I play with my friends',
        partialSim: 'play with my friends',
        hitQuote: '👾 זורג: "וואו! 💥 המגן השלישי שלי נשבר! הגעתם כבר לחצי הדרך!"'
      },
      {
        id: 'g4_b4',
        qHe: 'זורג שואל: "מה אסטרונאוטים אוכלים כדי להישאר בריאים וחזקים?"',
        qEn: 'What healthy food do you eat?',
        options: [
          { en: 'I eat healthy vegetables', he: 'אני אוכל ירקות בריאים' },
          { en: 'I eat a wooden table', he: 'אני אוכל שולחן מעץ' },
          { en: 'I eat a space ball', he: 'אני אוכל כדור חלל' }
        ],
        correctEn: 'I eat healthy vegetables',
        partialSim: 'I eat vegetables',
        hitQuote: '👾 זורג: "זאפ! 💥 המגן הרביעי התנפץ! ירקות בריאים נותנים כוח על!"'
      },
      {
        id: 'g4_b5',
        qHe: 'זורג שואל: "איפה מונח התפוח האדום בחללית?"',
        qEn: 'Where is the apple?',
        options: [
          { en: 'The apple is on the table', he: 'התפוח נמצא על השולחן' },
          { en: 'The apple is inside a ball', he: 'התפוח נמצא בתוך כדור' },
          { en: 'The apple is on my teeth', he: 'התפוח נמצא על השיניים שלי' }
        ],
        correctEn: 'The apple is on the table',
        partialSim: 'apple on table',
        hitQuote: '👾 זורג: "בזזזט! 💥 המגן החמישי נשבר! נשאר לי רק מגן אחד אחרון!"'
      },
      {
        id: 'g4_b6',
        qHe: 'זורג שואל: "איך את/ה מרגיש/ה כשאת/ה מבלה עם החברים?"',
        qEn: 'How do you feel with your friends?',
        options: [
          { en: 'I am happy with my friends', he: 'אני שמח עם החברים שלי' },
          { en: 'I am a table with water', he: 'אני שולחן עם מים' },
          { en: 'I am a ball with teeth', he: 'אני כדור עם שיניים' }
        ],
        correctEn: 'I am happy with my friends',
        partialSim: 'happy with friends',
        hitQuote: '👾 זורג: "בום טראח! 💥 כל 6 המגנים שלי נשברו! אתם קפטנים אמיתיים של אנגלית! 🚀"'
      }
    ]
  }
};

const SHOP_ITEMS = [
  { id: 'helmet', name: 'קסדת חלל', emoji: '🧑‍🚀', price: 0 },
  { id: 'glasses', name: 'משקפי טייס', emoji: '🕶️', price: 15 },
  { id: 'crown', name: 'כתר קפטן הגלקסיה', emoji: '👑', price: 25 },
  { id: 'wizard', name: 'כובע קוסם כוכבים', emoji: '🎩', price: 30 },
  { id: 'supernova', name: 'מסיכת סופר-נובה', emoji: '🦸', price: 40 }
];

const CHEST_REWARDS = {
  star: { title: '🎁 תיבת כוכב', coins: 50, itemId: 'glasses', itemName: 'משקפי טייס כוכביים 🕶️' },
  galaxy: { title: '🎁 תיבת גלקסיה', coins: 50, itemId: 'crown', itemName: 'כתר קפטן הגלקסיה 👑' },
  supernova: { title: '🎁 תיבת סופר-נובה', coins: 50, itemId: 'supernova', itemName: 'מסיכת סופר-נובה נדירה 🦸' }
};

const STORAGE_KEY = 'speakquest_v2_state';

function createDefaultGradeProgress() {
  return {
    batteryCellsCharged: 0,
    batteryQIndex: 0,
    chargedWords: {},
    fixedSentences: {},
    bossShieldsBroken: 0,
    bossRoundIndex: 0,
    chestClaimed: null,
    notifiedBattery: false,
    notifiedStage2: false,
    notifiedStage3: false
  };
}

let state = {
  grade: 'g2',
  g2Unit: 'u1',
  unlockAll: false,
  storyDismissed: false,
  stars: 0,
  coins: 20,
  streak: 0,
  turtleShieldActive: false,
  ownedItems: ['helmet'],
  equippedItem: 'helmet',
  activeScreen: 'screen-hub',
  s1WordIndex: 0,
  s2SentenceIndex: 0,
  s2Assembled: [],
  s3SelectedOptionEn: '',
  rotatedWords: null,
  rotatedSentences: null,
  batteryQuizDeck: null,
  lastRecordedAudioUrl: null,
  lastSpokenTarget: '',
  progress: {
    g2_u1: createDefaultGradeProgress(),
    g2_u2: createDefaultGradeProgress(),
    g2_u3: createDefaultGradeProgress(),
    g4: createDefaultGradeProgress()
  }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = {
        ...state,
        ...parsed,
        grade: parsed.grade === 'g4' ? 'g4' : 'g2',
        g2Unit: (parsed.g2Unit === 'u2' || parsed.g2Unit === 'u3') ? parsed.g2Unit : 'u1',
        rotatedWords: null,
        rotatedSentences: null,
        batteryQuizDeck: null,
        progress: {
          g2_u1: { ...createDefaultGradeProgress(), ...(parsed.progress?.g2_u1 || {}) },
          g2_u2: { ...createDefaultGradeProgress(), ...(parsed.progress?.g2_u2 || {}) },
          g2_u3: { ...createDefaultGradeProgress(), ...(parsed.progress?.g2_u3 || {}) },
          g4: { ...createDefaultGradeProgress(), ...(parsed.progress?.g4 || {}) }
        }
      };
    }
  } catch (e) {
    console.warn('Could not load saved state:', e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Could not save state:', e);
  }
}

function getActiveKey() {
  if (state.grade === 'g2') {
    if (state.g2Unit === 'u3') return 'g2_u3';
    if (state.g2Unit === 'u2') return 'g2_u2';
    return 'g2_u1';
  }
  return 'g4';
}

function getGradeData() {
  const raw = CURRICULUM[getActiveKey()];
  return {
    ...raw,
    words: state.rotatedWords || raw.words,
    sentences: state.rotatedSentences || raw.sentences
  };
}

function getGradeProg() {
  return state.progress[getActiveKey()];
}

function shuffleList(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function rerollRotation() {
  const raw = CURRICULUM[getActiveKey()];
  state.rotatedWords = shuffleList(raw.words).slice(0, Math.min(8, raw.words.length));
  state.rotatedSentences = shuffleList(raw.sentences).slice(0, Math.min(6, raw.sentences.length));
  const quizTargets = shuffleList(raw.words).slice(0, Math.min(6, raw.words.length));
  state.batteryQuizDeck = quizTargets.map(target => {
    const distractors = shuffleList(raw.words.filter(w => w.id !== target.id)).slice(0, 3);
    return {
      target,
      choices: shuffleList([target, ...distractors])
    };
  });
  state.s1WordIndex = 0;
  state.s2SentenceIndex = 0;
  state.s2Assembled = [];
  if (document.getElementById('stage1-word-grid')) {
    renderHUDAndMeter();
    if (typeof renderBatteryStage === 'function') renderBatteryStage();
    if (typeof renderStage1 === 'function') renderStage1();
    if (typeof renderStage2 === 'function') renderStage2();
  }
}

function switchV2Unit(u) {
  if (u !== 'u1' && u !== 'u2' && u !== 'u3') return;
  state.grade = 'g2';
  state.g2Unit = u;
  state.s1WordIndex = 0;
  state.s2SentenceIndex = 0;
  state.s2Assembled = [];
  state.s3SelectedOptionEn = '';
  rerollRotation();
  setCosmoSpeech(`עברנו אל ${getGradeData().label}! בואו נטען את הסוללה וגבישי הקול!`);
  saveState();
  renderHUDAndMeter();
  navigateToScreen(state.activeScreen || 'screen-hub');
  if (window.refreshArcadeOnUnitChange) window.refreshArcadeOnUnitChange();
}

window.rerollRotation = rerollRotation;
window.switchV2Unit = switchV2Unit;

/* Counts & Stage Unlock Logic */
function getBatteryCount() {
  return Math.min(6, getGradeProg().batteryCellsCharged || 0);
}

function getCrystalsCount() {
  return Object.keys(getGradeProg().chargedWords).length;
}

function getEnginesCount() {
  return Object.keys(getGradeProg().fixedSentences).length;
}

function getBossBrokenCount() {
  return getGradeProg().bossShieldsBroken || 0;
}

function isStage2Unlocked() {
  return state.unlockAll || getCrystalsCount() >= 6;
}

function isStage3Unlocked() {
  return state.unlockAll || (getCrystalsCount() >= 6 && getEnginesCount() >= 6);
}

function isVictoryUnlocked() {
  return state.unlockAll || getBossBrokenCount() >= 6;
}

function computeUnitRepairPercent(key) {
  const prog = state.progress[key] || createDefaultGradeProgress();
  const bat = Math.min(6, prog.batteryCellsCharged || 0);
  const c = Math.min(6, Object.keys(prog.chargedWords || {}).length);
  const e = Math.min(6, Object.keys(prog.fixedSentences || {}).length);
  const b = Math.min(6, prog.bossShieldsBroken || 0);
  if (bat === 6 && c === 6 && e === 6 && b === 6) return 100;
  const batPct = Math.round((bat / 6) * 25);
  const crystalPct = Math.round((c / 6) * 25);
  const enginePct = Math.round((e / 6) * 25);
  const bossPct = Math.round((b / 6) * 25);
  return Math.min(99, batPct + crystalPct + enginePct + bossPct);
}

function computeRepairPercent() {
  return computeUnitRepairPercent(getActiveKey());
}

/* Strict Levenshtein Speech Examiner */
function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
}

function normalizeText(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function similarityRatio(a, b) {
  const s1 = normalizeText(a);
  const s2 = normalizeText(b);
  if (!s1 && !s2) return 1;
  if (!s1 || !s2) return 0;
  const maxLen = Math.max(s1.length, s2.length);
  const dist = levenshtein(s1, s2);
  return Math.max(0, (maxLen - dist) / maxLen);
}

function evaluateSpeech(targetText, spokenText) {
  const cleanTarget = normalizeText(targetText);
  const cleanSpoken = normalizeText(spokenText);

  const targetWords = cleanTarget.split(' ').filter(Boolean);
  const spokenWords = cleanSpoken.split(' ').filter(Boolean);

  const wordBreakdown = targetWords.map((tWord, idx) => {
    let bestSim = 0;
    const candidate = spokenWords[idx];
    if (candidate) {
      bestSim = similarityRatio(tWord, candidate);
    }
    for (const sw of spokenWords) {
      const sim = similarityRatio(tWord, sw);
      if (sim > bestSim) bestSim = sim;
    }
    let status = 'miss';
    if (bestSim >= 0.84) status = 'ok';
    else if (bestSim >= 0.5) status = 'close';
    return { word: tWord, status, sim: bestSim };
  });

  const overallCharSim = similarityRatio(cleanTarget, cleanSpoken);
  const avgWordSim = wordBreakdown.length
    ? wordBreakdown.reduce((acc, w) => acc + w.sim, 0) / wordBreakdown.length
    : 0;
  const scorePct = Math.round(((overallCharSim * 0.55) + (avgWordSim * 0.45)) * 100);

  let stars = 0;
  let baseCoins = 0;
  let verdictTitle = '';

  if (scorePct >= 85) {
    stars = 3;
    baseCoins = 10;
    verdictTitle = '🌟 ביצוע מושלם! 3 כוכבים!';
  } else if (scorePct >= 55) {
    stars = 2;
    baseCoins = 6;
    verdictTitle = '⭐⭐ קרוב מאוד! 2 כוכבים — הגביש נטען!';
  } else if (scorePct >= 25) {
    stars = 1;
    baseCoins = 0;
    verdictTitle = '⭐ כוכב 1 (0 נק׳) — כמעט! בואו ננסה שוב עם מגן הצב!';
  } else {
    stars = 0;
    baseCoins = 0;
    verdictTitle = '❌ לא זוהתה המילה הנכונה (0 נק׳) — מגן הצב של קוסמו הופעל!';
  }

  return {
    targetText,
    spokenText: spokenText || '(לא נשמע קול)',
    scorePct,
    stars,
    baseCoins,
    verdictTitle,
    wordBreakdown
  };
}

/* Text-To-Speech Helper */
function speakEnglish(text, rate = 0.95) {
  state.lastSpokenTarget = text;
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = rate;
    window.speechSynthesis.speak(utter);
  } catch (e) {
    console.warn('TTS error:', e);
  }
}

/* Confetti Effect */
function fireConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const pieces = Array.from({ length: 75 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 120,
    w: 8 + Math.random() * 6,
    h: 10 + Math.random() * 8,
    vy: 3 + Math.random() * 4,
    vx: -2 + Math.random() * 4,
    color: ['#f59e0b', '#10b981', '#ec4899', '#38bdf8', '#a855f7'][Math.floor(Math.random() * 5)]
  }));
  let frame = 0;
  function step() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of pieces) {
      p.x += p.vx;
      p.y += p.vy;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.w, p.h);
    }
    frame++;
    if (frame < 110) {
      requestAnimationFrame(step);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(step);
}

/* Update HUD, Spaceship Repair Meter, Rank, Streak, and Stage Tabs */
function renderHUDAndMeter() {
  document.getElementById('hud-stars').textContent = state.stars;
  document.getElementById('hud-coins').textContent = state.coins;
  const gwStars = document.getElementById('gateway-stars');
  if (gwStars) gwStars.textContent = state.stars;
  const gwCoins = document.getElementById('gateway-coins');
  if (gwCoins) gwCoins.textContent = state.coins;
  const mathStars = document.getElementById('math-hud-stars');
  if (mathStars) mathStars.textContent = state.stars;
  const mathCoins = document.getElementById('math-hud-coins');
  if (mathCoins) mathCoins.textContent = state.coins;
  document.getElementById('active-grade-label').textContent = getGradeData().label;

  // Grade pill buttons & V2 Unit Bar
  document.getElementById('btn-grade-g2').classList.toggle('active', state.grade === 'g2');
  document.getElementById('btn-grade-g4').classList.toggle('active', state.grade === 'g4');
  const unitBar = document.getElementById('v2-unit-bar');
  if (unitBar) unitBar.classList.toggle('hidden', state.grade !== 'g2');
  const btnU1 = document.getElementById('btn-v2-u1');
  if (btnU1) btnU1.classList.toggle('active', state.g2Unit === 'u1');
  const btnU2 = document.getElementById('btn-v2-u2');
  if (btnU2) btnU2.classList.toggle('active', state.g2Unit === 'u2');
  const btnU3 = document.getElementById('btn-v2-u3');
  if (btnU3) btnU3.classList.toggle('active', state.g2Unit === 'u3');

  const pctU1 = document.getElementById('pct-v2-u1');
  if (pctU1) pctU1.textContent = `${computeUnitRepairPercent('g2_u1')}%`;
  const pctU2 = document.getElementById('pct-v2-u2');
  if (pctU2) pctU2.textContent = `${computeUnitRepairPercent('g2_u2')}%`;
  const pctU3 = document.getElementById('pct-v2-u3');
  if (pctU3) pctU3.textContent = `${computeUnitRepairPercent('g2_u3')}%`;

  // Teacher override checkbox
  document.getElementById('unlock-all-toggle').checked = state.unlockAll;

  // Story banner visibility
  document.getElementById('story-banner').classList.toggle('hidden', state.storyDismissed);

  // Equipped Cosmo accessory
  const itemObj = SHOP_ITEMS.find(i => i.id === state.equippedItem) || SHOP_ITEMS[0];
  document.getElementById('cosmo-accessory-emoji').textContent = itemObj.emoji;

  // Spaceship Repair & Launch Meter (0% - 100%)
  const battery = Math.min(6, getBatteryCount());
  const crystals = Math.min(6, getCrystalsCount());
  const engines = Math.min(6, getEnginesCount());
  const brokenShields = Math.min(6, getBossBrokenCount());
  const remainingShields = Math.max(0, 6 - brokenShields);
  const pct = computeRepairPercent();

  document.getElementById('spaceship-meter-pct').textContent = `${pct}%`;
  document.getElementById('spaceship-meter-fill').style.width = `${pct}%`;
  document.getElementById('spaceship-progressbar').setAttribute('aria-valuenow', String(pct));

  const cpBattery = document.getElementById('cp-battery');
  if (cpBattery) cpBattery.textContent = `🔋 סוללת מילים: ${battery}/6`;
  document.getElementById('cp-crystals').textContent = `💎 גבישי קול: ${crystals}/6`;
  document.getElementById('cp-engines').textContent = `🔧 מנועי משפט: ${engines}/6`;
  document.getElementById('cp-shields').textContent = `🛡️ מגני זורג שנשברו: ${brokenShields}/6`;

  const shipVisual = document.getElementById('spaceship-visual');
  const stateText = document.getElementById('spaceship-state-text');
  const rankBadge = document.getElementById('player-rank-badge');

  shipVisual.classList.toggle('launching', pct >= 67);

  if (pct === 100) {
    shipVisual.textContent = '🌟🚀';
    stateText.textContent = '🌟🚀 ניצחון! החללית שוגרה לחלל!';
    rankBadge.textContent = 'דרגה: קפטן אנגלית 🥇';
  } else if (crystals >= 6 && engines >= 6) {
    shipVisual.textContent = '🚀🔥';
    stateText.textContent = `🚀🔥 החללית מוכנה! הביסו את זורג שומר השער (${remainingShields} מגנים ${'🛡️'.repeat(remainingShields)})`;
    rankBadge.textContent = 'דרגה: טייס משנה 🥈';
  } else if (crystals >= 6) {
    shipVisual.textContent = '🔋⚡';
    stateText.textContent = `🔋⚡ הסוללה נטענה! עכשיו מתקנים את המנוע (${engines}/6 משפטים)`;
    rankBadge.textContent = 'דרגה: טייס משנה 🥈';
  } else {
    shipVisual.textContent = '🛸💨';
    stateText.textContent = `🛸💨 חללית כבויה — צריכה 6 גבישי מילים (${crystals}/6)`;
    rankBadge.textContent = 'דרגה: טירון חלל 🥉';
  }

  // Combo Fire Streak & Turtle Rescue Shield Badges
  const streakEl = document.getElementById('streak-badge');
  if (state.streak >= 2) {
    streakEl.textContent = `🔥 רצף x${state.streak}! בונוס מטבעות כפול!`;
    streakEl.classList.add('hot');
  } else {
    streakEl.textContent = `🔥 רצף x${state.streak}`;
    streakEl.classList.remove('hot');
  }

  const turtleEl = document.getElementById('turtle-shield-badge');
  turtleEl.classList.toggle('hidden', !state.turtleShieldActive);

  // Stage Tabs & Hub Ladder
  const s2Open = isStage2Unlocked();
  const s3Open = isStage3Unlocked();
  const vicOpen = isVictoryUnlocked();

  const tabBattery = document.getElementById('tab-battery-count');
  if (tabBattery) tabBattery.textContent = `${battery}/6`;
  document.getElementById('tab-crystals-count').textContent = `${crystals}/6`;
  document.getElementById('tab-engines-count').textContent = `${engines}/6`;
  document.getElementById('tab-boss-count').textContent = `${remainingShields}🛡️`;

  const tab2 = document.getElementById('tab-stage2');
  const tab3 = document.getElementById('tab-stage3');
  const tabVic = document.getElementById('tab-victory');

  tab2.classList.toggle('locked-tab', !s2Open);
  document.getElementById('tab-stage2-lock').textContent = s2Open ? '🟢' : '🔒';

  tab3.classList.toggle('locked-tab', !s3Open);
  document.getElementById('tab-stage3-lock').textContent = s3Open ? '🟢' : '🔒';

  tabVic.classList.toggle('hidden', !vicOpen);

  // Hub Cards
  const hubProgBat = document.getElementById('hub-progress-battery');
  if (hubProgBat) hubProgBat.textContent = `🔋 התקדמות: ${battery} / 6 תאי סוללה טעונים`;
  const hubCardBat = document.getElementById('hub-card-battery');
  if (hubCardBat) hubCardBat.classList.toggle('completed', battery >= 6);
  const hubPillBat = document.getElementById('hub-pill-battery');
  if (hubPillBat) {
    hubPillBat.textContent = battery >= 6 ? 'הסוללה מלאה! ✅' : 'שלב 1 — פתוח! 🟢';
  }

  const totalWords = getGradeData().words.length;
  document.getElementById('hub-progress-stage1').textContent =
    `💎 התקדמות: ${crystals} / 6 גבישים טעונים (מתוך ${totalWords} מילים)`;
  document.getElementById('hub-card-stage1').classList.toggle('completed', crystals >= 6);
  document.getElementById('hub-pill-stage1').textContent =
    crystals >= 6 ? 'שלב 2 — הושלם! ✅' : 'שלב 2 — פתוח! 🟢';

  const card2 = document.getElementById('hub-card-stage2');
  const btn2 = document.getElementById('btn-enter-stage2');
  card2.classList.toggle('locked', !s2Open);
  card2.classList.toggle('unlocked', s2Open && engines < 6);
  card2.classList.toggle('completed', engines >= 6);
  document.getElementById('hub-pill-stage2').textContent =
    engines >= 6 ? 'שלב 3 — הושלם! ✅' : (s2Open ? 'שלב 3 — פתוח! 🟢' : 'שלב 3 — נעול 🔒');
  document.getElementById('hub-progress-stage2').textContent = s2Open
    ? `🔧 התקדמות: ${engines} / 6 מנועי משפט תוקנו`
    : `🔒 דרישה לפתיחה: טענו 6 גבישי קול בשלב 2 (${crystals}/6)`;
  btn2.disabled = !s2Open;
  btn2.textContent = s2Open ? '🚀 כניסה לשלב 3' : '🔒 השלימו את שלב 2 קודם';

  const card3 = document.getElementById('hub-card-stage3');
  const btn3 = document.getElementById('btn-enter-stage3');
  card3.classList.toggle('locked', !s3Open);
  card3.classList.toggle('unlocked', s3Open && brokenShields < 6);
  card3.classList.toggle('completed', brokenShields >= 6);
  document.getElementById('hub-pill-stage3').textContent =
    brokenShields >= 6 ? 'שלב 4 — הבוס הובס! 🏆' : (s3Open ? 'שלב 4 — פתוח! 🟢' : 'שלב 4 — נעול 🔒');
  document.getElementById('hub-progress-stage3').textContent = s3Open
    ? `🛡️ מגני זורג שנשברו: ${brokenShields} / 6`
    : '🔒 דרישה לפתיחה: תקנו 6 מנועי משפט בשלב 3';
  btn3.disabled = !s3Open;
  btn3.textContent = s3Open ? '⚔️ כניסה לקרב הבוס זורג!' : '🔒 השלימו את שלב 3 קודם';
}

/* Switch Active Screen */
function navigateToScreen(screenId) {
  if (screenId === 'screen-stage2' && !isStage2Unlocked()) {
    setCosmoSpeech('🔒 כדי להיכנס למוסך קודי המנוע, טענו קודם 6 גבישי קול בשלב 2 (או הפעילו "מצב מורה/בדיקה" למעלה)!');
    return;
  }
  if (screenId === 'screen-stage3' && !isStage3Unlocked()) {
    setCosmoSpeech('🔒 כדי להילחם בבוס זורג, תקנו קודם 6 מנועי משפט בשלב 3 (או הפעילו "מצב מורה/בדיקה" למעלה)!');
    return;
  }

  state.activeScreen = screenId;
  document.querySelectorAll('.screen').forEach(sec => {
    sec.classList.toggle('active', sec.id === screenId);
  });
  document.querySelectorAll('.stage-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.target === screenId);
  });

  if (screenId !== 'screen-arcade') {
    if (window.onLeaveSpaceArcade) window.onLeaveSpaceArcade();
  }
  if (screenId === 'screen-battery') renderBatteryStage();
  if (screenId === 'screen-stage1') renderStage1();
  if (screenId === 'screen-stage2') renderStage2();
  if (screenId === 'screen-stage3') renderStage3();
  if (screenId === 'screen-victory') renderVictoryScreen();
  if (screenId === 'screen-arcade') {
    if (window.onEnterSpaceArcade) window.onEnterSpaceArcade();
  }
  saveState();
}

/* STAGE 0: VOCABULARY BATTERY STAGE */
function renderBatteryStage() {
  if (!state.batteryQuizDeck || !state.batteryQuizDeck.length) {
    rerollRotation();
  }
  const prog = getGradeProg();
  const charged = Math.min(6, prog.batteryCellsCharged || 0);
  const deck = state.batteryQuizDeck || [];
  if (!deck.length) return;

  const chargeLabel = document.getElementById('battery-charge-label');
  if (chargeLabel) {
    chargeLabel.textContent = `🔋 טעינת סוללת החללית: ${charged} / 6 תאים`;
  }

  const cellsGrid = document.getElementById('battery-cells-grid');
  if (cellsGrid) {
    cellsGrid.innerHTML = Array.from({ length: 6 }, (_, i) => {
      const isCharged = i < charged;
      return `<div class="battery-cell ${isCharged ? 'charged' : ''}">${isCharged ? '⚡' : (i + 1)}</div>`;
    }).join('');
  }

  const qIdx = (prog.batteryQIndex || 0) % deck.length;
  const currentQ = deck[qIdx];

  const qBadge = document.getElementById('battery-q-badge');
  if (qBadge) {
    qBadge.textContent = `שאלה ${qIdx + 1} מתוך ${deck.length}`;
  }

  const qPrompt = document.getElementById('battery-q-prompt');
  if (qPrompt) {
    qPrompt.textContent = 'הקשיבו למילה באנגלית ובחרו את הפירוש הנכון בעברית:';
  }

  const qTarget = document.getElementById('battery-q-target');
  if (qTarget) {
    qTarget.textContent = currentQ.target.en;
  }

  const choicesGrid = document.getElementById('battery-choices-grid');
  if (choicesGrid) {
    choicesGrid.innerHTML = currentQ.choices.map(choice => `
      <button type="button" class="battery-choice-btn" data-choice-id="${choice.id}">
        ${choice.he}
      </button>
    `).join('');

    choicesGrid.querySelectorAll('.battery-choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const pickedId = btn.dataset.choiceId;
        const feedbackEl = document.getElementById('feedback-battery');
        if (pickedId === currentQ.target.id) {
          if (prog.batteryCellsCharged < 6) {
            prog.batteryCellsCharged += 1;
          }
          state.stars += 1;
          state.coins += 3;
          state.streak += 1;
          prog.batteryQIndex = (qIdx + 1) % deck.length;
          setCosmoSpeech(`⚡ כל הכבוד! "${currentQ.target.en}" פירושו "${currentQ.target.he}"! טענו תא סוללה (${Math.min(6, prog.batteryCellsCharged)}/6)`);
          if (feedbackEl) {
            feedbackEl.className = 'feedback-card stars-3';
            feedbackEl.innerHTML = `
              <div class="feedback-header">
                <strong>⚡ תשובה מדויקת! תא סוללה נטען! (+3 🪙, +1 ⭐)</strong>
                <span class="stars-display">⭐⭐⭐</span>
              </div>
              <div style="margin-top:6px; font-weight:700;">
                ${currentQ.target.emoji} <span class="ltr">${currentQ.target.en}</span> = ${currentQ.target.he}
              </div>
            `;
          }
          if (prog.batteryCellsCharged >= 6 && !prog.notifiedBattery) {
            prog.notifiedBattery = true;
            showFanfare('🔋⚡ טענתם את כל 6 תאי הסוללה! בואו נמשיך לשלב 1: מערת גבישי הקול!', 'screen-stage1');
          }
          saveState();
          renderHUDAndMeter();
          renderBatteryStage();
        } else {
          state.streak = 0;
          setCosmoSpeech('🐢 קרוב! הקשיבו למילה באנגלית ונסו לבחור את הפירוש הנכון!');
          speakEnglish(currentQ.target.en, 0.75);
          if (feedbackEl) {
            feedbackEl.className = 'feedback-card stars-1';
            feedbackEl.innerHTML = `
              <div class="feedback-header">
                <strong>🐢 לא בדיוק — בואו נקשיב לאט וננסה שוב!</strong>
                <span class="stars-display">💡</span>
              </div>
              <div style="margin-top:6px;">
                לחצו על כפתור ההאזנה כדי לשמוע את המילה "<strong class="ltr">${currentQ.target.en}</strong>" ובחרו פירוש אחר.
              </div>
            `;
          }
          saveState();
          renderHUDAndMeter();
        }
      });
    });
  }
}

function setCosmoSpeech(text) {
  document.getElementById('cosmo-speech-text').textContent = text;
}

function showFanfare(message, nextScreenId) {
  const banner = document.getElementById('fanfare-banner');
  document.getElementById('fanfare-text').textContent = message;
  const btn = document.getElementById('btn-fanfare-go');
  btn.onclick = () => {
    banner.classList.add('hidden');
    navigateToScreen(nextScreenId);
  };
  banner.classList.remove('hidden');
  fireConfetti();
}

/* Render Feedback Card (Shared across Stages 1, 2, 3) */
function renderFeedbackCard(containerId, evalResult, bonusNotesHtml) {
  const box = document.getElementById(containerId);
  box.className = `feedback-card stars-${evalResult.stars}`;
  const starsVisual = evalResult.stars > 0 ? '⭐'.repeat(evalResult.stars) : '🐢';

  const pillsHtml = evalResult.wordBreakdown
    .map(w => `<span class="word-pill ${w.status}">${w.word}</span>`)
    .join('');

  const turtleHtml = evalResult.stars <= 1
    ? `<div class="turtle-rescue-alert">🐢 מגן הצלה הופעל! הקשיבו להגייה האיטית ונסו שוב על <strong>+5 🪙 בונוס קאמבק!</strong></div>`
    : '';

  box.innerHTML = `
    <div class="feedback-header">
      <strong>${evalResult.verdictTitle} (דיוק: ${evalResult.scorePct}%)</strong>
      <span class="stars-display">${starsVisual}</span>
    </div>
    <div class="heard-transcript-box">
      <div>🎧 קוסמו שמע: <strong class="ltr">"${evalResult.spokenText}"</strong></div>
      <div style="margin-top:4px; font-size:0.84rem; color:#475569;">פירוק מילים (ירוק=מדויק, צהוב=קרוב, אדום=דורש תיקון):</div>
      <div class="word-pills-row">${pillsHtml}</div>
    </div>
    ${bonusNotesHtml ? `<div style="font-weight:800; color:#047857; margin-top:6px;">${bonusNotesHtml}</div>` : ''}
    ${turtleHtml}
    <div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;">
      <button type="button" class="btn btn-outline" data-replay-self="${evalResult.targetText}">
        🔁 הקשיבו להקלטה שלכם
      </button>
    </div>
  `;

  const replayBtn = box.querySelector('[data-replay-self]');
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      if (state.lastRecordedAudioUrl) {
        const audio = new Audio(state.lastRecordedAudioUrl);
        audio.play();
      } else {
        speakEnglish(evalResult.spokenText || evalResult.targetText, 0.9);
      }
    });
  }
}

/* Process Speech Attempt Outcome (Streaks, Turtle Shield, Comeback Bonus, Stage Progression) */
function processSpeechAttempt(targetText, spokenText, stageNumber) {
  const result = evaluateSpeech(targetText, spokenText);
  const prog = getGradeProg();
  let bonusHtml = '';

  if (result.stars >= 2) {
    state.streak += 1;
    let earnedCoins = result.baseCoins;

    if (state.turtleShieldActive) {
      earnedCoins += 5;
      bonusHtml += '🐢✨ +5 🪙 בונוס קאמבק ממגן הצב! ';
      state.turtleShieldActive = false;
    }

    if (state.streak >= 2) {
      earnedCoins += 5;
      bonusHtml += `🔥 רצף אש x${state.streak}! בונוס מטבעות! `;
    }

    state.stars += result.stars;
    state.coins += earnedCoins;
    bonusHtml = `+${earnedCoins} 🪙 | +${result.stars} ⭐ ${bonusHtml}`;

    if (stageNumber === 1) {
      const currentWord = getGradeData().words[state.s1WordIndex];
      prog.chargedWords[currentWord.id] = Math.max(prog.chargedWords[currentWord.id] || 0, result.stars);
      setCosmoSpeech(`💎 נהדר! הגביש של "${currentWord.en}" נטען באנרגיית קול! (${Math.min(6, getCrystalsCount())}/6 גבישים)`);

      if (getCrystalsCount() >= 6 && !prog.notifiedStage2) {
        prog.notifiedStage2 = true;
        showFanfare('🎉 טענתם 6 גבישי קול! סוללת החללית מלאה ושלב 3 (מוסך קודי המנוע) נפתח!', 'screen-stage2');
      }
    } else if (stageNumber === 2) {
      const currentSent = getGradeData().sentences[state.s2SentenceIndex];
      prog.fixedSentences[currentSent.id] = Math.max(prog.fixedSentences[currentSent.id] || 0, result.stars);
      setCosmoSpeech(`🔧 מעולה! מנוע המשפט "${currentSent.en}" תוקן בהצלחה! (${Math.min(6, getEnginesCount())}/6 מנועים)`);

      if (getEnginesCount() >= 6 && !prog.notifiedStage3) {
        prog.notifiedStage3 = true;
        showFanfare('🎉 תיקנתם 6 מנועי משפט! שלב 4: קרב הבוס מול זורג שומר השער נפתח!', 'screen-stage3');
      }
    } else if (stageNumber === 3) {
      const questions = getGradeData().bossQuestions;
      const currentQ = questions[prog.bossRoundIndex] || questions[0];
      if (prog.bossShieldsBroken < 6) {
        prog.bossShieldsBroken += 1;
      }
      const zorgAvatar = document.getElementById('zorg-avatar');
      zorgAvatar.classList.remove('hit');
      void zorgAvatar.offsetWidth;
      zorgAvatar.classList.add('hit');
      document.getElementById('zorg-speech').textContent = currentQ.hitQuote;
      setCosmoSpeech(`⚡ פגיעה ישירה! קרן הלייזר הקולית שלכם שברה מגן של זורג! (${prog.bossShieldsBroken}/6)`);

      if (prog.bossShieldsBroken >= 6) {
        fireConfetti();
        showFanfare('🏆 ניצחון אדיר! כל 6 המגנים של זורג נשברו! בואו לפתוח תיבת אוצר במסך הניצחון!', 'screen-victory');
      } else if (prog.bossRoundIndex < questions.length - 1) {
        prog.bossRoundIndex += 1;
      }
    }
  } else {
    // 0 or 1 star -> Activate Turtle Rescue Shield
    state.streak = 0;
    state.turtleShieldActive = true;
    setCosmoSpeech('הפעלתי מגן צב! 🐢 הקשיבו לאט וננסה שוב על בונוס קאמבק! (+5 🪙)');
    speakEnglish(targetText, 0.65);
  }

  saveState();
  renderHUDAndMeter();
  renderFeedbackCard(`feedback-s${stageNumber}`, result, bonusHtml);
  if (stageNumber === 1) renderStage1WordGrid();
  if (stageNumber === 2) renderStage2SentenceGrid();
  if (stageNumber === 3) renderStage3();
}

/* STAGE 1 RENDERING */
function renderStage1WordGrid() {
  const grid = document.getElementById('stage1-word-grid');
  const words = getGradeData().words;
  const prog = getGradeProg();

  grid.innerHTML = words.map((w, idx) => {
    const stars = prog.chargedWords[w.id] || 0;
    const isCharged = stars >= 2;
    const isActive = idx === state.s1WordIndex;
    return `
      <button type="button" class="word-chip-btn ${isActive ? 'active' : ''} ${isCharged ? 'charged' : ''}" data-s1-idx="${idx}">
        <span style="font-size:1.4rem;">${w.emoji}</span>
        <span>${w.en}</span>
        <span style="font-size:0.78rem;">${isCharged ? '💎 טעון!' : '⚪ לא טעון'}</span>
      </button>
    `;
  }).join('');

  grid.querySelectorAll('[data-s1-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.s1WordIndex = Number(btn.dataset.s1Idx);
      document.getElementById('feedback-s1').classList.add('hidden');
      document.getElementById('s1-mystery-text').classList.add('hidden');
      renderStage1();
    });
  });
}

function renderStage1() {
  const words = getGradeData().words;
  if (state.s1WordIndex >= words.length) state.s1WordIndex = 0;
  const w = words[state.s1WordIndex];

  renderStage1WordGrid();
  document.getElementById('s1-word-emoji').textContent = w.emoji;
  document.getElementById('s1-word-en').textContent = w.en;
  document.getElementById('s1-word-he').textContent = `פירוש: ${w.he}`;
  document.getElementById('s1-word-phonetic').textContent = `הגייה בעברית: ${w.phonetic}`;
  document.getElementById('s1-mystery-text').textContent = w.fact;
}

/* STAGE 2 RENDERING */
function renderStage2SentenceGrid() {
  const grid = document.getElementById('stage2-sentence-grid');
  const sentences = getGradeData().sentences;
  const prog = getGradeProg();

  grid.innerHTML = sentences.map((s, idx) => {
    const isFixed = (prog.fixedSentences[s.id] || 0) >= 2;
    const isActive = idx === state.s2SentenceIndex;
    return `
      <button type="button" class="word-chip-btn ${isActive ? 'active' : ''} ${isFixed ? 'charged' : ''}" data-s2-idx="${idx}">
        <span>🔧 מנוע ${idx + 1}</span>
        <span style="font-size:0.8rem; font-family:var(--font-he);">${s.he}</span>
        <span style="font-size:0.75rem;">${isFixed ? '✅ מתוקן!' : '⚙️ ממתין'}</span>
      </button>
    `;
  }).join('');

  grid.querySelectorAll('[data-s2-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.s2SentenceIndex = Number(btn.dataset.s2Idx);
      state.s2Assembled = [];
      document.getElementById('feedback-s2').classList.add('hidden');
      renderStage2();
    });
  });
}

function renderStage2() {
  const sentences = getGradeData().sentences;
  if (state.s2SentenceIndex >= sentences.length) state.s2SentenceIndex = 0;
  const s = sentences[state.s2SentenceIndex];

  renderStage2SentenceGrid();
  document.getElementById('s2-prompt-he').textContent = `הרכיבו וקראו באנגלית: "${s.he}"`;

  const slotsEl = document.getElementById('s2-assembled-slots');
  if (state.s2Assembled.length === 0) {
    slotsEl.innerHTML = `<span style="color:#64748b; font-family:var(--font-he);">לחצו על המילים למטה כדי להרכיב את המשפט...</span>`;
  } else {
    slotsEl.innerHTML = state.s2Assembled.map((wordObj, idx) => `
      <button type="button" class="tile-btn" data-remove-idx="${idx}">${wordObj.text}</button>
    `).join('');
    slotsEl.querySelectorAll('[data-remove-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.s2Assembled.splice(Number(btn.dataset.removeIdx), 1);
        renderStage2();
      });
    });
  }

  // Deterministic scramble so tiles stay stable
  const bankEl = document.getElementById('s2-word-bank');
  const indexedWords = s.words.map((t, i) => ({ text: t, origIdx: i }));
  const scrambled = [...indexedWords].reverse();

  bankEl.innerHTML = scrambled.map(item => {
    const isUsed = state.s2Assembled.some(a => a.origIdx === item.origIdx);
    return `
      <button type="button" class="tile-btn ${isUsed ? 'used' : ''}" data-bank-idx="${item.origIdx}" data-bank-text="${item.text}">
        ${item.text}
      </button>
    `;
  }).join('');

  bankEl.querySelectorAll('[data-bank-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      const origIdx = Number(btn.dataset.bankIdx);
      const text = btn.dataset.bankText;
      if (!state.s2Assembled.some(a => a.origIdx === origIdx)) {
        state.s2Assembled.push({ origIdx, text });
        speakEnglish(text, 0.95);
        renderStage2();
      }
    });
  });
}

/* STAGE 3 RENDERING (BOSS BATTLE WITH ZORG) */
function renderStage3BossStatus() {
  const prog = getGradeProg();
  const broken = Math.min(6, prog.bossShieldsBroken || 0);
  const intact = Math.max(0, 6 - broken);
  const shieldsVisual = [
    ...Array(intact).fill('🛡️'),
    ...Array(broken).fill('💥')
  ].join(' ');
  document.getElementById('zorg-shields-display').textContent = shieldsVisual;
}

function renderStage3() {
  const prog = getGradeProg();
  const questions = getGradeData().bossQuestions;
  if (prog.bossRoundIndex >= questions.length) prog.bossRoundIndex = 0;
  const q = questions[prog.bossRoundIndex];

  renderStage3BossStatus();
  document.getElementById('zorg-round-label').textContent =
    `שאלה ${prog.bossRoundIndex + 1} מתוך ${questions.length} | מגנים שנותרו לזורג: ${Math.max(0, 6 - prog.bossShieldsBroken)}`;
  document.getElementById('s3-question-he').textContent = q.qHe;
  document.getElementById('s3-question-en').textContent = q.qEn;

  if (!state.s3SelectedOptionEn || !q.options.some(o => o.en === state.s3SelectedOptionEn)) {
    state.s3SelectedOptionEn = q.correctEn;
  }

  const grid = document.getElementById('s3-options-grid');
  grid.innerHTML = q.options.map(opt => {
    const selected = opt.en === state.s3SelectedOptionEn;
    return `
      <button type="button" class="boss-option-btn ${selected ? 'selected' : ''}" data-boss-opt="${opt.en}">
        <div class="ltr" style="font-size:1.15rem; color:var(--primary);">${opt.en}</div>
        <div style="font-size:0.88rem; color:var(--text-muted); margin-top:4px;">${opt.he}</div>
      </button>
    `;
  }).join('');

  grid.querySelectorAll('[data-boss-opt]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.s3SelectedOptionEn = btn.dataset.bossOpt;
      speakEnglish(state.s3SelectedOptionEn, 0.95);
      renderStage3();
    });
  });

  document.getElementById('s3-selected-target').innerHTML =
    `התשובה שנבחרה לאמירה בקול: <strong class="ltr">"${state.s3SelectedOptionEn}"</strong>`;
}

/* SCREEN 4: GRAND VICTORY & TREASURE CHESTS */
function renderVictoryScreen() {
  const prog = getGradeProg();
  const chestsGrid = document.getElementById('victory-chests-grid');
  const rewardBox = document.getElementById('victory-chest-reward');

  chestsGrid.querySelectorAll('[data-chest-id]').forEach(btn => {
    const cId = btn.dataset.chestId;
    const isClaimed = prog.chestClaimed === cId;
    btn.classList.toggle('opened', isClaimed);
    btn.querySelector('.chest-icon').textContent = isClaimed ? '💎' : '🎁';
  });

  if (prog.chestClaimed && CHEST_REWARDS[prog.chestClaimed]) {
    const r = CHEST_REWARDS[prog.chestClaimed];
    rewardBox.classList.remove('hidden');
    rewardBox.innerHTML = `
      <div style="font-size:1.2rem; font-weight:800; color:#047857;">
        🎉 פתחתם את ${r.title}!
      </div>
      <p style="margin-top:6px; font-weight:700;">
        קיבלתם <strong>+${r.coins} 🪙 מטבעות חלל</strong> + אביזר נדיר במתנה לקוסמו: <strong>${r.itemName}</strong>!
      </p>
    `;
  } else {
    rewardBox.classList.add('hidden');
  }
}

/* Web Speech Recognition + Self-Voice Audio Recorder */
function triggerMicrophoneCapture(targetText, stageNumber, btnEl) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    setCosmoSpeech('💡 הדפדפן הזה לא תומך בזיהוי קול ישיר — השתמשו בכפתורי סימולטור בוחן הדיבור למטה (✅ מדויק / 🟡 קרוב / ❌ שגוי)!');
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  btnEl.classList.add('listening');
  const originalLabel = btnEl.textContent;
  btnEl.textContent = '🔴 מקשיב... דברו באנגלית!';

  // Optional MediaRecorder for self-voice playback
  let mediaRecorder = null;
  let chunks = [];
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = e => {
        if (e.data.size > 0) chunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        state.lastRecordedAudioUrl = URL.createObjectURL(blob);
        stream.getTracks().forEach(t => t.stop());
      };
      mediaRecorder.start();
    }).catch(() => {});
  }

  recognition.onresult = event => {
    const transcript = event.results[0][0].transcript;
    processSpeechAttempt(targetText, transcript, stageNumber);
  };

  recognition.onerror = () => {
    setCosmoSpeech('🎙️ לא הצלחתי לשמוע בבירור — נסו שוב או השתמשו בסימולטור בוחן הדיבור למטה!');
  };

  recognition.onend = () => {
    btnEl.classList.remove('listening');
    btnEl.textContent = originalLabel;
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
    }
  };

  recognition.start();
}

/* Cosmo Space Shop Dialog */
function renderShopModal() {
  document.getElementById('shop-coins-count').textContent = state.coins;
  const grid = document.getElementById('shop-items-grid');

  grid.innerHTML = SHOP_ITEMS.map(item => {
    const owned = state.ownedItems.includes(item.id);
    const equipped = state.equippedItem === item.id;
    return `
      <div class="shop-item-card ${equipped ? 'equipped' : ''}">
        <div style="font-size:2.2rem;">${item.emoji}</div>
        <strong>${item.name}</strong>
        <div style="font-size:0.85rem; color:var(--text-muted);">
          ${owned ? 'ברשותכם ✅' : `מחיר: ${item.price} 🪙`}
        </div>
        <button type="button" class="btn ${equipped ? 'btn-green' : 'btn-primary'}" style="width:100%; padding:7px 10px; font-size:0.85rem;" data-shop-item="${item.id}">
          ${equipped ? 'לבוש כעת ✨' : (owned ? 'הלבש' : `קנה (${item.price} 🪙)`)}
        </button>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('[data-shop-item]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.shopItem;
      const item = SHOP_ITEMS.find(i => i.id === id);
      if (!item) return;
      if (state.ownedItems.includes(id)) {
        state.equippedItem = id;
        setCosmoSpeech(`✨ איזה יופי! עכשיו אני לובש את "${item.name}"!`);
      } else if (state.coins >= item.price) {
        state.coins -= item.price;
        state.ownedItems.push(id);
        state.equippedItem = id;
        setCosmoSpeech(`🛍️ תודה רבה! קניתם לי את "${item.name}"!`);
      } else {
        setCosmoSpeech(`🪙 חסרים לכם עוד ${item.price - state.coins} מטבעות כדי לקנות את "${item.name}". דברו באנגלית כדי להרוויח מטבעות!`);
      }
      saveState();
      renderHUDAndMeter();
      renderShopModal();
    });
  });
}

/* Subject Portal / Gateway Navigation */
function openEnglishFromGateway() {
  const gateway = document.getElementById('subject-gateway');
  const appWrapper = document.getElementById('english-app-wrapper');
  const mathWrapper = document.getElementById('math-app-wrapper');
  if (gateway) gateway.classList.add('hidden');
  if (mathWrapper) mathWrapper.classList.add('hidden');
  if (appWrapper) appWrapper.classList.remove('hidden');
  renderHUDAndMeter();
  navigateToScreen(state.activeScreen || 'screen-hub');
  window.scrollTo(0, 0);
}

function openMathFromGateway() {
  if (window.onLeaveSpaceArcade) window.onLeaveSpaceArcade();
  const gateway = document.getElementById('subject-gateway');
  const appWrapper = document.getElementById('english-app-wrapper');
  const mathWrapper = document.getElementById('math-app-wrapper');
  if (gateway) gateway.classList.add('hidden');
  if (appWrapper) appWrapper.classList.add('hidden');
  if (mathWrapper) mathWrapper.classList.remove('hidden');
  renderHUDAndMeter();
  if (window.onEnterMathWorld) window.onEnterMathWorld();
  window.scrollTo(0, 0);
}

function returnToSubjectGateway() {
  if (window.onLeaveSpaceArcade) window.onLeaveSpaceArcade();
  const appWrapper = document.getElementById('english-app-wrapper');
  const mathWrapper = document.getElementById('math-app-wrapper');
  const gateway = document.getElementById('subject-gateway');
  const mathPreview = document.getElementById('gateway-math-preview');
  const cardsView = document.getElementById('gateway-cards-view');
  if (appWrapper) appWrapper.classList.add('hidden');
  if (mathWrapper) mathWrapper.classList.add('hidden');
  if (gateway) gateway.classList.remove('hidden');
  if (mathPreview) mathPreview.classList.add('hidden');
  if (cardsView) cardsView.classList.remove('hidden');
  const gwStars = document.getElementById('gateway-stars');
  if (gwStars) gwStars.textContent = state.stars;
  const gwCoins = document.getElementById('gateway-coins');
  if (gwCoins) gwCoins.textContent = state.coins;
  window.scrollTo(0, 0);
}

function openMathPreview() {
  const cardsView = document.getElementById('gateway-cards-view');
  const mathPreview = document.getElementById('gateway-math-preview');
  if (cardsView) cardsView.classList.add('hidden');
  if (mathPreview) mathPreview.classList.remove('hidden');
}

window.openEnglishFromGateway = openEnglishFromGateway;
window.openMathFromGateway = openMathFromGateway;
window.returnToSubjectGateway = returnToSubjectGateway;
window.openMathPreview = openMathPreview;

/* Wire All Event Listeners */
function initApp() {
  loadState();

  // Subject Portal / Gateway Controls
  const btnGatewayEnglish = document.getElementById('btn-gateway-english');
  if (btnGatewayEnglish) btnGatewayEnglish.addEventListener('click', openEnglishFromGateway);

  const btnGatewayMathToEnglish = document.getElementById('btn-gateway-math-to-english');
  if (btnGatewayMathToEnglish) btnGatewayMathToEnglish.addEventListener('click', openEnglishFromGateway);

  const btnGatewayMath = document.getElementById('btn-gateway-math');
  if (btnGatewayMath) btnGatewayMath.addEventListener('click', openMathFromGateway);

  const btnMathBackGateway = document.getElementById('btn-math-back-gateway');
  if (btnMathBackGateway) btnMathBackGateway.addEventListener('click', returnToSubjectGateway);

  const btnMathSwitchEnglish = document.getElementById('btn-math-switch-english');
  if (btnMathSwitchEnglish) btnMathSwitchEnglish.addEventListener('click', openEnglishFromGateway);

  const btnGatewayBackFromMath = document.getElementById('btn-gateway-back-from-math');
  if (btnGatewayBackFromMath) {
    btnGatewayBackFromMath.addEventListener('click', () => {
      const cardsView = document.getElementById('gateway-cards-view');
      const mathPreview = document.getElementById('gateway-math-preview');
      if (mathPreview) mathPreview.classList.add('hidden');
      if (cardsView) cardsView.classList.remove('hidden');
    });
  }

  const btnBackToGateway = document.getElementById('btn-back-to-gateway');
  if (btnBackToGateway) btnBackToGateway.addEventListener('click', returnToSubjectGateway);

  // Story Intro Banner dismiss & reopen
  document.getElementById('btn-dismiss-story').addEventListener('click', () => {
    state.storyDismissed = true;
    saveState();
    renderHUDAndMeter();
  });

  document.getElementById('btn-open-story').addEventListener('click', () => {
    state.storyDismissed = false;
    saveState();
    renderHUDAndMeter();
  });

  // Grade Switcher (2nd Grade & 4th Grade)
  document.querySelectorAll('.grade-btn[data-grade]').forEach(btn => {
    btn.addEventListener('click', () => {
      const newGrade = btn.dataset.grade;
      if (newGrade !== 'g2' && newGrade !== 'g4') return;
      state.grade = newGrade;
      state.s1WordIndex = 0;
      state.s2SentenceIndex = 0;
      state.s2Assembled = [];
      state.s3SelectedOptionEn = '';
      rerollRotation();
      setCosmoSpeech(`עברנו אל ${getGradeData().label}! בואו נטען את הסוללה וגבישי הקול!`);
      saveState();
      renderHUDAndMeter();
      navigateToScreen(state.activeScreen);
      if (window.refreshArcadeOnUnitChange) window.refreshArcadeOnUnitChange();
    });
  });

  // Teacher / Parent "Unlock All" Override Toggle
  document.getElementById('unlock-all-toggle').addEventListener('change', e => {
    state.unlockAll = e.target.checked;
    setCosmoSpeech(
      state.unlockAll
        ? '🔓 מצב מורה/בדיקה הופעל: כל השלבים ומסך הניצחון פתוחים כעת לבדיקה חופשית!'
        : '🔒 מצב התקדמות רגיל הופעל: השלבים נפתחים לפי סדר המשימה.'
    );
    saveState();
    renderHUDAndMeter();
  });

  // Stage Tabs & Hub Navigation
  document.querySelectorAll('.stage-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      navigateToScreen(tab.dataset.target);
    });
  });

  const btnEnterBattery = document.getElementById('btn-enter-battery');
  if (btnEnterBattery) {
    btnEnterBattery.addEventListener('click', () => navigateToScreen('screen-battery'));
  }
  document.getElementById('btn-enter-stage1').addEventListener('click', () => navigateToScreen('screen-stage1'));
  document.getElementById('btn-enter-stage2').addEventListener('click', () => navigateToScreen('screen-stage2'));
  document.getElementById('btn-enter-stage3').addEventListener('click', () => navigateToScreen('screen-stage3'));

  const btnArcadeFill = document.getElementById('btn-enter-arcade-fill');
  if (btnArcadeFill) {
    btnArcadeFill.addEventListener('click', () => window.openArcadeGame && window.openArcadeGame('fill'));
  }
  const btnArcadeAsteroids = document.getElementById('btn-enter-arcade-asteroids');
  if (btnArcadeAsteroids) {
    btnArcadeAsteroids.addEventListener('click', () => window.openArcadeGame && window.openArcadeGame('asteroids'));
  }
  const btnArcadeZorg = document.getElementById('btn-enter-arcade-zorg');
  if (btnArcadeZorg) {
    btnArcadeZorg.addEventListener('click', () => window.openArcadeGame && window.openArcadeGame('zorg'));
  }

  document.querySelectorAll('[data-back-hub]').forEach(btn => {
    btn.addEventListener('click', () => navigateToScreen('screen-hub'));
  });

  // Stage 0 (Battery) Controls
  const btnBatteryListen = document.getElementById('btn-battery-listen');
  if (btnBatteryListen) {
    btnBatteryListen.addEventListener('click', () => {
      const prog = getGradeProg();
      const deck = state.batteryQuizDeck || [];
      if (!deck.length) return;
      const q = deck[(prog.batteryQIndex || 0) % deck.length];
      speakEnglish(q.target.en, 0.9);
    });
  }

  // Stage 1 Controls
  document.getElementById('btn-s1-listen-normal').addEventListener('click', () => {
    const w = getGradeData().words[state.s1WordIndex];
    speakEnglish(w.en, 0.95);
  });

  document.getElementById('btn-s1-listen-slow').addEventListener('click', () => {
    const w = getGradeData().words[state.s1WordIndex];
    speakEnglish(w.en, 0.6);
  });

  document.getElementById('btn-s1-mystery').addEventListener('click', () => {
    document.getElementById('s1-mystery-text').classList.toggle('hidden');
  });

  document.getElementById('btn-s1-mic').addEventListener('click', e => {
    const w = getGradeData().words[state.s1WordIndex];
    triggerMicrophoneCapture(w.en, 1, e.currentTarget);
  });

  // Stage 2 Controls
  document.getElementById('btn-s2-clear').addEventListener('click', () => {
    state.s2Assembled = [];
    renderStage2();
  });

  document.getElementById('btn-s2-listen-normal').addEventListener('click', () => {
    const s = getGradeData().sentences[state.s2SentenceIndex];
    speakEnglish(s.en, 0.95);
  });

  document.getElementById('btn-s2-listen-slow').addEventListener('click', () => {
    const s = getGradeData().sentences[state.s2SentenceIndex];
    speakEnglish(s.en, 0.65);
  });

  document.getElementById('btn-s2-mic').addEventListener('click', e => {
    const s = getGradeData().sentences[state.s2SentenceIndex];
    triggerMicrophoneCapture(s.en, 2, e.currentTarget);
  });

  // Stage 3 Controls
  document.getElementById('btn-s3-listen-normal').addEventListener('click', () => {
    const q = getGradeData().bossQuestions[getGradeProg().bossRoundIndex] || getGradeData().bossQuestions[0];
    speakEnglish(state.s3SelectedOptionEn || q.correctEn, 0.95);
  });

  document.getElementById('btn-s3-listen-slow').addEventListener('click', () => {
    const q = getGradeData().bossQuestions[getGradeProg().bossRoundIndex] || getGradeData().bossQuestions[0];
    speakEnglish(state.s3SelectedOptionEn || q.correctEn, 0.65);
  });

  document.getElementById('btn-s3-mic').addEventListener('click', e => {
    const q = getGradeData().bossQuestions[getGradeProg().bossRoundIndex] || getGradeData().bossQuestions[0];
    triggerMicrophoneCapture(q.correctEn, 3, e.currentTarget);
  });

  // 3-Outcome Speech Examiner Simulator Buttons (Exact / Partial / Wrong + Free Text)
  document.querySelectorAll('[data-sim-stage]').forEach(btn => {
    btn.addEventListener('click', () => {
      const stageNum = Number(btn.dataset.simStage);
      const mode = btn.dataset.simMode;
      let target = '';
      let partialText = '';

      if (stageNum === 1) {
        const w = getGradeData().words[state.s1WordIndex];
        target = w.en;
        partialText = w.partialSim;
      } else if (stageNum === 2) {
        const s = getGradeData().sentences[state.s2SentenceIndex];
        target = s.en;
        partialText = s.partialSim;
      } else if (stageNum === 3) {
        const q = getGradeData().bossQuestions[getGradeProg().bossRoundIndex] || getGradeData().bossQuestions[0];
        target = q.correctEn;
        partialText = q.partialSim;
      }

      let simulatedTranscript = target;
      if (mode === 'partial') simulatedTranscript = partialText;
      if (mode === 'wrong') simulatedTranscript = 'banana spaceship wrong';

      processSpeechAttempt(target, simulatedTranscript, stageNum);
    });
  });

  document.getElementById('btn-sim-custom-s1').addEventListener('click', () => {
    const w = getGradeData().words[state.s1WordIndex];
    const val = document.getElementById('sim-input-s1').value.trim();
    processSpeechAttempt(w.en, val, 1);
  });

  document.getElementById('btn-sim-custom-s2').addEventListener('click', () => {
    const s = getGradeData().sentences[state.s2SentenceIndex];
    const val = document.getElementById('sim-input-s2').value.trim();
    processSpeechAttempt(s.en, val, 2);
  });

  document.getElementById('btn-sim-custom-s3').addEventListener('click', () => {
    const q = getGradeData().bossQuestions[getGradeProg().bossRoundIndex] || getGradeData().bossQuestions[0];
    const val = document.getElementById('sim-input-s3').value.trim();
    processSpeechAttempt(q.correctEn, val, 3);
  });

  // Victory Treasure Chests
  document.querySelectorAll('[data-chest-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const chestId = btn.dataset.chestId;
      const prog = getGradeProg();
      const reward = CHEST_REWARDS[chestId];
      if (!reward) return;

      if (!prog.chestClaimed) {
        prog.chestClaimed = chestId;
        state.coins += reward.coins;
        if (!state.ownedItems.includes(reward.itemId)) {
          state.ownedItems.push(reward.itemId);
        }
        state.equippedItem = reward.itemId;
        fireConfetti();
        setCosmoSpeech(`🎁 וואו! פתחתם את ${reward.title}! קיבלתם +${reward.coins} 🪙 ואת "${reward.itemName}"!`);
      } else {
        prog.chestClaimed = chestId;
      }
      saveState();
      renderHUDAndMeter();
      renderVictoryScreen();
    });
  });

  // Shop Dialog with Light Dismiss
  const shopDialog = document.getElementById('shop-dialog');
  document.getElementById('btn-open-shop').addEventListener('click', () => {
    renderShopModal();
    shopDialog.showModal();
  });

  document.getElementById('btn-victory-open-shop').addEventListener('click', () => {
    renderShopModal();
    shopDialog.showModal();
  });

  document.getElementById('btn-close-shop').addEventListener('click', () => {
    shopDialog.close();
  });

  shopDialog.addEventListener('click', e => {
    if (e.target === shopDialog) {
      shopDialog.close();
    }
  });

  // Reset & Play Again
  function resetCurrentGradeMission() {
    state.progress[getActiveKey()] = createDefaultGradeProgress();
    state.streak = 0;
    state.turtleShieldActive = false;
    state.s1WordIndex = 0;
    state.s2SentenceIndex = 0;
    state.s2Assembled = [];
    rerollRotation();
    document.getElementById('fanfare-banner').classList.add('hidden');
    const fbBat = document.getElementById('feedback-battery');
    if (fbBat) fbBat.classList.add('hidden');
    saveState();
    renderHUDAndMeter();
    renderBatteryStage();
    navigateToScreen('screen-hub');
    setCosmoSpeech('🔄 המשימה אופסה! בואו נטען מחדש 6 תאי סוללה ו-6 גבישי קול כדי לתקן את החללית של קוסמו!');
  }

  document.getElementById('btn-reset-progress').addEventListener('click', resetCurrentGradeMission);
  document.getElementById('btn-victory-play-again').addEventListener('click', resetCurrentGradeMission);

  // Initial Render
  rerollRotation();
  renderHUDAndMeter();
  renderBatteryStage();
  renderStage1();
  renderStage2();
  renderStage3();

  const subjectParam = new URLSearchParams(window.location.search).get('subject');
  if (subjectParam === 'english') {
    openEnglishFromGateway();
  } else if (subjectParam === 'math') {
    openMathFromGateway();
  }
}

document.addEventListener('DOMContentLoaded', initApp);
