/**
 * ملف إعدادات براند Printify المركزي
 * --------------------------------------------------
 * يحتوي على بيانات التواصل، جدول الأسعار الرسمي بالجنيه المصري،
 * قواعد التسعير حسب الكمية وإضافات الطباعة، وقائمة المنتجات.
 */

export type ProductCategory = 'all' | 'kelwa' | 'loop';

export type BagShapeType = 'd-cut' | 'loop-tote';

export interface BagProduct {
  id: string;
  name: string;
  englishSubtitle: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  shape: BagShapeType;
  gsmRange: string;
  moq: string;
  sizes: string[];
  printMethod: string;
  description: string;
  sampleBagColor: string;
  sampleInkColor: string;
  sampleHandleColor?: string;
  sampleBrandText: string;
  featuredLabel?: string;
}

export interface ContactPhone {
  id: string;
  label: string;
  number: string;
  isWhatsapp?: boolean;
}

export interface BrandConfig {
  brandName: string;
  tagline: string;
  logoPath: string;
  facebookUrl: string;
  facebookHandle: string;
  whatsappNumberInternational: string;
  phones: ContactPhone[];
  locationText: string;
  workingHours: string;
  email: string;
  products: BagProduct[];
}

export interface BagSizePrice {
  size: string;
  kelwaPrice: number | null; // سعر شنطة اليد الداخلية (الكلوة) للكمية 100 - 500
  loopPrice: number | null;  // سعر شنطة اليد الخارجية للكمية 100 - 500 (null = غير متاح)
}

export const STORAGE_KEY = 'printify_brand_config_v8';

/**
 * جدول الأسعار الرسمي بالجنيه المصري (للشنط 65 جرام — كمية 100 إلى 500 شنطة)
 */
export const BAG_PRICE_LIST: BagSizePrice[] = [
  { size: '16 × 22 سم', kelwaPrice: 2.65, loopPrice: null },
  { size: '20 × 25 سم', kelwaPrice: 3.00, loopPrice: null },
  { size: '20 × 30 سم', kelwaPrice: 3.20, loopPrice: null },
  { size: '25 × 30 سم', kelwaPrice: 3.50, loopPrice: null },
  { size: '30 × 30 سم', kelwaPrice: 3.75, loopPrice: 4.25 },
  { size: '35 × 30 سم', kelwaPrice: 3.95, loopPrice: 4.45 },
  { size: '35 × 35 سم', kelwaPrice: 4.35, loopPrice: 4.85 },
  { size: '30 × 40 سم', kelwaPrice: 4.90, loopPrice: 5.40 },
  { size: '35 × 40 سم', kelwaPrice: 5.20, loopPrice: 5.70 },
  { size: '40 × 40 سم', kelwaPrice: 5.70, loopPrice: 6.20 },
  { size: '40 × 45 سم', kelwaPrice: 6.30, loopPrice: 6.80 },
  { size: '45 × 45 سم', kelwaPrice: 6.50, loopPrice: 7.00 },
  { size: '40 × 50 سم', kelwaPrice: 7.25, loopPrice: 7.75 },
  { size: '45 × 50 سم', kelwaPrice: null, loopPrice: null },
  { size: '50 × 50 سم', kelwaPrice: 7.65, loopPrice: 8.15 },
  { size: '50 × 55 سم', kelwaPrice: null, loopPrice: null },
  { size: '50 × 60 سم', kelwaPrice: 10.00, loopPrice: 10.50 },
  { size: '60 × 60 سم', kelwaPrice: 11.00, loopPrice: 11.50 },
];

export const ALL_BAG_SIZES = BAG_PRICE_LIST.map((row) => row.size);

export interface QuoteCalculationInput {
  shape: BagShapeType;
  size: string;
  quantity: number;
  printSides: 'وجه واحد' | 'وجهين';
  printColorsCount: 1 | 2 | 3;
  hasMetallicInk: boolean;
}

export interface QuoteBreakdown {
  hasTablePrice: boolean;
  baseUnitPrice: number;
  quantityTier: 'standard-under-500' | 'bulk-500-plus';
  tierAdjustmentPerBag: number;
  adjustedBagPrice: number;
  doubleSideAddon: number;
  extraColorsAddon: number;
  metallicAddon: number;
  finalUnitPrice: number;
  totalPrice: number;
  bulkSavingsTotal: number;
}

/**
 * حساب التسعيرة التقديرية للطلب بالجنيه المصري حسب قواعد Printify
 */
export function calculateBagQuote(input: QuoteCalculationInput): QuoteBreakdown {
  const row = BAG_PRICE_LIST.find((r) => r.size === input.size);
  const baseUnitPrice =
    input.shape === 'd-cut' ? row?.kelwaPrice ?? null : row?.loopPrice ?? null;

  if (baseUnitPrice === null) {
    return {
      hasTablePrice: false,
      baseUnitPrice: 0,
      quantityTier: 'standard-under-500',
      tierAdjustmentPerBag: 0,
      adjustedBagPrice: 0,
      doubleSideAddon: 0,
      extraColorsAddon: 0,
      metallicAddon: 0,
      finalUnitPrice: 0,
      totalPrice: 0,
      bulkSavingsTotal: 0,
    };
  }

  const qty = Math.max(50, Math.floor(input.quantity || 50));

  let quantityTier: QuoteBreakdown['quantityTier'] = 'standard-under-500';
  let tierAdjustmentPerBag = 0;
  let adjustedBagPrice = baseUnitPrice;

  if (qty < 100) {
    // زيادة 15% مدمجة تلقائياً في سعر الشنطة دون إظهار بند منفصل
    adjustedBagPrice = Math.round(baseUnitPrice * 1.15 * 100) / 100;
  } else if (qty >= 500) {
    quantityTier = 'bulk-500-plus';
    tierAdjustmentPerBag = -baseUnitPrice * 0.1;
    adjustedBagPrice = baseUnitPrice + tierAdjustmentPerBag;
  }
  const doubleSideAddon = input.printSides === 'وجهين' ? 0.5 : 0;
  const extraColorsAddon = Math.max(0, Math.min(2, input.printColorsCount - 1)) * 0.25;
  const metallicAddon = input.hasMetallicInk ? 0.5 : 0;

  const finalUnitPrice =
    adjustedBagPrice + doubleSideAddon + extraColorsAddon + metallicAddon;
  const totalPrice = finalUnitPrice * qty;
  const bulkSavingsTotal =
    quantityTier === 'bulk-500-plus' ? Math.abs(tierAdjustmentPerBag) * qty : 0;

  return {
    hasTablePrice: true,
    baseUnitPrice,
    quantityTier,
    tierAdjustmentPerBag,
    adjustedBagPrice,
    doubleSideAddon,
    extraColorsAddon,
    metallicAddon,
    finalUnitPrice,
    totalPrice,
    bulkSavingsTotal,
  };
}

export const BAG_COLOR_OPTIONS = [
  { id: 'white', label: 'أبيض', hex: '#FFFFFF', inkDefault: '#1C1B1A' },
  { id: 'black', label: 'أسود', hex: '#1C1B1A', inkDefault: '#FFFFFF' },
  { id: 'red', label: 'أحمر', hex: '#C62828', inkDefault: '#FFFFFF' },
  { id: 'beige', label: 'بيج', hex: '#E6DBC8', inkDefault: '#1C1B1A' },
  { id: 'pink', label: 'بينك', hex: '#F3B6C6', inkDefault: '#1C1B1A' },
  { id: 'fuchsia', label: 'فوشيا', hex: '#C81D77', inkDefault: '#FFFFFF' },
  { id: 'blue', label: 'أزرق', hex: '#1D4ED8', inkDefault: '#FFFFFF' },
  { id: 'navy', label: 'كحلي', hex: '#1E293B', inkDefault: '#FFFFFF' },
];

export interface PrintInkOption {
  id: string;
  label: string;
  hex: string;
  metallic?: 'gold' | 'silver';
}

export const PRINT_INK_OPTIONS: PrintInkOption[] = [
  { id: 'black', label: 'أسود', hex: '#1C1B1A' },
  { id: 'white', label: 'أبيض', hex: '#FFFFFF' },
  { id: 'gold', label: 'ذهبي ميتاليك', hex: '#D4AF37', metallic: 'gold' },
  { id: 'silver', label: 'فضي ميتاليك', hex: '#C0C5CE', metallic: 'silver' },
  { id: 'kraft', label: 'نحاسي / كرافت', hex: '#B4926B' },
  { id: 'red', label: 'أحمر', hex: '#C62828' },
  { id: 'burgundy', label: 'نبيتي', hex: '#7F1D1D' },
  { id: 'pink', label: 'بينك', hex: '#EC4899' },
  { id: 'fuchsia', label: 'فوشيا', hex: '#C81D77' },
  { id: 'orange', label: 'برتقالي', hex: '#EA580C' },
  { id: 'yellow', label: 'أصفر', hex: '#EAB308' },
  { id: 'green', label: 'أخضر', hex: '#15803D' },
  { id: 'olive', label: 'زيتوني', hex: '#4D7C0F' },
  { id: 'tiffany', label: 'تيفاني / فيروزي', hex: '#0D9488' },
  { id: 'sky', label: 'سماوي', hex: '#0284C7' },
  { id: 'blue', label: 'أزرق', hex: '#1D4ED8' },
  { id: 'navy', label: 'كحلي', hex: '#1E293B' },
  { id: 'purple', label: 'بنفسجي / موف', hex: '#7E22CE' },
  { id: 'brown', label: 'بني', hex: '#6D4C41' },
  { id: 'gray', label: 'رمادي', hex: '#6B7280' },
];

export const DEFAULT_BRAND_CONFIG: BrandConfig = {
  brandName: 'Printify',
  tagline: 'شنط قماش غير منسوج بيد داخلية (كلوة) ويد خارجية',
  logoPath: '/assets/aistudio/726978592_122351689862002589_1421184785950294649_n_69e37902.jpg',
  facebookUrl: 'https://www.facebook.com/printify10/',
  facebookHandle: 'facebook.com/printify10',
  whatsappNumberInternational: '201500866234',
  phones: [
    {
      id: 'phone-1',
      label: 'واتساب المبيعات والطلبات',
      number: '01500866234',
      isWhatsapp: true,
    },
    {
      id: 'phone-2',
      label: 'رقم الاتصال المباشر',
      number: '01033916972',
      isWhatsapp: false,
    },
  ],
  locationText: 'توصيل وشحن لجميع المحافظات',
  workingHours: 'السبت – الخميس · ١٠ صباحاً – ٨ مساءً',
  email: 'contact@printify-bags.com',
  products: [
    {
      id: 'prod-kelwa-standard',
      name: 'شنطة كلوة — يد داخلية (مقاس محلات)',
      englishSubtitle: 'Inner Handle Non-Woven Bag (D-Cut)',
      category: 'kelwa',
      categoryLabel: 'شنط كلوة (يد داخلية)',
      shape: 'd-cut',
      gsmRange: '65 جرام',
      moq: '٥٠ شنطة',
      sizes: ALL_BAG_SIZES,
      printMethod: 'سلك سكرين وجه واحد أو وجهين',
      description:
        'شنطة قماش غير منسوج بيد مقصوصة داخل جسم الشنطة (كلوة) بوزن 65 جرام، تبدأ أسعارها من 2.65 ج.م وتناسب محلات الملابس والأحذية والمستحضرات.',
      sampleBagColor: '#E6DBC8',
      sampleInkColor: '#1C1B1A',
      sampleBrandText: 'Printify',
      featuredLabel: 'تبدأ من 2.65 ج.م',
    },
    {
      id: 'prod-kelwa-light',
      name: 'شنطة كلوة — يد داخلية (صيدليات ومعارض)',
      englishSubtitle: 'Pharmacy & Exhibition Inner Handle Bag',
      category: 'kelwa',
      categoryLabel: 'شنط كلوة (يد داخلية)',
      shape: 'd-cut',
      gsmRange: '65 جرام',
      moq: '٥٠ شنطة',
      sizes: ALL_BAG_SIZES,
      printMethod: 'طباعة واضحة حتى 3 ألوان',
      description:
        'مناسبة للصيدليات والمعامل ومحلات الإكسسوارات والهدايا والمعارض، بخامة موحدة 65 جرام صديقة للبيئة ومقبض داخلي مريح.',
      sampleBagColor: '#FFFFFF',
      sampleInkColor: '#1D4ED8',
      sampleBrandText: 'Printify',
    },
    {
      id: 'prod-kelwa-heavy',
      name: 'شنطة كلوة — يد داخلية (مقاسات كبيرة)',
      englishSubtitle: 'Large Inner Handle Non-Woven Bag',
      category: 'kelwa',
      categoryLabel: 'شنط كلوة (يد داخلية)',
      shape: 'd-cut',
      gsmRange: '65 جرام',
      moq: '٥٠ شنطة',
      sizes: ALL_BAG_SIZES,
      printMethod: 'سلك سكرين حتى 3 ألوان + ذهبي وفضي',
      description:
        'شنطة كلوة بمقاسات واسعة حتى 60 × 60 سم ووزن 65 جرام، متوفرة بجميع الألوان الثمانية وإمكانية الطباعة بالذهبي والفضي.',
      sampleBagColor: '#1C1B1A',
      sampleInkColor: '#D4AF37',
      sampleBrandText: 'Printify',
    },
    {
      id: 'prod-loop-medium',
      name: 'شنطة يد خارجية (تناسق ألوان مخصص)',
      englishSubtitle: 'Outer Loop Handle Non-Woven Bag',
      category: 'loop',
      categoryLabel: 'شنط يد خارجية',
      shape: 'loop-tote',
      gsmRange: '65 جرام',
      moq: '٥٠ شنطة',
      sizes: BAG_PRICE_LIST.filter((r) => r.loopPrice !== null).map((r) => r.size),
      printMethod: 'سلك سكرين عالي الدقة',
      description:
        'شنطة بمقبض خارجي مثبت بإحكام بوزن 65 جرام تبدأ من مقاس 30 × 30 سم (4.25 ج.م) مع إمكانية اختيار لون اليد مختلفاً عن لون الشنطة.',
      sampleBagColor: '#FFFFFF',
      sampleHandleColor: '#C81D77',
      sampleInkColor: '#1C1B1A',
      sampleBrandText: 'Printify',
      featuredLabel: 'تبدأ من 4.25 ج.م',
    },
    {
      id: 'prod-loop-large',
      name: 'شنطة يد خارجية — مقاس كبير',
      englishSubtitle: 'Large Outer Loop Handle Tote',
      category: 'loop',
      categoryLabel: 'شنط يد خارجية',
      shape: 'loop-tote',
      gsmRange: '65 جرام',
      moq: '٥٠ شنطة',
      sizes: BAG_PRICE_LIST.filter((r) => r.loopPrice !== null).map((r) => r.size),
      printMethod: 'طباعة وجه واحد أو وجهين',
      description:
        'مصممة للمقاسات الكبيرة حتى 60 × 60 سم بوزن موحد 65 جرام مع حرية تنسيق لون اليد الخارجية من نفس لون الشنطة أو بلون مغاير.',
      sampleBagColor: '#1C1B1A',
      sampleHandleColor: '#FFFFFF',
      sampleInkColor: '#FFFFFF',
      sampleBrandText: 'Printify',
    },
    {
      id: 'prod-loop-promo',
      name: 'شنطة يد خارجية للبراندات والهدايا',
      englishSubtitle: 'Brand & Boutique Loop Handle Bag',
      category: 'loop',
      categoryLabel: 'شنط يد خارجية',
      shape: 'loop-tote',
      gsmRange: '65 جرام',
      moq: '٥٠ شنطة',
      sizes: BAG_PRICE_LIST.filter((r) => r.loopPrice !== null).map((r) => r.size),
      printMethod: 'طباعة لوجو وشعارات الشركات',
      description:
        'مثالية للمحلات والمناسبات والهدايا التسويقية بيد خارجية مريحة ومساحة طباعة واضحة وتناسق أنيق بين جسم الشنطة واليد.',
      sampleBagColor: '#1D4ED8',
      sampleHandleColor: '#FFFFFF',
      sampleInkColor: '#FFFFFF',
      sampleBrandText: 'Printify',
    },
  ],
};
