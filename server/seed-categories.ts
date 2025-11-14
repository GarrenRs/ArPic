
import { db } from "./db";
import { categories, paradoxes } from "@shared/schema";

export async function seedCategoriesAndParadoxes() {
  console.log("🌱 بدء إضافة البيانات...");

  // حذف البيانات القديمة
  await db.delete(paradoxes);
  await db.delete(categories);

  // الفئة الأولى: تناقضات الذات (الهدوء مقابل القوة)
  const [selfCategory] = await db.insert(categories).values({
    name: "تناقضات الذات",
    slug: "self",
    description: "الهدوء مقابل القوة - استكشاف التناقضات الداخلية",
    icon: "user-circle",
    tone: "reflective-powerful"
  }).returning();

  const selfParadoxesData = [
    {
      title: "الصامت الصاخب",
      subtitle: "هو الذي لا يتكلم كثيرًا، لكن حضوره يعلو فوق الضجيج",
      narrative: `يصمت حين يتكلم الجميع، فتتساقط الكلمات من حوله كأنها بلا وزن.
لا يحتاج إلى صوت ليُحدث تأثيره، فسكوتُه جملةٌ من ألف معنى.
وحين يقرر أن يتكلم، لا يقول… بل يُسكت.`,
      illustrationUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
      intensity: 5
    },
    {
      title: "الواثق المتردّد",
      subtitle: "يبدو ثابتًا كجبل، لكن في داخله ريح من الأسئلة لا تهدأ",
      narrative: `يتخذ قراراته بحذرٍ المحارب، ويشكّ بنفسه بثقة القائد.
هو لا يخاف الخطأ، بل يخشى ألا يتعلّم منه.
ذلك التردد ليس ضعفًا، بل وعيٌ متقدٌ بما يراه الآخرون يقينًا.`,
      illustrationUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80",
      intensity: 4
    },
    {
      title: "الهادئ الغاضب",
      subtitle: "ابتسامته تُخفي حربًا داخل صدره",
      narrative: `حين يغضب، لا يصرخ… بل ينسحب إلى عمقٍ لا يبلغه أحد.
غضبه ليس طوفانًا، بل نارٌ راكدةٌ تنتظر لحظة الإدراك لا الانفجار.
من يفهم صمته، يدرك كم من البركان يسكن خلف عينيه.`,
      illustrationUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80",
      intensity: 5
    },
    {
      title: "الحنون القاسي",
      subtitle: "يعطي بحب، لكنه لا يُسامح بسهولة",
      narrative: `يحتويك حين تنهار، ويتركك حين تخون نفسك.
ليست قسوته قلةَ عاطفة، بل درعٌ لحمايتها من العبث.
الحنان عنده ليس ضعفًا، بل مسؤولية لا يمنحها إلا لمن يستحقها.`,
      illustrationUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80",
      intensity: 4
    },
    {
      title: "المنعزل الاجتماعي",
      subtitle: "يختار العزلة، لا لأن الناس تؤذيه، بل لأنه يرى ما لا يرونه",
      narrative: `يحب الاجتماع دون أن ينتمي، ويتأمل في الزحام كمن يشاهد فيلمًا يعرف نهايته.
يخاف أن يذوب في الأصوات، فيفضل أن يبقى صدىً يعبّر عن نفسه وحده.
في وحدته طمأنينة، وفي صمته حياةٌ لا يعرفها المزدحمون.`,
      illustrationUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&q=80",
      intensity: 4
    }
  ];

  for (const paradoxData of selfParadoxesData) {
    await db.insert(paradoxes).values({
      ...paradoxData,
      slug: paradoxData.title.replace(/\s+/g, '-'),
      categoryId: selfCategory.id,
      draft: false,
    });
  }

  // الفئة الثانية: تناقضات الفكر والإدراك
  const [thoughtCategory] = await db.insert(categories).values({
    name: "تناقضات الفكر والإدراك",
    slug: "thought",
    description: "السرد الفلسفي التأملي - لغة فكرية عميقة",
    icon: "brain",
    tone: "philosophical"
  }).returning();

  const thoughtParadoxes = [
    "العاقل المجنون", "الفيلسوف الضائع", "المفكر الهادم", "الحكيم الطائش",
    "المتفائل الكئيب", "الواقعي الحالم", "الشاك المؤمن", "العارف الجاهل",
    "المتسامح المنتقم", "الصبور المتسرع", "المسالم المتمرد", "البسيط المعقد",
    "الواضح الغامض", "المتزن المتطرف", "الرحيم القاسي"
  ];

  for (const title of thoughtParadoxes) {
    await db.insert(paradoxes).values({
      title,
      slug: title.replace(/\s+/g, '-'),
      subtitle: `في متاهات العقل: ${title}`,
      categoryId: thoughtCategory.id,
      draft: false,
      intensity: Math.floor(Math.random() * 3) + 3,
      narrative: `في دهاليز الفكر، يتجلى ${title}، حيث تتصادم الأفكار وتتناقض الحقائق.`,
      illustrationUrl: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000000)}?w=800&q=80`,
    });
  }

  // الفئة الثالثة: تناقضات العلاقات والمجتمع
  const [socialCategory] = await db.insert(categories).values({
    name: "تناقضات العلاقات والمجتمع",
    slug: "social",
    description: "السرد الاجتماعي الواقعي - لغة علائقية حادة",
    icon: "users",
    tone: "social-realistic"
  }).returning();

  const socialParadoxes = [
    "المخلص الخائن", "الصديق العدو", "المحب الكاره", "الجريء الجبان",
    "الكريم البخيل", "المتعاون المستغل", "المسالم المسيطر", "المبتسم الكاره",
    "المتعاطف القاسي", "الناصح الحاسد", "اللطيف العدواني", "الحامي المدمر",
    "المنقذ المتعب", "القريب البعيد", "المخلص المتقلب"
  ];

  for (const title of socialParadoxes) {
    await db.insert(paradoxes).values({
      title,
      slug: title.replace(/\s+/g, '-'),
      subtitle: `في مرآة العلاقات: ${title}`,
      categoryId: socialCategory.id,
      draft: false,
      intensity: Math.floor(Math.random() * 3) + 3,
      narrative: `بين الناس يظهر ${title}، حيث الود والبرود يتعايشان في قلب واحد.`,
      illustrationUrl: `https://images.unsplash.com/photo-${1510000000000 + Math.floor(Math.random() * 100000000)}?w=800&q=80`,
      transformationProgram: null,
      psychBreakdown: null,
      resources: [],
    });
  }

  // الفئة الرابعة: تناقضات الطموح والقوة
  const [ambitionCategory] = await db.insert(categories).values({
    name: "تناقضات الطموح والقوة",
    slug: "ambition",
    description: "السرد التحفيزي المظلم - نغمة قيادية ملهمة بواقعية مؤلمة",
    icon: "trophy",
    tone: "motivational-dark"
  }).returning();

  const ambitionParadoxes = [
    "القائد التابع", "المنتصر المنهزم", "الغني الفقير", "الناجح الفارغ",
    "المبدع المنسوخ", "المجتهد العاجز", "الطموح المرهق", "المستقل المعتمد",
    "المنتج المستهلك", "المتفوّق المتردد", "الواثق المهزوز", "المؤثر المتأثر",
    "الحر المقيد", "العملي الحالم", "القوي الضعيف"
  ];

  for (const title of ambitionParadoxes) {
    await db.insert(paradoxes).values({
      title,
      slug: title.replace(/\s+/g, '-'),
      subtitle: `في معركة النجاح: ${title}`,
      categoryId: ambitionCategory.id,
      draft: false,
      intensity: Math.floor(Math.random() * 3) + 3,
      narrative: `في ساحة الطموح، يقف ${title}، حيث النجاح والفشل وجهان لعملة واحدة.`,
      illustrationUrl: `https://images.unsplash.com/photo-${1520000000000 + Math.floor(Math.random() * 100000000)}?w=800&q=80`,
      transformationProgram: null,
      psychBreakdown: null,
      resources: [],
    });
  }

  // الفئة الخامسة: تناقضات الوجود والمعنى
  const [existentialCategory] = await db.insert(categories).values({
    name: "تناقضات الوجود والمعنى",
    slug: "existential",
    description: "السرد الوجودي العميق - لغة تأملية حزينة وحكيمة",
    icon: "compass",
    tone: "existential"
  }).returning();

  const existentialParadoxes = [
    "الحي الميت", "الموجود الغائب", "المؤمن الشاك", "الباحث الضائع",
    "الواعي النائم", "المتيقن المتشكك", "الحر المسجون", "السعيد الحزين",
    "المكتمل الناقص", "الراضي الساخط", "المطمئن القلق", "الثابت المتغير",
    "الخالد الفاني", "المعنوي المادي", "الروحاني الجسدي"
  ];

  for (const title of existentialParadoxes) {
    await db.insert(paradoxes).values({
      title,
      slug: title.replace(/\s+/g, '-'),
      subtitle: `في أعماق الوجود: ${title}`,
      categoryId: existentialCategory.id,
      draft: false,
      intensity: Math.floor(Math.random() * 3) + 3,
      narrative: `في رحلة البحث عن المعنى، يتجلى ${title}، حيث الوجود والعدم يتلاقيان.`,
      illustrationUrl: `https://images.unsplash.com/photo-${1530000000000 + Math.floor(Math.random() * 100000000)}?w=800&q=80`,
    });
  }

  // الفئة السادسة: تناقضات الروح والإيمان
  const [spiritualCategory] = await db.insert(categories).values({
    name: "تناقضات الروح والإيمان",
    slug: "spiritual",
    description: "السرد الروحاني الهادئ - لغة صوفية متأملة",
    icon: "sparkles",
    tone: "spiritual"
  }).returning();

  const spiritualParadoxes = [
    "المؤمن العاصي", "الزاهد الطامع", "المتعبد الغافل", "التائب المذنب",
    "الخاشع المتكبر", "العارف الجاهل", "المحب الخائف", "الشاكر الساخط",
    "الصابر الجازع", "الراضي المعترض", "المتوكل القلق", "الموحد المشرك",
    "الذاكر الناسي", "المتواضع المغرور", "النقي الملوث"
  ];

  for (const title of spiritualParadoxes) {
    await db.insert(paradoxes).values({
      title,
      slug: title.replace(/\s+/g, '-'),
      subtitle: `في مسار الروح: ${title}`,
      categoryId: spiritualCategory.id,
      draft: false,
      intensity: Math.floor(Math.random() * 3) + 3,
      narrative: `في رحلة الروح، يظهر ${title}، حيث الإيمان والشك يتعانقان في القلب.`,
      illustrationUrl: `https://images.unsplash.com/photo-${1540000000000 + Math.floor(Math.random() * 100000000)}?w=800&q=80`,
    });
  }

  console.log("✅ تم إضافة 6 فئات و 90 تناقض بنجاح!");
}
