export interface ShadeOption {
  id: "black" | "brown";
  name: string;
  shortName: string;
  hex: string;
}

export interface BundleTier {
  id: string;
  title: string;
  subtitle: string;
  quantity: number;
  price: number;
  compareAtPrice: number;
  savings: number;
  badge?: string;
  savingsLabel?: string;
  isDefault?: boolean;
}

export interface ReviewItem {
  id: string;
  name: string;
  city: string;
  rating: number;
  shade: string;
  comment: string;
  date: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface VideoItem {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  poster: string;
}

export interface ComparisonRow {
  feature: string;
  kohle: boolean;
  regular: boolean;
}

export const storeConfig = {
  brand: {
    name: "Kohlé | كوليه",
    shortName: "Kohlé",
    arabicName: "كوليه",
    tagline: "نظرتكِ. ثقتكِ. لحظتكِ.",
    whatsappNumber: "212600000000", // Replace with your active Moroccan WhatsApp Business number
    whatsappPrefill: "سلام، بغيت نكوموندي قلم الآيلاينر الدوار كوليه",
    supportHours: "الإثنين - السبت: 9:00 صباحاً - 8:00 مساءً",
  },
  currency: {
    code: "MAD",
    label: "درهم",
  },
  delivery: {
    fee: 0,
    label: "توصيل مجاني لجميع المدن المغربية",
    window: "24 - 48 ساعة",
  },
  product: {
    title: "قلم الآيلاينر الدوار بطابعين — كوليه",
    hook: "رسمة آيلاينر مثالية ومتماثلة في ثانية واحدة. تصميم دوّار بزاوية 90° مريح لليد، مقاوم للماء والتلطخ، ومناسب للمبتدئات.",
    rating: 4.9,
    reviewCount: 340,
    benefits: [
      "رسمة متماثلة في ثانية",
      "مقاوم للماء ولا يتلطخ",
      "تصميم دوّار مريح لليد",
      "لونان: أسود فاحم وبني دافئ",
    ],
    gallery: [
      {
        src: "/assets/images/hero/hero-1.jpg",
        alt: "قلم الآيلاينر الدوار بطابعين كوليه",
      },
      {
        src: "/assets/images/hero/hero-2.jpg",
        alt: "تفاصيل قلم كوليه بطابعين للعين اليمنى واليسرى",
      },
      {
        src: "/assets/images/hero/hero-3.jpg",
        alt: "طابع الآيلاينر الدقيق بزاوية 90 درجة",
      },
      {
        src: "/assets/images/hero/hero-4.jpg",
        alt: "تصميم دوّار مريح ومقاوم للماء",
      },
      {
        src: "/assets/images/hero/hero-5.jpg",
        alt: "درجات الأسود الفاحم والبني الدافئ من كوليه",
      },
    ],
  },
  shades: [
    {
      id: "black",
      name: "أسود فاحم (Noir Intense)",
      shortName: "أسود فاحم",
      hex: "#1C1917",
    },
    {
      id: "brown",
      name: "بني دافئ (Brun Chaud)",
      shortName: "بني دافئ",
      hex: "#5C3A28",
    },
  ] as ShadeOption[],
  bundles: [
    {
      id: "tier-1",
      title: "قطعة واحدة — تجربة سريعة",
      subtitle: "قلم واحد برأسين (يمين + يسار)",
      quantity: 1,
      price: 149,
      compareAtPrice: 220,
      savings: 71,
      savingsLabel: "وفّري 71 درهم",
    },
    {
      id: "tier-2",
      title: "اشتري 2 واحصلي على 1 مجاناً (3 قطع)",
      subtitle: "اختاري اللون المناسب لكل قطعة بحرية",
      quantity: 3,
      price: 249,
      compareAtPrice: 447,
      savings: 198,
      badge: "الأكثر طلباً 🔥",
      savingsLabel: "وفّري 198 درهم",
      isDefault: true,
    },
    {
      id: "tier-3",
      title: "اشتري 3 واحصلي على 2 مجاناً (5 قطع)",
      subtitle: "مثالي لكِ ولصديقاتكِ بأفضل سعر",
      quantity: 5,
      price: 349,
      compareAtPrice: 745,
      savings: 396,
      badge: "أفضل قيمة 💎",
      savingsLabel: "وفّري 396 درهم",
    },
  ] as BundleTier[],
  videos: [
    {
      id: "video-1",
      title: "تطبيق فوري بطابع واحد",
      subtitle: "رسمة متماثلة للعينين في أقل من 3 ثوانٍ",
      src: "/assets/videos/demo-1.mp4",
      poster: "/assets/images/hero/hero-1.jpg",
    },
    {
      id: "video-2",
      title: "تجربة مقاومة الماء والتلطخ",
      subtitle: "ثبات يدوم طوال اليوم حتى في الحر والرطوبة",
      src: "/assets/videos/demo-2.mp4",
      poster: "/assets/images/hero/hero-3.jpg",
    },
    {
      id: "video-3",
      title: "مقارنة الأسود والبني",
      subtitle: "إطلالة كلاسيكية بالأسود أو ناعمة يومية بالبني",
      src: "/assets/videos/demo-3.mp4",
      poster: "/assets/images/hero/hero-5.jpg",
    },
  ] as VideoItem[],
  beforeAfterImages: [
    "/assets/images/gallery/Kohlé_eyeliner_before_after_image_9a1e55fc_2K.jpg",
    "/assets/images/gallery/Woman_holding_eyeliner_pen_portrait_89e0b3aa_2K.jpg",
  ] as const,
  problemSolutionImages: {
    problem:
      "/assets/images/gallery/Woman_frustrated_by_eyeliner_app…_7b7913f6_2K.jpg",
    solution:
      "/assets/images/gallery/Woman_applying_eyeliner_with_pen_3fc148ed_2K.jpg",
  } as const,
  comparison: [
    {
      feature: "طابعين منفصلين للعين اليمنى واليسرى",
      kohle: true,
      regular: false,
    },
    {
      feature: "تصميم دوّار بزاوية 90° يمنع اهتزاز اليد",
      kohle: true,
      regular: false,
    },
    {
      feature: "جفاف فوري ومقاوم للماء والرطوبة",
      kohle: true,
      regular: false,
    },
    {
      feature: "إمكانية اختيار الأسود الفاحم أو البني الدافئ",
      kohle: true,
      regular: false,
    },
    {
      feature: "مثالي للمبتدئات ويوفر الوقت كل صباح",
      kohle: true,
      regular: false,
    },
  ] as ComparisonRow[],
  moroccanCities: [
    "الدار البيضاء",
    "الرباط",
    "مراكش",
    "طنجة",
    "فاس",
    "أكادير",
    "مكناس",
    "وجدة",
    "القنيطرة",
    "تطوان",
    "سلا",
    "تمارة",
    "الجديدة",
    "المحمدية",
    "بني ملال",
    "الناظور",
    "آسفي",
    "خريبكة",
    "سطات",
    "تازة",
    "العيون",
    "الداخلة",
    "مدينة أخرى",
  ],
  reviews: [
    {
      id: "rev-1",
      name: "سلمى",
      city: "الدار البيضاء",
      rating: 5,
      shade: "أسود فاحم + بني دافئ",
      comment:
        "والله أسهل آيلاينر استعملتو فحياتي! كنت ديما كنضيع الوقت باش يجيوني العينين بحال بحال، دابا فثانية كيتقادّو.",
      date: "منذ يومين",
    },
    {
      id: "rev-2",
      name: "نهيلة",
      city: "الرباط",
      rating: 5,
      shade: "أسود فاحم",
      comment:
        "خديت باك 3 قطع وخلطت بين الأسود والبني. الثبات ديالو خطير وما كيسيحش نهائياً واخا الجو سخون.",
      date: "منذ 4 أيام",
    },
    {
      id: "rev-3",
      name: "إيمان",
      city: "مراكش",
      rating: 5,
      shade: "بني دافئ",
      comment:
        "البني الدافئ كيجي طبيعي بزاف للخدمة والجامعة. التوصيل وصلني لمراكش في 24 ساعة وفتحت الكولية قبل ما نخلص.",
      date: "منذ أسبوع",
    },
    {
      id: "rev-4",
      name: "هاجر",
      city: "طنجة",
      rating: 5,
      shade: "أسود فاحم",
      comment:
        "الزاوية ديال القلم اللي كدور بـ 90 درجة هي السر! يدي مبقاتش كترعد ملي كنرسم، واللون أسود غامق من أول لمسة.",
      date: "منذ أسبوع",
    },
    {
      id: "rev-5",
      name: "زينب",
      city: "فاس",
      rating: 5,
      shade: "أسود فاحم + بني دافئ",
      comment:
        "جودة فاخرة وثمن مناسب بزاف مقارنة بالبراندات الكبار. عطيت قطعة لأختي وعجبها بزاف.",
      date: "منذ أسبوعين",
    },
    {
      id: "rev-6",
      name: "مريم",
      city: "أكادير",
      rating: 5,
      shade: "أسود فاحم",
      comment:
        "مقاوم للماء بصح! بقى ثابت النهار كامل بلا ما يتلطخ. تجربة ممتازة وتعامل راقي من فريق كوليه.",
      date: "منذ أسبوعين",
    },
  ] as ReviewItem[],
  faqs: [
    {
      id: "faq-1",
      question: "كيفاش كيمشي الدفع والتوصيل؟",
      answer:
        "الدفع كيكون 100% عند الاستلام (كاش للموزع ملي توصلك الطلبية). التوصيل مجاني لجميع المدن المغربية وكيوصل ما بين 24 و 48 ساعة.",
    },
    {
      id: "faq-2",
      question: "واش نقدر نختار الألوان اللي بغيت فـ الباك؟",
      answer:
        "نعم! سواء اختاريتي باك 3 قطع أو 5 قطع، تقدري تخلطي بحرية بين الأسود الفاحم والبني الدافئ لكل قطعة بوحدها مباشرة من صفحة المنتج.",
    },
    {
      id: "faq-3",
      question: "واش الآيلاينر ضد الماء وما كيسيحش فالصيف؟",
      answer:
        "أكيد، التركيبة ديال كوليه مقاومة للماء والعرق والرطوبة، وكتنشف بسرعة فائقة باش ما تطبعش على الجفن وتبقى ثابتة طوال اليوم.",
    },
    {
      id: "faq-4",
      question: "كيفاش كيخدم التصميم الدوّار بزاوية 90°؟",
      answer:
        "الرأس الدوّار كيتعدل بزاوية 90 درجة باش يعطيك تحكم مريح بلا ما تغطي الرؤية بيدك، ومع الطابع المخصص للعين اليمنى واليسرى كتطبعي الجناح متماثل فثانية.",
    },
    {
      id: "faq-5",
      question: "واش فعلاً مناسب للمبتدئات؟",
      answer:
        "مصمم خصيصاً للمبتدئات واللي ما عندهمش الوقت كل صباح. ما تحتاجيش خبرة فالرسم: طبعي الجناح وكملي الخط بالرأس الدقيق.",
    },
    {
      id: "faq-6",
      question: "واش نقدر نفتح الكولية قبل ما نخلص؟",
      answer:
        "نعم بكل تأكيد! تقدري تفتحي الطلبية وتأكدي من العدد والألوان ديالك عاد تخلصي الموزع.",
    },
  ] as FaqItem[],
} as const;
