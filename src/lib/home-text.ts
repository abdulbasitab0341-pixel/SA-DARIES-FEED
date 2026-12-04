import type { Lang } from "./site";

// Text for the 2026 home page, menu and order page.
const ur = {
  menu: {
    open: "مینو کھولیں",
    close: "مینو بند کریں",
    home: "ہوم",
    order: "آرڈر کریں",
  },
  hero: {
    a: "زیادہ دودھ،",
    em: "صحت مند",
    b: "ریوڑ",
    lead: "متوازن فیڈ جو دودھ اور گوشت بڑھائے — آرڈر سیدھا واٹس ایپ پر۔",
    cta: "واٹس ایپ آرڈر",
  },
  why: { title: "ایس اے فیڈ کیوں چنیں؟" },
  products: {
    title: "ہماری سب سے زیادہ بکنے والی فیڈ",
    lead: "ہر فیڈ کس چیز میں مدد کرتی ہے — ایک نظر میں۔",
    best: "سب سے زیادہ فروخت",
    soon: "تصویر جلد آ رہی ہے",
    order: "واٹس ایپ آرڈر",
  },
  // What each product helps with (only what the product text already says).
  gains: {
    "dairy-feed": ["🥛 دودھ ↑"],
    "fatty-fat": ["⚖️ وزن / گوشت ↑"],
    "cow-mat": ["🐄 جانور کا آرام", "💪 مضبوط اور دیرپا"],
  } as Record<string, string[]>,
  steps: {
    title: "آرڈر کیسے کریں؟",
    items: [
      { t: "فیڈ چنیں", d: "ریٹ لسٹ دیکھیں یا ہم سے پوچھیں۔" },
      { t: "واٹس ایپ کریں", d: "تعداد اور پتہ بھیجیں۔" },
      { t: "فارم پر ڈلیوری", d: "بروقت ترسیل۔" },
    ],
  },
  help: {
    title: "صحیح فیڈ چننے میں مدد چاہیے؟",
    lead: "ہم آپ کے جانوروں کے حساب سے مشورہ دیں گے۔",
    call: "کال کریں",
    ask: "واٹس ایپ پر پوچھیں",
    tool: "فیڈ بیلنسنگ ٹول استعمال کریں",
  },
  bar: { text: "آرڈر یا مشورہ؟", cta: "واٹس ایپ آرڈر" },
  order: {
    title: "اپنی فیڈ آرڈر کریں",
    lead: "تعداد چنیں، نام اور علاقہ لکھیں اور آرڈر واٹس ایپ پر بھیج دیں۔",
    box: "آپ کا آرڈر",
    total: "کل رقم",
    submit: "آرڈر جمع کریں",
    clear: "صاف کریں",
    pick: "پہلے تعداد بڑھا کر مال چنیں",
    note: "مزید معلومات کے لیے ہمارا نمبر پر رابطہ کریں۔ ریٹ اور ڈلیوری کا وقت واٹس ایپ پر تصدیق ہو گا، ویب سائٹ پر کوئی ادائیگی نہیں لی جاتی۔",
  },
};

const en: typeof ur = {
  menu: {
    open: "Open menu",
    close: "Close menu",
    home: "Home",
    order: "Order",
  },
  hero: {
    a: "More milk,",
    em: "healthier",
    b: "herds",
    lead: "Balanced feed that raises milk and meat — order straight on WhatsApp.",
    cta: "Order on WhatsApp",
  },
  why: { title: "Why choose SA Feed?" },
  products: {
    title: "Our best-selling feeds",
    lead: "What each feed helps with, at a glance.",
    best: "Best seller",
    soon: "Photo coming soon",
    order: "Order on WhatsApp",
  },
  gains: {
    "dairy-feed": ["🥛 Milk ↑"],
    "fatty-fat": ["⚖️ Weight / meat ↑"],
    "cow-mat": ["🐄 Animal comfort", "💪 Strong and long-lasting"],
  },
  steps: {
    title: "How to order?",
    items: [
      { t: "Pick your feed", d: "See the rate list or ask us." },
      { t: "WhatsApp us", d: "Send the quantity and address." },
      { t: "Delivered to your farm", d: "On time." },
    ],
  },
  help: {
    title: "Need help choosing a feed?",
    lead: "We'll advise you based on your animals.",
    call: "Call",
    ask: "Ask on WhatsApp",
    tool: "Use the Feed Balancing tool",
  },
  bar: { text: "Order or advice?", cta: "Order on WhatsApp" },
  order: {
    title: "Order your feed",
    lead: "Pick quantities, add your name and area, and send the order on WhatsApp.",
    box: "Your order",
    total: "Total",
    submit: "Place order",
    clear: "Clear",
    pick: "Add a quantity to choose items first",
    note: "For more information call us. Rates and delivery time are confirmed on WhatsApp; no payment is taken on the website.",
  },
};

export const HOME_TEXT: Record<Lang, typeof ur> = { ur, en };
