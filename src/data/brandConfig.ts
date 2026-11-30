/**
 * ملف إعدادات براند Printify المركزي
 * --------------------------------------------------
 * يمكنك تعديل أرقام التواصل، رابط الواتساب، صفحة الفيسبوك،
 * وموديلات الشنط (الكلوة / اليد الخارجية) والألوان من هذا الملف مباشرة
 * أو من خلال لوحة التعديل داخل الموقع.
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

export const STORAGE_KEY = 'printify_brand_config_v7';

export const ALL_BAG_SIZES = [
  '16 × 22 سم',
  '20 × 25 سم',
  '20 × 30 سم',
  '25 × 30 سم',
  '30 × 30 سم',
  '35 × 30 سم',
  '35 × 35 سم',
  '30 × 40 سم',
  '35 × 40 سم',
  '40 × 40 سم',
  '40 × 45 سم',
  '45 × 45 سم',
  '40 × 50 سم',
  '45 × 50 سم',
  '50 × 50 سم',
  '50 × 55 سم',
  '50 × 60 سم',
  '60 × 60 سم',
];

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
        'شنطة قماش غير منسوج بيد مقصوصة داخل جسم الشنطة (كلوة) بوزن 65 جرام، عملية وأنيقة لمحلات الملابس والأحذية والمستحضرات مع ثبات عالٍ للطباعة.',
      sampleBagColor: '#E6DBC8',
      sampleInkColor: '#1C1B1A',
      sampleBrandText: 'Printify',
      featuredLabel: 'الأكثر طلباً',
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
      printMethod: 'طباعة واضحة بلون أو لونين',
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
      printMethod: 'سلك سكرين متعدد الألوان',
      description:
        'شنطة كلوة بمقاسات واسعة ووزن 65 جرام، متوفرة بجميع الألوان (أبيض، أسود، أحمر، بيج، بينك، فوشيا، أزرق، كحلي).',
      sampleBagColor: '#1C1B1A',
      sampleInkColor: '#B4926B',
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
      sizes: ALL_BAG_SIZES,
      printMethod: 'سلك سكرين عالي الدقة',
      description:
        'شنطة بمقبض خارجي مثبت بإحكام بوزن 65 جرام مع إمكانية اختيار لون اليد مختلفاً عن لون الشنطة (مثل شنطة بيضاء بيد فوشيا أو سوداء بيد أبيض).',
      sampleBagColor: '#FFFFFF',
      sampleHandleColor: '#C81D77',
      sampleInkColor: '#1C1B1A',
      sampleBrandText: 'Printify',
      featuredLabel: 'تخصيص لون اليد',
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
      sizes: ALL_BAG_SIZES,
      printMethod: 'طباعة وجه واحد أو وجهين',
      description:
        'مصممة للمقاسات الكبيرة بوزن موحد 65 جرام مع حرية تنسيق لون اليد الخارجية من نفس لون الشنطة أو بلون مغاير حسب ذوق البراند.',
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
      sizes: ALL_BAG_SIZES,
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
