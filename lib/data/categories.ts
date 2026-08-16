import type { Category, CategorySlug } from "@/lib/types";

/**
 * The eight sections of the encyclopedia with their visual identity.
 * `icon` maps to a Lucide component name resolved by components/Icon.tsx.
 */
export const categories: Category[] = [
  {
    slug: "prophets",
    icon: "ScrollText",
    accent: "from-emerald-400 to-teal-600",
    glow: "#34d399",
    name: { ar: "الأنبياء", he: "הנביאים" },
    tagline: { ar: "قصص الرسالات السماوية", he: "סיפורי השליחות השמימית" },
    description: {
      ar: "سير الأنبياء والمرسلين وتجاربهم الخالدة في الدعوة والصبر والثبات.",
      he: "דמויות הנביאים והשליחים והתנסויותיהם הנצחיות בהטפה, בסבלנות ובעמידה איתנה.",
    },
  },
  {
    slug: "wars",
    icon: "Sword",
    accent: "from-red-400 to-rose-700",
    glow: "#f87171",
    name: { ar: "الحروب", he: "מלחמות" },
    tagline: { ar: "معارك غيّرت مصير الأمم", he: "קרבות ששינו את גורל העמים" },
    description: {
      ar: "مفاصل حربية حاسمة أعادت رسم الخرائط وصاغت ملامح عصور بأكملها.",
      he: "נקודות מפנה צבאיות מכריעות ששרטטו מחדש את המפות ועיצבו תקופות שלמות.",
    },
  },
  {
    slug: "assassinations",
    icon: "Skull",
    accent: "from-purple-400 to-indigo-700",
    glow: "#a78bfa",
    name: { ar: "الاغتيالات", he: "התנקשויות" },
    tagline: { ar: "لحظات غيّرت مجرى التاريخ", he: "רגעים ששינו את מסלול ההיסטוריה" },
    description: {
      ar: "اغتيالات سياسية هزّت عواصم العالم وأسقطت سلالات وأشعلت حروباً.",
      he: "התנקשויות פוליטיות שזעזעו בירות עולם, הפילו שושלות והציתו מלחמות.",
    },
  },
  {
    slug: "coups",
    icon: "Landmark",
    accent: "from-amber-400 to-orange-700",
    glow: "#fbbf24",
    name: { ar: "الانقلابات", he: "הפיכות" },
    tagline: { ar: "أنظمة وُلدت بين ليلة وضحاها", he: "משטרים שנולדו בן לילה" },
    description: {
      ar: "انقلابات عسكرية ومدنية أعادت تعريف السلطة وأسقطت عروشاً ورفعت أنظمة.",
      he: "הפיכות צבאיות ואזרחיות שהגדירו מחדש את השלטון, הפילו כסאות והקימו משטרים.",
    },
  },
  {
    slug: "sahaba",
    icon: "Users",
    accent: "from-sky-400 to-blue-700",
    glow: "#38bdf8",
    name: { ar: "الصحابة", he: "החברים (צחאבה)" },
    tagline: { ar: "روّاد العصر الذهبي للإسلام", he: "חלוצי תור הזהב של האסלאם" },
    description: {
      ar: "أعلام الصحابة الكرام ودورهم التأسيسي في بناء الدولة والحضارة الإسلامية.",
      he: "דמויות הצחאבה המכובדות ותפקידן המייסד בבניית המדינה והציוויליזציה האסלאמית.",
    },
  },
  {
    slug: "economic-crises",
    icon: "TrendingDown",
    accent: "from-rose-400 to-pink-700",
    glow: "#fb7185",
    name: { ar: "الأزمات الاقتصادية", he: "משברים כלכליים" },
    tagline: { ar: "انهيارات أعادت تشكيل العالم", he: "קריסות שעיצבו מחדש את העולם" },
    description: {
      ar: "أعاصير اقتصادية اجتاحت الأسواق والمجتمعات وقلبت أنظمة السياسة والمال.",
      he: "הוריקנים כלכליים ששטפו שווקים וחברות והפכו על פיהם מערכות פוליטיות ופיננסיות.",
    },
  },
  {
    slug: "revolutions",
    icon: "Flame",
    accent: "from-orange-400 to-red-700",
    glow: "#fb923c",
    name: { ar: "الثورات العالمية", he: "מהפכות עולמיות" },
    tagline: { ar: "شعوب صاغت مصيرها بنفسها", he: "עמים שעיצבו את גורלם בעצמם" },
    description: {
      ar: "ثورات كبرى أسقطت ممالك، وأسست جمهوريات، وأطلقت أفكاراً ما زالت تتحكم بعالمنا.",
      he: "מהפכות גדולות שהפילו ממלכות, הקימו רפובליקות והשיקו רעיונות שעדיין שולטים בעולמנו.",
    },
  },
  {
    slug: "kings-nobles",
    icon: "Crown",
    accent: "from-yellow-400 to-amber-700",
    glow: "#facc15",
    name: { ar: "الملوك والنبلاء", he: "מלכים ואצילים" },
    tagline: { ar: "أباطرة وملوك خلّدهم التاريخ", he: "קיסרים ומלכים שההיסטוריה הנציחה" },
    description: {
      ar: "شخصيات ملكية طبعت عصورها بحكمها، وفتوحاتها، وقراراتها المصيرية.",
      he: "דמויות מלכותיות שהטביעו חותם על תקופתן בשלטונן, בכיבושיהן ובהחלטותיהן הגורליות.",
    },
  },
];

/** Fast slug → category lookup. */
export const categoryBySlug = new Map<CategorySlug, Category>(
  categories.map((c) => [c.slug, c]),
);