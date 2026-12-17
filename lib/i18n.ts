export type Lang = "en" | "ur" | "kn";
export const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "ur", label: "اردو" },
  { code: "kn", label: "ಕನ್ನಡ" },
];

const en = {
  dir: "ltr" as "ltr" | "rtl",
  numLocale: "en-IN",
  chooseLang: "Language · زبان · ಭಾಷೆ",
  music: { on: "Play birthday music", off: "Mute birthday music" },
  envelope: { title: "Something special for you...", for: "For Mummy", tap: "Tap to open · sound on 🎵", aria: "Open the card for Mummy" },
  name: "Salma Begum",
  nameLines: ["Salma", "Begum"],
  hero: {
    happy: "Happy Birthday", mummy: "Mummy", today: "Today · 17 December ✨", date: "17 December",
    days: (d: number) => `17 December · ${d} day${d === 1 ? "" : "s"} to go`, scroll: "Scroll, Mummy",
  },
  story: {
    keyword: "Mummy",
    text: "Mummy, before I could say your name, I knew the sound of your voice. Before I understood love, I knew your arms. Every meal you made, every prayer you whispered, every night you stayed awake for us, you never once asked for anything back. So today, Mummy, let the whole world pause, just for you.",
  },
  portrait: {
    l1: "Your smile,", l2: "the first home I ever knew.",
    p: "Mummy, no matter how tired you were, you smiled for us. That smile has lit up every dark day of our lives. Thank you for making our world soft.",
    sign: "— Salma Begum, our Mummy",
  },
  reasons: {
    kicker: "Why we love you", title: "Six things only Mummy does",
    cards: [
      { t: "Your prayers", d: "Every success I have is wrapped in the duas you whispered for me, Mummy." },
      { t: "Your cooking", d: "Nothing in the world tastes like the food Mummy makes, because it's made with love." },
      { t: "Your sleepless nights", d: "You stayed awake so we could sleep peacefully. Mummy, we never forgot." },
      { t: "Your scolding", d: "Even when you were angry, it was only because you cared too much." },
      { t: "Your warmth", d: "A house becomes a home only because Mummy is in it." },
      { t: "Your love", d: "Endless, quiet, unconditional. Mummy, you are our whole heart." },
    ],
  },
  numbers: {
    title: "Mummy's love, by the numbers",
    stats: [
      { n: 365, suf: "", label: "days a year, Mummy puts us first" },
      { n: 1000000, suf: "+", label: "tiny sacrifices we never saw" },
      { n: 24, suf: "/7", label: "a Mummy's heart is always on duty" },
      { n: 0, suf: "", label: "times Mummy ever gave up on us" },
    ],
  },
  wishes: {
    title: "My wishes for you",
    items: [
      { k: "Health", t: "May you always be well, strong and free of pain." },
      { k: "Peace", t: "May your heart know calm, and your nights be restful." },
      { k: "Joy", t: "May every day bring you a reason to laugh out loud." },
      { k: "Rest", t: "May you finally put your feet up while we take care of you." },
      { k: "Love", t: "May you feel, every single day, how deeply you are loved." },
    ],
  },
  letter: {
    lines: [
      "Dear Mummy,",
      "I may not say it enough, but every single day I am grateful that you are my mother.",
      "You taught me how to walk, how to speak, how to be kind, and how to get back up every time I fell.",
      "You carried my worries as if they were your own, and you hid your tears so I could keep smiling.",
      "I know I have been stubborn, and I know I have not always been the child you deserved.",
      "But I promise to take care of you, Mummy, the way you took care of me.",
      "Thank you for everything. Thank you for being you.",
      "I love you more than words can ever hold.",
    ],
    sign: "Forever your child 💗", from: "From Your Loving Son,", son: "Mohammad Armaan",
  },
  finale: {
    h1: "Happy Birthday,", h2: "Mummy", sub: "Salma Begum · 17 December", cake: "Mummy",
    btn: "Make a wish, Mummy & blow the candle 🕯️",
    done: "May every wish in your heart come true, Mummy. You deserve the whole world. 💗",
    foot: "Made with all my love, for the best Mummy in the world.",
  },
};
export type Dict = typeof en;

const ur: Dict = {
  dir: "rtl",
  numLocale: "en-IN",
  chooseLang: "Language · زبان · ಭಾಷೆ",
  music: { on: "سالگرہ کی موسیقی چلائیں", off: "موسیقی بند کریں" },
  envelope: { title: "آپ کے لیے کچھ خاص...", for: "امی کے لیے", tap: "کھولنے کے لیے ٹیپ کریں · آواز آن 🎵", aria: "امی کے لیے کارڈ کھولیں" },
  name: "سلمیٰ بیگم",
  nameLines: ["سلمیٰ", "بیگم"],
  hero: {
    happy: "سالگرہ مبارک", mummy: "امی", today: "آج · 17 دسمبر ✨", date: "17 دسمبر",
    days: (d) => `17 دسمبر · ${d} دن باقی`, scroll: "نیچے سکرول کریں، امی",
  },
  story: {
    keyword: "امی",
    text: "امی، اس سے پہلے کہ میں آپ کا نام لے پاتا، میں آپ کی آواز پہچانتا تھا۔ اس سے پہلے کہ میں محبت کو سمجھتا، میں آپ کی بانہوں کو جانتا تھا۔ آپ کے ہاتھ کا ہر نوالہ، ہر دعا، ہر وہ رات جو آپ نے ہمارے لیے جاگ کر گزاری، آپ نے بدلے میں کبھی کچھ نہیں مانگا۔ تو آج، امی، ساری دنیا بس آپ کے لیے ایک لمحے کو ٹھہر جائے۔",
  },
  portrait: {
    l1: "آپ کی مسکراہٹ،", l2: "وہ پہلا گھر جو میں نے جانا۔",
    p: "امی، آپ کتنی ہی تھکی ہوتیں، ہمارے لیے مسکراتی رہیں۔ اس مسکراہٹ نے ہماری زندگی کے ہر اندھیرے دن کو روشن کیا۔ ہماری دنیا کو نرم بنانے کا شکریہ۔",
    sign: "— سلمیٰ بیگم، ہماری امی",
  },
  reasons: {
    kicker: "ہم آپ سے کیوں محبت کرتے ہیں", title: "چھ باتیں جو صرف امی کرتی ہیں",
    cards: [
      { t: "آپ کی دعائیں", d: "میری ہر کامیابی ان دعاؤں میں لپٹی ہے جو آپ نے میرے لیے مانگیں، امی۔" },
      { t: "آپ کے ہاتھ کا کھانا", d: "دنیا میں کوئی کھانا امی کے ہاتھ جیسا نہیں، کیونکہ اس میں محبت گھلی ہوتی ہے۔" },
      { t: "آپ کی جاگتی راتیں", d: "آپ ہمارے لیے جاگتی رہیں تاکہ ہم سکون سے سو سکیں۔ امی، ہم نے کبھی نہیں بھلایا۔" },
      { t: "آپ کی ڈانٹ", d: "غصے میں بھی آپ کی ڈانٹ صرف اس لیے تھی کہ آپ کو ہماری بہت فکر تھی۔" },
      { t: "آپ کی گرمجوشی", d: "مکان گھر تب بنتا ہے جب اس میں امی ہوں۔" },
      { t: "آپ کی محبت", d: "بے پایاں، خاموش، بے لوث۔ امی، آپ ہمارا پورا دل ہیں۔" },
    ],
  },
  numbers: {
    title: "امی کی محبت، گنتی میں",
    stats: [
      { n: 365, suf: "", label: "دن ہر سال، امی ہمیشہ ہمیں پہلے رکھتی ہیں" },
      { n: 1000000, suf: "+", label: "ایسی چھوٹی قربانیاں جو ہم نے کبھی دیکھی نہیں" },
      { n: 24, suf: "/7", label: "امی کا دل ہر وقت ہماری خدمت میں رہتا ہے" },
      { n: 0, suf: "", label: "بار امی نے ہم پر ہار مانی" },
    ],
  },
  wishes: {
    title: "آپ کے لیے میری دعائیں",
    items: [
      { k: "صحت", t: "اللہ آپ کو ہمیشہ صحت مند، توانا اور ہر تکلیف سے دور رکھے۔" },
      { k: "سکون", t: "آپ کے دل کو سکون اور راتوں کو آرام نصیب ہو۔" },
      { k: "خوشی", t: "ہر دن آپ کو دل کھول کر ہنسنے کی کوئی وجہ دے۔" },
      { k: "آرام", t: "آپ آخرکار پاؤں پھیلا کر آرام کریں اور ہم آپ کی خدمت کریں۔" },
      { k: "محبت", t: "آپ ہر روز محسوس کریں کہ آپ سے کتنی گہری محبت کی جاتی ہے۔" },
    ],
  },
  letter: {
    lines: [
      "پیاری امی،",
      "میں شاید کافی نہیں کہتا، لیکن ہر روز اس بات پر شکر گزار ہوں کہ آپ میری ماں ہیں۔",
      "آپ نے مجھے چلنا سکھایا، بولنا سکھایا، نرم دل رہنا سکھایا، اور ہر بار گر کر اٹھنا سکھایا۔",
      "آپ نے میری فکریں اپنی سمجھ کر اٹھائیں، اور اپنے آنسو چھپائے تاکہ میں مسکراتا رہوں۔",
      "میں جانتا ہوں کہ میں ضدی رہا ہوں، اور شاید ہمیشہ وہ بیٹا نہیں بن سکا جس کے آپ حقدار تھیں۔",
      "لیکن میں وعدہ کرتا ہوں، امی، کہ میں آپ کا خیال ویسے ہی رکھوں گا جیسے آپ نے میرا رکھا۔",
      "ہر چیز کے لیے شکریہ۔ آپ جیسی ہیں، اس کے لیے شکریہ۔",
      "مجھے آپ سے اتنی محبت ہے جتنی الفاظ میں سما نہیں سکتی۔",
    ],
    sign: "ہمیشہ آپ کا بیٹا 💗", from: "آپ کا پیارا بیٹا،", son: "محمد ارمان",
  },
  finale: {
    h1: "سالگرہ مبارک،", h2: "امی", sub: "سلمیٰ بیگم · 17 دسمبر", cake: "امی",
    btn: "امی، دل میں دعا مانگیں اور شمع بجھائیں 🕯️",
    done: "امی، آپ کے دل کی ہر دعا قبول ہو۔ آپ پوری دنیا کی حقدار ہیں۔ 💗",
    foot: "دنیا کی سب سے اچھی امی کے لیے، ڈھیر ساری محبت کے ساتھ۔",
  },
};

const kn: Dict = {
  dir: "ltr",
  numLocale: "en-IN",
  chooseLang: "Language · زبان · ಭಾಷೆ",
  music: { on: "ಹುಟ್ಟುಹಬ್ಬದ ಸಂಗೀತ ಹಾಕಿ", off: "ಸಂಗೀತ ನಿಲ್ಲಿಸಿ" },
  envelope: { title: "ನಿಮಗಾಗಿ ಏನೋ ವಿಶೇಷ...", for: "ಅಮ್ಮನಿಗಾಗಿ", tap: "ತೆರೆಯಲು ಟ್ಯಾಪ್ ಮಾಡಿ · ಸಂಗೀತ ಆನ್ 🎵", aria: "ಅಮ್ಮನಿಗಾಗಿ ಕಾರ್ಡ್ ತೆರೆಯಿರಿ" },
  name: "ಸಲ್ಮಾ ಬೇಗಂ",
  nameLines: ["ಸಲ್ಮಾ", "ಬೇಗಂ"],
  hero: {
    happy: "ಜನ್ಮದಿನದ ಶುಭಾಶಯಗಳು", mummy: "ಅಮ್ಮಾ", today: "ಇಂದು · 17 ಡಿಸೆಂಬರ್ ✨", date: "17 ಡಿಸೆಂಬರ್",
    days: (d) => `17 ಡಿಸೆಂಬರ್ · ${d} ದಿನ ಬಾಕಿ`, scroll: "ಕೆಳಗೆ ಸ್ಕ್ರೋಲ್ ಮಾಡಿ, ಅಮ್ಮಾ",
  },
  story: {
    keyword: "ಅಮ್ಮ",
    text: "ಅಮ್ಮಾ, ನಿಮ್ಮ ಹೆಸರನ್ನು ಹೇಳುವ ಮೊದಲೇ ನಿಮ್ಮ ಧ್ವನಿ ನನಗೆ ಗೊತ್ತಿತ್ತು. ಪ್ರೀತಿ ಎಂದರೇನು ಎಂದು ತಿಳಿಯುವ ಮೊದಲೇ ನಿಮ್ಮ ತೋಳುಗಳು ನನಗೆ ಗೊತ್ತಿದ್ದವು. ನೀವು ಮಾಡಿದ ಪ್ರತಿ ತುತ್ತು, ಪಿಸುಗುಟ್ಟಿದ ಪ್ರತಿ ಪ್ರಾರ್ಥನೆ, ನಮಗಾಗಿ ಎಚ್ಚರವಿದ್ದ ಪ್ರತಿ ರಾತ್ರಿ, ಇವಕ್ಕೆ ನೀವು ಎಂದೂ ಏನನ್ನೂ ಕೇಳಲಿಲ್ಲ. ಆದ್ದರಿಂದ ಇಂದು, ಅಮ್ಮಾ, ಇಡೀ ಜಗತ್ತು ನಿಮಗಾಗಿ ಒಂದು ಕ್ಷಣ ನಿಲ್ಲಲಿ.",
  },
  portrait: {
    l1: "ನಿಮ್ಮ ನಗು,", l2: "ನಾನು ಮೊದಲು ಕಂಡ ಮನೆ.",
    p: "ಅಮ್ಮಾ, ನೀವು ಎಷ್ಟೇ ದಣಿದಿದ್ದರೂ ನಮಗಾಗಿ ನಗುತ್ತಿದ್ದಿರಿ. ಆ ನಗು ನಮ್ಮ ಬದುಕಿನ ಪ್ರತಿ ಕತ್ತಲೆ ದಿನವನ್ನೂ ಬೆಳಗಿಸಿದೆ. ನಮ್ಮ ಜಗತ್ತನ್ನು ಮೃದುವಾಗಿಸಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದ.",
    sign: "— ಸಲ್ಮಾ ಬೇಗಂ, ನಮ್ಮ ಅಮ್ಮ",
  },
  reasons: {
    kicker: "ನಾವು ನಿಮ್ಮನ್ನು ಏಕೆ ಪ್ರೀತಿಸುತ್ತೇವೆ", title: "ಅಮ್ಮ ಮಾತ್ರ ಮಾಡುವ ಆರು ಸಂಗತಿಗಳು",
    cards: [
      { t: "ನಿಮ್ಮ ಪ್ರಾರ್ಥನೆಗಳು", d: "ನನ್ನ ಪ್ರತಿ ಯಶಸ್ಸು ನೀವು ನನಗಾಗಿ ಪಿಸುಗುಟ್ಟಿದ ದುವಾಗಳಲ್ಲಿ ಸುತ್ತಿಕೊಂಡಿದೆ, ಅಮ್ಮಾ." },
      { t: "ನಿಮ್ಮ ಅಡುಗೆ", d: "ಅಮ್ಮನ ಕೈ ಅಡುಗೆಯ ರುಚಿ ಜಗತ್ತಿನಲ್ಲಿ ಬೇರೆ ಯಾವುದಕ್ಕೂ ಇಲ್ಲ, ಏಕೆಂದರೆ ಅದರಲ್ಲಿ ಪ್ರೀತಿ ಬೆರೆತಿದೆ." },
      { t: "ನಿಮ್ಮ ನಿದ್ರೆಯಿಲ್ಲದ ರಾತ್ರಿಗಳು", d: "ನಾವು ನೆಮ್ಮದಿಯಿಂದ ಮಲಗಲಿ ಎಂದು ನೀವು ಎಚ್ಚರವಿದ್ದಿರಿ. ಅಮ್ಮಾ, ನಾವು ಎಂದೂ ಮರೆತಿಲ್ಲ." },
      { t: "ನಿಮ್ಮ ಬೈಗುಳ", d: "ಕೋಪದಲ್ಲೂ ನೀವು ಬೈದದ್ದು ನಮ್ಮ ಮೇಲಿನ ಕಾಳಜಿಯಿಂದ ಮಾತ್ರ." },
      { t: "ನಿಮ್ಮ ಬೆಚ್ಚನೆಯ ಪ್ರೀತಿ", d: "ಅಮ್ಮ ಇದ್ದರೆ ಮಾತ್ರ ಮನೆ ನಿಜವಾದ ಮನೆಯಾಗುತ್ತದೆ." },
      { t: "ನಿಮ್ಮ ಪ್ರೀತಿ", d: "ಅಂತ್ಯವಿಲ್ಲದ, ಮೌನವಾದ, ನಿಸ್ವಾರ್ಥ ಪ್ರೀತಿ. ಅಮ್ಮಾ, ನೀವೇ ನಮ್ಮ ಇಡೀ ಹೃದಯ." },
    ],
  },
  numbers: {
    title: "ಅಮ್ಮನ ಪ್ರೀತಿ, ಸಂಖ್ಯೆಗಳಲ್ಲಿ",
    stats: [
      { n: 365, suf: "", label: "ದಿನಗಳು ಪ್ರತಿ ವರ್ಷ, ಅಮ್ಮ ನಮ್ಮನ್ನು ಮೊದಲು ಇಡುತ್ತಾರೆ" },
      { n: 1000000, suf: "+", label: "ನಾವು ಎಂದೂ ನೋಡದ ಪುಟ್ಟ ತ್ಯಾಗಗಳು" },
      { n: 24, suf: "/7", label: "ಅಮ್ಮನ ಹೃದಯ ಯಾವಾಗಲೂ ಕರ್ತವ್ಯದಲ್ಲಿರುತ್ತದೆ" },
      { n: 0, suf: "", label: "ಬಾರಿ ಅಮ್ಮ ನಮ್ಮ ಮೇಲೆ ಭರವಸೆ ಕಳೆದುಕೊಂಡದ್ದು" },
    ],
  },
  wishes: {
    title: "ನಿಮಗಾಗಿ ನನ್ನ ಹಾರೈಕೆಗಳು",
    items: [
      { k: "ಆರೋಗ್ಯ", t: "ನೀವು ಯಾವಾಗಲೂ ಆರೋಗ್ಯವಾಗಿ, ಬಲವಾಗಿ, ನೋವಿಲ್ಲದೆ ಇರಲಿ." },
      { k: "ಶಾಂತಿ", t: "ನಿಮ್ಮ ಹೃದಯಕ್ಕೆ ಶಾಂತಿ, ರಾತ್ರಿಗಳಿಗೆ ವಿಶ್ರಾಂತಿ ದೊರೆಯಲಿ." },
      { k: "ಸಂತೋಷ", t: "ಪ್ರತಿ ದಿನವೂ ಮನಸಾರೆ ನಗಲು ನಿಮಗೊಂದು ಕಾರಣ ಸಿಗಲಿ." },
      { k: "ವಿಶ್ರಾಂತಿ", t: "ಕೊನೆಗೂ ನೀವು ಕಾಲು ಚಾಚಿ ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ, ನಾವು ನಿಮ್ಮನ್ನು ನೋಡಿಕೊಳ್ಳುತ್ತೇವೆ." },
      { k: "ಪ್ರೀತಿ", t: "ನೀವು ಎಷ್ಟು ಆಳವಾಗಿ ಪ್ರೀತಿಸಲ್ಪಡುತ್ತೀರಿ ಎಂಬುದನ್ನು ಪ್ರತಿದಿನ ಅನುಭವಿಸಿ." },
    ],
  },
  letter: {
    lines: [
      "ಪ್ರೀತಿಯ ಅಮ್ಮಾ,",
      "ನಾನು ಇದನ್ನು ಸಾಕಷ್ಟು ಹೇಳದಿರಬಹುದು, ಆದರೆ ನೀವು ನನ್ನ ತಾಯಿಯಾಗಿರುವುದಕ್ಕೆ ಪ್ರತಿದಿನ ಕೃತಜ್ಞನಾಗಿದ್ದೇನೆ.",
      "ನೀವು ನನಗೆ ನಡೆಯಲು, ಮಾತನಾಡಲು, ದಯೆಯಿಂದ ಇರಲು ಮತ್ತು ಬಿದ್ದಾಗಲೆಲ್ಲ ಮತ್ತೆ ಎದ್ದು ನಿಲ್ಲಲು ಕಲಿಸಿದಿರಿ.",
      "ನನ್ನ ಚಿಂತೆಗಳನ್ನು ನಿಮ್ಮವೇ ಎಂಬಂತೆ ಹೊತ್ತಿರಿ, ನಾನು ನಗುತ್ತಿರಲಿ ಎಂದು ನಿಮ್ಮ ಕಣ್ಣೀರನ್ನು ಮರೆಮಾಡಿದಿರಿ.",
      "ನಾನು ಹಟಮಾರಿಯಾಗಿದ್ದೆ ಎಂದು ನನಗೆ ಗೊತ್ತು, ಮತ್ತು ನೀವು ಅರ್ಹರಾದ ಮಗನಾಗಿ ಯಾವಾಗಲೂ ಇರಲಿಲ್ಲ ಎಂದೂ ಗೊತ್ತು.",
      "ಆದರೆ ಅಮ್ಮಾ, ನೀವು ನನ್ನನ್ನು ನೋಡಿಕೊಂಡಂತೆಯೇ ನಾನು ನಿಮ್ಮನ್ನು ನೋಡಿಕೊಳ್ಳುತ್ತೇನೆ ಎಂದು ಮಾತು ಕೊಡುತ್ತೇನೆ.",
      "ಎಲ್ಲದಕ್ಕೂ ಧನ್ಯವಾದ. ನೀವು ನೀವಾಗಿರುವುದಕ್ಕೆ ಧನ್ಯವಾದ.",
      "ಮಾತುಗಳಲ್ಲಿ ಹೇಳಲಾಗದಷ್ಟು ನಿಮ್ಮನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ.",
    ],
    sign: "ಎಂದೆಂದಿಗೂ ನಿಮ್ಮ ಮಗ 💗", from: "ನಿಮ್ಮ ಪ್ರೀತಿಯ ಮಗ,", son: "ಮೊಹಮ್ಮದ್ ಅರ್ಮಾನ್",
  },
  finale: {
    h1: "ಜನ್ಮದಿನದ ಶುಭಾಶಯಗಳು,", h2: "ಅಮ್ಮಾ", sub: "ಸಲ್ಮಾ ಬೇಗಂ · 17 ಡಿಸೆಂಬರ್", cake: "ಅಮ್ಮ",
    btn: "ಅಮ್ಮಾ, ಒಂದು ಹಾರೈಕೆ ಮಾಡಿ ದೀಪ ಆರಿಸಿ 🕯️",
    done: "ಅಮ್ಮಾ, ನಿಮ್ಮ ಹೃದಯದ ಪ್ರತಿ ಹಾರೈಕೆಯೂ ನೆರವೇರಲಿ. ನೀವು ಇಡೀ ಜಗತ್ತಿಗೆ ಅರ್ಹರು. 💗",
    foot: "ಜಗತ್ತಿನ ಅತ್ಯುತ್ತಮ ಅಮ್ಮನಿಗಾಗಿ, ಪೂರ್ಣ ಪ್ರೀತಿಯಿಂದ.",
  },
};

export const T: Record<Lang, Dict> = { en, ur, kn };
