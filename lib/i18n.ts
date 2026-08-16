import type { Difficulty, Era, Lang } from "./types";

/**
 * UI translation dictionary (Arabic + Hebrew).
 * Access via `t("key.path")` from the LanguageProvider hook.
 */
export const ui = {
  appName: { ar: "موسوعة التاريخ", he: "אנציקלופדיית ההיסטוריה" },
  appShort: { ar: "أوبن كود التاريخية", he: "אופֵנקוד היסטוריה" },

  nav: {
    home: { ar: "الرئيسية", he: "ראשי" },
    categories: { ar: "التصنيفات", he: "קטגוריות" },
    search: { ar: "البحث", he: "חיפוש" },
    quiz: { ar: "الاختبارات", he: "חידונים" },
    menu: { ar: "القائمة", he: "תפריט" },
    close: { ar: "إغلاق", he: "סגירה" },
  },

  hero: {
    badge: { ar: "بوابتك إلى أعماق التاريخ", he: "השער שלך לעומק ההיסטוריה" },
    title1: { ar: "استكشف", he: "חקרו את" },
    titleGold: { ar: "صفحات التاريخ", he: "דפי ההיסטוריה" },
    title2: { ar: "الخالدة", he: "הנצחיים" },
    subtitle: {
      ar: "موسوعة رقمية شاملة توثّق قصص الأنبياء، الحروب، الثورات، والملوك عبر العصور — بعربية وإنجليزية، مع فيديوهات، خطوط زمنية، واختبارات تفاعلية.",
      he: "אנציקלופדיה דיגיטלית מקיפה המתעדת את סיפורי הנביאים, המלחמות, המהפכות והמלכים לאורך הדורות — בעברית ובערבית, עם סרטונים, צירי זמן וחידונים אינטראקטיביים.",
    },
    searchPlaceholder: {
      ar: "ابحث عن قصة، معركة، أو شخصية…",
      he: "חפשו סיפור, קרב או דמות…",
    },
    ctaBrowse: { ar: "تصفح الموسوعة", he: "עיינו באנציקלופדיה" },
    ctaQuiz: { ar: "اختبر معرفتك", he: "בחנו את ידיעותיכם" },
  },

  stats: {
    stories: { ar: "قصة موثّقة", he: "סיפורים מתועדים" },
    categories: { ar: "تصنيفات رئيسية", he: "קטגוריות ראשיות" },
    languages: { ar: "لغتان مدعومتان", he: "שתי שפות נתמכות" },
    quizzes: { ar: "اختبار تفاعلي", he: "חידונים אינטראקטיביים" },
  },

  sections: {
    categories: { ar: "تصنيفات الموسوعة", he: "קטגוריות האנציקלופדיה" },
    categoriesHint: {
      ar: "ثمانية أبواب تاريخية تأخذك في رحلة عبر الزمن.",
      he: "שמונה שערים היסטוריים שייקחו אתכם למסע בזמן.",
    },
    featured: { ar: "قصص مختارة", he: "סיפורים נבחרים" },
    featuredHint: { ar: "أهم المحطات التاريخية التي تستحق القراءة.", he: "אבני הדרך החשובות ביותר שכדאי לקרוא." },
    allStories: { ar: "قصص التصنيف", he: "סיפורי הקטגוריה" },
    viewCategory: { ar: "تصفح التصنيف", he: "עיינו בקטגוריה" },
    viewStory: { ar: "اقرأ القصة", he: "קראו את הסיפור" },
    related: { ar: "قصص ذات صلة", he: "סיפורים קשורים" },
    continueReading: { ar: "مواصلة القراءة", he: "המשך קריאה" },
    empty: { ar: "لا توجد نتائج مطابقة.", he: "אין תוצאות מתאימות." },
    emptyHint: { ar: "جرّب تعديل كلمات البحث أو مسح عوامل التصفية.", he: "נסו לשנות את מילות החיפוש או לנקות את המסננים." },
  },

  story: {
    background: { ar: "الخلفية التاريخية", he: "הרקע ההיסטורי" },
    narrative: { ar: "السرد التاريخي", he: "הסיפור ההיסטורי" },
    timeline: { ar: "الخط الزمني", he: "ציר הזמן" },
    figures: { ar: "الشخصيات المحورية", he: "הדמויות המרכזיות" },
    impact: { ar: "الأثر التاريخي", he: "ההשפעה ההיסטורית" },
    tags: { ar: "وسوم مرتبطة", he: "תגיות קשורות" },
    video: { ar: "فيديو الشرح", he: "סרטון הסבר" },
    watchYoutube: { ar: "شاهد على يوتيوب", he: "צפו ביוטיוב" },
    videoNote: {
      ar: "شرح معمّق باللغة العربية لهذه المحطة التاريخية.",
      he: "הסבר מעמיק בערבית על אבן דרך היסטורית זו.",
    },
    videoPlaceholder: {
      ar: "الفيديو قيد الإعداد — يمكنك البحث عن الشرح على يوتيوب.",
      he: "הסרטון בהכנה — תוכלו לחפש את ההסבר ביוטיוב.",
    },
    minutes: { ar: "دقائق قراءة", he: "דקות קריאה" },
    backToCategory: { ar: "العودة إلى التصنيف", he: "חזרה לקטגוריה" },
    previous: { ar: "القصة السابقة", he: "הסיפור הקודם" },
    next: { ar: "القصة التالية", he: "הסיפור הבא" },
  },

  meta: {
    era: { ar: "العصر", he: "תקופה" },
    location: { ar: "الموقع", he: "מיקום" },
    year: { ar: "السنة", he: "שנה" },
    category: { ar: "التصنيف", he: "קטגוריה" },
    level: { ar: "المستوى", he: "רמה" },
  },

  eras: {
    ancient: { ar: "العصور القديمة", he: "העת העתיקה" },
    medieval: { ar: "العصور الوسطى", he: "ימי הביניים" },
    modern: { ar: "العصر الحديث", he: "העת החדשה" },
    contemporary: { ar: "العصر المعاصر", he: "העידן המודרני" },
  },

  difficulties: {
    easy: { ar: "مبتدئ", he: "קל" },
    medium: { ar: "متوسط", he: "בינוני" },
    hard: { ar: "متقدم", he: "קשה" },
  },

  search: {
    title: { ar: "البحث في الموسوعة", he: "חיפוש באנציקלופדיה" },
    placeholder: { ar: "ابحث عن قصة، معركة، أو شخصية…", he: "חפשו סיפור, קרב או דמות…" },
    filters: { ar: "عوامل التصفية", he: "מסננים" },
    all: { ar: "الكل", he: "הכל" },
    reset: { ar: "مسح الكل", he: "נקה הכל" },
    results: { ar: "نتيجة", he: "תוצאות" },
    instant: { ar: "بحث فوري في العناوين والوسوم والمحتوى", he: "חיפוש מיידי בכותרות, תגיות ותוכן" },
  },

  quiz: {
    title: { ar: "الاختبارات التفاعلية", he: "חידונים אינטראקטיביים" },
    subtitle: {
      ar: "اختبر معرفتك التاريخية عبر أسئلة متدرجة الصعوبة مع تقييم فوري.",
      he: "בחנו את ידיעותיכם ההיסטוריות בשאלות מדורגות עם ניקוד מיידי.",
    },
    chooseCategory: { ar: "اختر تصنيفاً", he: "בחרו קטגוריה" },
    chooseDifficulty: { ar: "اختر مستوى الصعوبة", he: "בחרו רמת קושי" },
    start: { ar: "ابدأ الاختبار", he: "התחילו בחידון" },
    question: { ar: "سؤال", he: "שאלה" },
    of: { ar: "من", he: "מתוך" },
    score: { ar: "النتيجة", he: "הניקוד" },
    correct: { ar: "إجابة صحيحة!", he: "תשובה נכונה!" },
    incorrect: { ar: "إجابة خاطئة", he: "תשובה שגויה" },
    explanation: { ar: "الشرح", he: "הסבר" },
    next: { ar: "السؤال التالي", he: "השאלה הבאה" },
    finish: { ar: "إنهاء الاختبار", he: "סיום החידון" },
    results: { ar: "النتائج النهائية", he: "התוצאות הסופיות" },
    yourScore: { ar: "نتيجتك", he: "הניקוד שלכם" },
    restart: { ar: "إعادة الاختبار", he: "חידון מחדש" },
    back: { ar: "اختيار اختبار آخر", he: "בחירת חידון אחר" },
    progress: { ar: "التقدم", he: "התקדמות" },
    best: { ar: "أفضل نتيجة", he: "הניקוד הטוב ביותר" },
    perfect: { ar: "ممتاز! أنت مؤرخ محترف.", he: "מצוין! אתם היסטוריונים מקצועיים." },
    great: { ar: "رائع! معرفة تاريخية قوية.", he: "נהדר! ידע היסטורי חזק." },
    good: { ar: "جيد، يمكنك التحسن بالمزيد من القراءة.", he: "טוב, אפשר להשתפר עם קריאה נוספת." },
    weak: { ar: "لا بأس — اقرأ القصص ثم أعد المحاولة.", he: "לא נורא — קראו את הסיפורים ונסו שוב." },
    pickMessage: {
      ar: "اختر تصنيفاً ومستوى صعوبة للبدء.",
      he: "בחרו קטגוריה ורמת קושי כדי להתחיל.",
    },
    cta: { ar: "اختبر معرفتك في هذا التصنيف", he: "בחנו את ידיעותיכם בקטגוריה זו" },
  },

  footer: {
    about: {
      ar: "موسوعة التاريخ — منصة رقمية مفتوحة المصدر لتوثيق أهم محطات التاريخ الإنساني، بجودة تحريرية عالية.",
      he: "אנציקלופדיית ההיסטוריה — פלטפורמה דיגיטלית בקוד פתוח לתיעוד אבני הדרך החשובות בהיסטוריה האנושית, באיכות עריכה גבוהה.",
    },
    explore: { ar: "استكشف", he: "חקרו" },
    resources: { ar: "موارد", he: "משאבים" },
    quizSection: { ar: "الاختبارات", he: "חידונים" },
    rights: { ar: "جميع الحقوق محفوظة", he: "כל הזכויות שמורות" },
    madeWith: { ar: "صُنعت بشغف للتاريخ", he: "נבנתה באהבה להיסטוריה" },
  },

  common: {
    learnMore: { ar: "اعرف المزيد", he: "למדו עוד" },
    featured: { ar: "مختارة", he: "נבחר" },
  },

  notFound: {
    title: { ar: "الصفحة غير موجودة", he: "הדף לא נמצא" },
    hint: { ar: "يبدو أن هذه الصفحة ضاعت في دهاليز التاريخ.", he: "נראה שדף זה אבד במסדרונות ההיסטוריה." },
    home: { ar: "العودة إلى الرئيسية", he: "חזרה לראשי" },
  },
} as const;

export type UiKey = string;

/** Look up a dotted key from the ui dictionary. */
export function translate(key: UiKey, lang: Lang): string {
  const parts = key.split(".");
  let node: unknown = ui;
  for (const part of parts) {
    if (node && typeof node === "object" && part in (node as Record<string, unknown>)) {
      node = (node as Record<string, unknown>)[part];
    } else {
      return key;
    }
  }
  if (node && typeof node === "object" && "ar" in (node as Record<string, unknown>)) {
    return (node as Record<string, string>)[lang] ?? (node as Record<string, string>).ar;
  }
  return key;
}

/** Localized label maps used by badges and filters. */
export const eraLabels: Record<Era, { ar: string; he: string }> = ui.eras as Record<Era, { ar: string; he: string }>;
export const difficultyLabels: Record<Difficulty, { ar: string; he: string }> = ui.difficulties as Record<Difficulty, { ar: string; he: string }>;
