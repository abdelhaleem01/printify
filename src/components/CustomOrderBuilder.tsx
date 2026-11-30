import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  FileSpreadsheet,
  ImagePlus,
  MessageCircle,
  Send,
  Tag,
  Trash2,
} from 'lucide-react';
import {
  ALL_BAG_SIZES,
  BAG_COLOR_OPTIONS,
  BAG_PRICE_LIST,
  BagProduct,
  BrandConfig,
  PRINT_INK_OPTIONS,
  calculateBagQuote,
} from '../data/brandConfig';
import { BagVisual } from './BagVisual';
import { PriceListModal } from './PriceListModal';

interface CustomOrderBuilderProps {
  config: BrandConfig;
  selectedProduct: BagProduct;
  onSelectProduct: (product: BagProduct) => void;
}

const UNIFIED_GSM = '65 جرام';
const QUANTITY_PRESETS = ['50', '100', '250', '500', '600', '1000'];

export const CustomOrderBuilder: React.FC<CustomOrderBuilderProps> = ({
  config,
  selectedProduct,
  onSelectProduct,
}) => {
  const isLoopBag = selectedProduct.shape === 'loop-tote';

  const availableSizes = isLoopBag
    ? BAG_PRICE_LIST.filter((r) => r.loopPrice !== null).map((r) => r.size)
    : ALL_BAG_SIZES;

  const [size, setSize] = useState(availableSizes[0] || '30 × 40 سم');
  const gsm = UNIFIED_GSM;
  const [bagColor, setBagColor] = useState(selectedProduct.sampleBagColor);
  const [handleColor, setHandleColor] = useState(
    selectedProduct.sampleHandleColor || selectedProduct.sampleBagColor
  );
  const [inkColor, setInkColor] = useState(selectedProduct.sampleInkColor);
  const [hasMetallicExtra, setHasMetallicExtra] = useState(false);
  const [previewText, setPreviewText] = useState('Your Brand');
  const [uploadedLogoUrl, setUploadedLogoUrl] = useState<string | null>(null);
  const [uploadedLogoName, setUploadedLogoName] = useState<string>('');
  const [logoError, setLogoError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [printSides, setPrintSides] = useState<'وجه واحد' | 'وجهين'>('وجه واحد');
  const [printColorsCount, setPrintColorsCount] = useState<1 | 2 | 3>(1);
  const [quantity, setQuantity] = useState('100');

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedOrderId, setSubmittedOrderId] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [isPriceTableOpen, setIsPriceTableOpen] = useState(false);

  useEffect(() => {
    const validSizes =
      selectedProduct.shape === 'loop-tote'
        ? BAG_PRICE_LIST.filter((r) => r.loopPrice !== null).map((r) => r.size)
        : ALL_BAG_SIZES;

    setSize((prev) => (validSizes.includes(prev) ? prev : validSizes[0] || '30 × 30 سم'));
    setBagColor(selectedProduct.sampleBagColor);
    setHandleColor(
      selectedProduct.sampleHandleColor || selectedProduct.sampleBagColor
    );
    setInkColor(selectedProduct.sampleInkColor);
  }, [selectedProduct]);

  const isPrimaryMetallic =
    inkColor.toUpperCase() === '#D4AF37' || inkColor.toUpperCase() === '#C0C5CE';
  const hasMetallicInk = isPrimaryMetallic || hasMetallicExtra;

  const numericQty = Math.max(50, Math.floor(Number(quantity) || 50));

  const quote = calculateBagQuote({
    shape: selectedProduct.shape,
    size,
    quantity: numericQty,
    printSides,
    printColorsCount,
    hasMetallicInk,
  });

  const selectedColorLabel =
    BAG_COLOR_OPTIONS.find((c) => c.hex === bagColor)?.label || 'مخصص';
  const selectedHandleLabel =
    BAG_COLOR_OPTIONS.find((c) => c.hex === handleColor)?.label || 'نفس لون الشنطة';
  const selectedInkLabel =
    PRINT_INK_OPTIONS.find((c) => c.hex.toUpperCase() === inkColor.toUpperCase())
      ?.label || `لون مخصص (${inkColor.toUpperCase()})`;

  const printColorsLabel =
    printColorsCount === 1
      ? 'لون واحد'
      : printColorsCount === 2
      ? 'لونين'
      : '٣ ألوان (الحد الأقصى)';

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLogoError('');
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setLogoError('من فضلك اختر ملف صورة صحيح (PNG / JPG / SVG).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setLogoError('حجم الصورة يجب ألا يتجاوز 5 ميجابايت.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedLogoUrl(reader.result);
        setUploadedLogoName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveLogo = () => {
    setUploadedLogoUrl(null);
    setUploadedLogoName('');
    setLogoError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const buildOrderMessage = (orderId?: string) => {
    const tierNote =
      quote.quantityTier === 'bulk-over-500'
        ? 'عرض الكميات فوق 500 (-10%)'
        : quote.quantityTier === 'under-100'
        ? 'كمية أقل من 100 (+15%)'
        : 'سعر الجدول القياسي (100 - 500)';

    const lines = [
      `مرحباً ${config.brandName}، أرغب في طلب تصنيع / تسعير:`,
      orderId ? `رقم المرجع: ${orderId}` : null,
      `• الموديل: ${selectedProduct.name}`,
      `• المقاس: ${size}`,
      `• وزن القماش: ${gsm}`,
      `• لون الشنطة: ${selectedColorLabel}`,
      isLoopBag
        ? `• لون اليد الخارجية: ${
            handleColor === bagColor
              ? `${selectedHandleLabel} (نفس لون الشنطة)`
              : selectedHandleLabel
          }`
        : null,
      `• لون الطباعة: ${selectedInkLabel}${
        hasMetallicInk && !isPrimaryMetallic ? ' + لون ذهبي/فضي' : ''
      } (${printColorsLabel} - ${printSides})`,
      `• الكمية المطلوبة: ${numericQty} شنطة`,
      quote.hasTablePrice
        ? `• التسعيرة التقديرية: ${quote.finalUnitPrice.toFixed(2)} ج.م/شنطة (${tierNote}) — الإجمالي: ${quote.totalPrice.toFixed(2)} ج.م`
        : '• التسعيرة: مقاس خاص يُحدد عند التواصل',
      uploadedLogoName
        ? `• اللوجو: تم إرفاق صورة اللوجو (${uploadedLogoName}) — سأرسلها لكم الآن بالمحادثة`
        : previewText.trim()
        ? `• اسم البراند للطباعة: ${previewText.trim()}`
        : null,
      customerName.trim() ? `• الاسم: ${customerName.trim()}` : null,
      customerPhone.trim() ? `• رقم الهاتف: ${customerPhone.trim()}` : null,
      customerAddress.trim() ? `• العنوان: ${customerAddress.trim()}` : null,
      notes.trim() ? `• ملاحظات إضافية: ${notes.trim()}` : null,
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handleWhatsappOrder = () => {
    setFormError('');
    const message = buildOrderMessage(submittedOrderId || undefined);
    const url = `https://wa.me/${config.whatsappNumberInternational}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(quantity) < 50 || Number.isNaN(Number(quantity))) {
      setFormError('أقل كمية متاحة للطلب هي ٥٠ شنطة.');
      return;
    }
    if (!customerName.trim()) {
      setFormError('من فضلك أدخل اسمك أو اسم المحل / الشركة.');
      return;
    }
    const cleanPhone = customerPhone.replace(/\s+/g, '');
    if (cleanPhone.length < 8) {
      setFormError('من فضلك أدخل رقم هاتف أو واتساب صحيح للتواصل.');
      return;
    }
    if (!customerAddress.trim()) {
      setFormError('من فضلك أدخل العنوان للتوصيل.');
      return;
    }

    setFormError('');
    const newOrderId = `PR-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedOrderId(newOrderId);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderMessage(submittedOrderId || undefined));
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section id="custom-order" className="py-16 lg:py-24 border-b border-[#E4DDD3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* رأس القسم + زر جدول الأسعار */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#8A6B46] mb-2">
              حاسبة التسعير الفورية والطلب المخصص
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold text-[#1C1B1A] mb-3"
              style={{ textWrap: 'balance' }}
            >
              احسب تسعيرة طلبك وارفع شعارك وأرسله عبر واتساب
            </h2>
            <p className="text-base text-[#5C564E] leading-relaxed">
              تُحسب الأسعار تلقائياً بالجنيه المصري حسب المقاس والكمية وإضافات الطباعة مع
              معاينة حية لشكل الشنطة وشعارك.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsPriceTableOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#1C1B1A] bg-[#FAF8F4] hover:bg-[#EAE4DA] border border-[#D4C9B8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-[#8A6B46]" />
            <span>عرض جدول الأسعار الرسمي</span>
          </button>
        </div>

        {/* شريط عرض الكميات الكبيرة فوق 500 شنطة */}
        <div className="mb-8 p-4 sm:p-5 bg-[#1C1B1A] text-[#FAF8F4] rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <Tag className="w-5 h-5 text-[#B4926B] shrink-0 mt-0.5 sm:mt-0" />
            <div>
              <p className="font-display text-base font-bold text-[#FAF8F4]">
                عرض الكميات التجارية: خصم فوري 10% للطلبات أعلى من 500 شنطة
              </p>
              <p className="text-xs sm:text-sm text-[#D4CCC0]">
                أسعار الجدول تسري من 100 حتى 500 شنطة · أقل من 100 شنطة (+15%) · أكثر من 500 شنطة (-10%).
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setQuantity('600')}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#1C1B1A] bg-[#B4926B] hover:bg-[#C6A57E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            جرّب عرض 600 شنطة (-10%)
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* نموذج التخصيص والطلب */}
          <form
            onSubmit={handleSubmitForm}
            className="lg:col-span-7 bg-[#FAF8F4] border border-[#E4DDD3] rounded-2xl p-6 sm:p-8 space-y-6"
          >
            {/* 1. اختيار الموديل والمقاس */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="order-product"
                  className="block text-sm font-semibold text-[#1C1B1A] mb-2"
                >
                  نوع وموديل الشنطة
                </label>
                <select
                  id="order-product"
                  value={selectedProduct.id}
                  onChange={(e) => {
                    const found = config.products.find((p) => p.id === e.target.value);
                    if (found) onSelectProduct(found);
                  }}
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#D9D0C3] rounded-lg text-[#1C1B1A] focus:outline-none focus:border-[#8A6B46]"
                >
                  {config.products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="order-size"
                  className="block text-sm font-semibold text-[#1C1B1A] mb-2"
                >
                  المقاس المطلوب {isLoopBag && '(يد خارجية تبدأ من 30×30)'}
                </label>
                <select
                  id="order-size"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#D9D0C3] rounded-lg text-[#1C1B1A] focus:outline-none focus:border-[#8A6B46]"
                >
                  {availableSizes.map((s) => {
                    const priceRow = BAG_PRICE_LIST.find((r) => r.size === s);
                    const p = isLoopBag ? priceRow?.loopPrice : priceRow?.kelwaPrice;
                    return (
                      <option key={s} value={s}>
                        {s} {p !== null && p !== undefined ? `— ${p.toFixed(2)} ج.م` : '— تسعير خاص'}
                      </option>
                    );
                  })}
                  <option value="مقاس خاص حسب الطلب">مقاس خاص حسب الطلب</option>
                </select>
              </div>
            </div>

            {/* 2. لون الشنطة + لون اليد (للشنط الخارجية) + لون الطباعة */}
            <div className="space-y-5 pt-2 border-t border-[#E4DDD3]">
              {/* لون الشنطة المتوفر (8 ألوان) */}
              <div>
                <span className="block text-sm font-semibold text-[#1C1B1A] mb-2.5">
                  لون الشنطة ({selectedColorLabel})
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {BAG_COLOR_OPTIONS.map((color) => {
                    const active = bagColor === color.hex;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        title={color.label}
                        aria-label={`لون الشنطة ${color.label}`}
                        onClick={() => {
                          setBagColor(color.hex);
                          setInkColor(color.inkDefault);
                        }}
                        className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                          active
                            ? 'ring-2 ring-[#8A6B46] border-[#1C1B1A] bg-white text-[#1C1B1A]'
                            : 'border-[#D4C9B8] bg-white/70 text-[#5C564E] hover:text-[#1C1B1A]'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-sm border border-[#1C1B1A]/20 shrink-0"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* لون اليد الخارجية (يظهر فقط لشنط اليد الخارجية) */}
              {isLoopBag && (
                <div className="pt-4 border-t border-[#E4DDD3]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="text-sm font-semibold text-[#1C1B1A]">
                      لون اليد الخارجية ({selectedHandleLabel})
                    </span>
                    <button
                      type="button"
                      onClick={() => setHandleColor(bagColor)}
                      className={`px-3 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                        handleColor === bagColor
                          ? 'bg-[#1C1B1A] text-[#FAF8F4] border-[#1C1B1A]'
                          : 'bg-white text-[#5C564E] border-[#D4C9B8] hover:text-[#1C1B1A]'
                      }`}
                    >
                      نفس لون الشنطة
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {BAG_COLOR_OPTIONS.map((color) => {
                      const active = handleColor === color.hex;
                      return (
                        <button
                          key={`handle-${color.id}`}
                          type="button"
                          title={color.label}
                          aria-label={`لون اليد ${color.label}`}
                          onClick={() => setHandleColor(color.hex)}
                          className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                            active
                              ? 'ring-2 ring-[#8A6B46] border-[#1C1B1A] bg-white text-[#1C1B1A]'
                              : 'border-[#D4C9B8] bg-white/70 text-[#5C564E] hover:text-[#1C1B1A]'
                          }`}
                        >
                          <span
                            className="w-4 h-4 rounded-sm border border-[#1C1B1A]/20 shrink-0"
                            style={{ backgroundColor: color.hex }}
                          />
                          <span>{color.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* لون الطباعة (جميع الألوان + الذهبي والفضي + اختيار حر لأي درجة لون) */}
              <div className="pt-4 border-t border-[#E4DDD3]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span className="text-sm font-semibold text-[#1C1B1A]">
                    لون الطباعة ({selectedInkLabel})
                  </span>
                  <span className="text-xs text-[#8A6B46] font-medium">
                    الذهبي والفضي (+0.50 ج.م على الشنطة)
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {PRINT_INK_OPTIONS.map((ink) => {
                    const active = inkColor.toUpperCase() === ink.hex.toUpperCase();
                    const backgroundStyle =
                      ink.metallic === 'gold'
                        ? 'linear-gradient(135deg, #F7E7A9 0%, #D4AF37 50%, #9A7421 100%)'
                        : ink.metallic === 'silver'
                        ? 'linear-gradient(135deg, #F8FAFC 0%, #C0C5CE 50%, #7C8594 100%)'
                        : ink.hex;
                    const isLightInk =
                      ink.hex.toUpperCase() === '#FFFFFF' ||
                      ink.hex.toUpperCase() === '#EAB308' ||
                      ink.metallic === 'gold' ||
                      ink.metallic === 'silver';

                    return (
                      <button
                        key={ink.id}
                        type="button"
                        title={ink.label}
                        aria-label={`لون الطباعة ${ink.label}`}
                        onClick={() => setInkColor(ink.hex)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                          active
                            ? 'ring-2 ring-[#8A6B46] border-[#1C1B1A] bg-white text-[#1C1B1A]'
                            : 'border-[#D4C9B8] bg-white/70 text-[#5C564E] hover:text-[#1C1B1A]'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-sm border border-[#1C1B1A]/20 shrink-0 flex items-center justify-center"
                          style={{ background: backgroundStyle }}
                        >
                          {active && (
                            <Check
                              className="w-3 h-3"
                              style={{ color: isLightInk ? '#1C1B1A' : '#FFFFFF' }}
                            />
                          )}
                        </span>
                        <span>{ink.label}</span>
                      </button>
                    );
                  })}

                  {/* منتقي أي درجة لون في العالم */}
                  <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-dashed border-[#8A6B46] bg-[#FAF8F4] hover:bg-white text-xs font-medium text-[#1C1B1A] cursor-pointer">
                    <input
                      type="color"
                      value={inkColor}
                      onChange={(e) => setInkColor(e.target.value.toUpperCase())}
                      aria-label="اختيار أي درجة لون مخصصة للطباعة"
                      className="w-4 h-4 p-0 border-0 bg-transparent cursor-pointer"
                    />
                    <span>أي درجة لون أخرى</span>
                  </label>
                </div>

                {printColorsCount > 1 && !isPrimaryMetallic && (
                  <label className="mt-3 inline-flex items-center gap-2 text-xs text-[#1C1B1A] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasMetallicExtra}
                      onChange={(e) => setHasMetallicExtra(e.target.checked)}
                      className="w-4 h-4 accent-[#8A6B46] rounded cursor-pointer"
                    />
                    <span>تضمين لون ذهبي أو فضي ضمن ألوان اللوجو (+0.50 ج.م)</span>
                  </label>
                )}
              </div>
            </div>

            {/* 3. الوزن وأوجه الطباعة وعدد الألوان */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2 border-t border-[#E4DDD3]">
              <div>
                <span className="block text-sm font-semibold text-[#1C1B1A] mb-2">
                  وزن القماش (GSM)
                </span>
                <div className="w-full h-11 px-3 flex items-center text-sm bg-[#EFEAE2] border border-[#D9D0C3] rounded-lg text-[#1C1B1A] font-semibold tabular-nums">
                  65 جرام (موحد)
                </div>
              </div>

              <div>
                <label
                  htmlFor="order-sides"
                  className="block text-sm font-semibold text-[#1C1B1A] mb-2"
                >
                  أوجه الطباعة
                </label>
                <select
                  id="order-sides"
                  value={printSides}
                  onChange={(e) =>
                    setPrintSides(e.target.value as 'وجه واحد' | 'وجهين')
                  }
                  className="w-full h-11 px-3 text-sm bg-white border border-[#D9D0C3] rounded-lg text-[#1C1B1A] focus:outline-none focus:border-[#8A6B46]"
                >
                  <option value="وجه واحد">وجه واحد (بدون زيادة)</option>
                  <option value="وجهين">وجهين (+0.50 ج.م)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="order-colors-count"
                  className="block text-sm font-semibold text-[#1C1B1A] mb-2"
                >
                  عدد ألوان الطباعة (أقصى 3)
                </label>
                <select
                  id="order-colors-count"
                  value={printColorsCount}
                  onChange={(e) => setPrintColorsCount(Number(e.target.value) as 1 | 2 | 3)}
                  className="w-full h-11 px-3 text-sm bg-white border border-[#D9D0C3] rounded-lg text-[#1C1B1A] focus:outline-none focus:border-[#8A6B46]"
                >
                  <option value={1}>لون واحد (أساسي)</option>
                  <option value={2}>لونين (+0.25 ج.م)</option>
                  <option value={3}>٣ ألوان — الحد الأقصى (+0.50 ج.م)</option>
                </select>
              </div>
            </div>

            {/* 4. الكمية + رفع صورة اللوجو أو كتابة الاسم */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#E4DDD3]">
              <div>
                <label
                  htmlFor="order-quantity"
                  className="block text-sm font-semibold text-[#1C1B1A] mb-2"
                >
                  الكمية المطلوبة (بالشنطة)
                </label>
                <div className="flex flex-wrap items-center gap-1.5 mb-2">
                  {QUANTITY_PRESETS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setQuantity(q)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md border tabular-nums transition-colors cursor-pointer ${
                        quantity === q
                          ? 'bg-[#1C1B1A] text-[#FAF8F4] border-[#1C1B1A]'
                          : 'bg-white text-[#5C564E] border-[#D9D0C3] hover:text-[#1C1B1A]'
                      }`}
                    >
                      {q}
                      {Number(q) > 500 ? ' (-10%)' : ''}
                    </button>
                  ))}
                </div>
                <input
                  id="order-quantity"
                  type="number"
                  min={50}
                  step={10}
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#D9D0C3] rounded-lg text-[#1C1B1A] tabular-nums focus:outline-none focus:border-[#8A6B46]"
                />
                <p className="text-xs text-[#5C564E] mt-1.5">
                  {numericQty < 100
                    ? 'كمية أقل من 100: يُضاف 15% على سعر الشنطة الأساسي.'
                    : numericQty > 500
                    ? 'تم تفعيل عرض الكميات فوق 500 شنطة: خصم 10%!'
                    : 'سعر الجدول القياسي (100 – 500 شنطة).'}
                </p>
              </div>

              <div>
                <label
                  htmlFor="order-brand-preview"
                  className="block text-sm font-semibold text-[#1C1B1A] mb-2"
                >
                  اسم براندك للمعاينة على الشنطة
                </label>
                <input
                  id="order-brand-preview"
                  type="text"
                  maxLength={14}
                  value={previewText}
                  onChange={(e) => setPreviewText(e.target.value)}
                  placeholder="مثال: Printify"
                  disabled={Boolean(uploadedLogoUrl)}
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#D9D0C3] rounded-lg text-[#1C1B1A] disabled:bg-[#EFEAE2] disabled:text-[#5C564E] focus:outline-none focus:border-[#8A6B46]"
                />
                <p className="text-xs text-[#5C564E] mt-1.5">
                  {uploadedLogoUrl
                    ? 'يتم الآن عرض اللوجو المرفوع على الشنطة بدلاً من النص.'
                    : 'أو ارفع صورة اللوجو الخاص بك في القسم بالأسفل.'}
                </p>
              </div>
            </div>

            {/* 5. بيانات العميل + رفع صورة اللوجو */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#E4DDD3]">
              {/* رفع صورة اللوجو الخاص بالعميل */}
              <div className="sm:col-span-2">
                <span className="block text-sm font-semibold text-[#1C1B1A] mb-2">
                  رفع صورة اللوجو الخاص بك (اختياري)
                </span>
                <div className="flex flex-wrap items-center gap-4 p-4 bg-white border border-dashed border-[#CBBFA9] rounded-xl">
                  <input
                    ref={fileInputRef}
                    id="customer-logo-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="customer-logo-upload"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FAF8F4] bg-[#1C1B1A] hover:bg-[#33302D] rounded-lg transition-colors cursor-pointer"
                  >
                    <ImagePlus className="w-4 h-4 text-[#B4926B]" />
                    <span>{uploadedLogoUrl ? 'تغيير صورة اللوجو' : 'اختر صورة اللوجو'}</span>
                  </label>

                  {uploadedLogoUrl ? (
                    <div className="flex items-center gap-3 flex-1 min-w-[200px]">
                      <img
                        src={uploadedLogoUrl}
                        alt="معاينة لوجو العميل"
                        className="w-11 h-11 object-contain rounded-md border border-[#E4DDD3] bg-[#FAF8F4] p-1"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-[#1C1B1A] truncate">
                          {uploadedLogoName}
                        </p>
                        <p className="text-xs text-[#8A6B46]">
                          تم وضع اللوجو في المعاينة الجانبية
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleRemoveLogo}
                        aria-label="إزالة اللوجو المرفوع"
                        className="p-2 text-[#5C564E] hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <p className="text-xs text-[#5C564E]">
                      ارفع صورة الشعار (PNG / JPG / SVG) لمعاينته مباشرة على الشنطة قبل الإرسال.
                    </p>
                  )}
                </div>
                {logoError && (
                  <p className="text-xs text-red-700 mt-1.5">{logoError}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="customer-name"
                  className="block text-sm font-semibold text-[#1C1B1A] mb-2"
                >
                  الاسم أو اسم النشاط التجاري
                </label>
                <input
                  id="customer-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="مثال: محلات النور / أحمد محمد"
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#D9D0C3] rounded-lg text-[#1C1B1A] focus:outline-none focus:border-[#8A6B46]"
                />
              </div>

              <div>
                <label
                  htmlFor="customer-phone"
                  className="block text-sm font-semibold text-[#1C1B1A] mb-2"
                >
                  رقم التليفون / الواتساب
                </label>
                <input
                  id="customer-phone"
                  type="tel"
                  dir="ltr"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="01500866234"
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#D9D0C3] rounded-lg text-[#1C1B1A] text-right tabular-nums focus:outline-none focus:border-[#8A6B46]"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="customer-address"
                  className="block text-sm font-semibold text-[#1C1B1A] mb-2"
                >
                  العنوان بالتفصيل
                </label>
                <input
                  id="customer-address"
                  type="text"
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="المحافظة — المنطقة — اسم الشارع / علامة مميزة"
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#D9D0C3] rounded-lg text-[#1C1B1A] focus:outline-none focus:border-[#8A6B46]"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="customer-notes"
                  className="block text-sm font-semibold text-[#1C1B1A] mb-2"
                >
                  ملاحظات إضافية (اختياري)
                </label>
                <textarea
                  id="customer-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="اكتب أي تفاصيل أخرى خاصة بالطلب أو موعد التسليم..."
                  className="w-full p-3.5 text-sm bg-white border border-[#D9D0C3] rounded-lg text-[#1C1B1A] focus:outline-none focus:border-[#8A6B46]"
                />
              </div>
            </div>

            {formError && (
              <p
                role="alert"
                className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5"
              >
                {formError}
              </p>
            )}

            {submittedOrderId && (
              <div className="p-4 bg-[#EFEAE2] border border-[#B4926B] rounded-xl space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-[#1C1B1A]">
                    تم تجهيز تسعيرة الطلب بنجاح — مرجع #{submittedOrderId}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-[#D9D0C3] rounded-md text-[#1C1B1A] cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedSummary ? 'تم النسخ' : 'نسخ التفاصيل'}</span>
                  </button>
                </div>
                <p className="text-xs text-[#5C564E]">
                  اضغط على زر واتساب بالأسفل لإرسال تفاصيل التسعيرة وملف اللوجو مباشرة لتأكيد التنفيذ.
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleWhatsappOrder}
                className="flex-1 min-w-[220px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#FAF8F4] bg-[#1C1B1A] hover:bg-[#33302D] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#B4926B]" />
                <span>أرسل التسعيرة والطلب على واتساب</span>
              </button>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#1C1B1A] bg-[#EAE4DA] hover:bg-[#DDD3C3] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#8A6B46]" />
                <span>تأكيد الطلب بالموقع</span>
              </button>
            </div>
          </form>

          {/* عمود المعاينة الحية + ملخص التسعيرة */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#FAF8F4] border border-[#E4DDD3] rounded-2xl overflow-hidden">
            <div className="bg-[#EFEAE2] p-8 flex items-center justify-center aspect-[4/3] border-b border-[#E4DDD3]">
              <BagVisual
                shape={selectedProduct.shape}
                bagColor={bagColor}
                inkColor={inkColor}
                handleColor={isLoopBag ? handleColor : undefined}
                brandText={previewText || 'Printify'}
                uploadedLogoUrl={uploadedLogoUrl}
                className="max-w-[260px]"
              />
            </div>

            <div className="p-6 space-y-5">
              {/* بطاقة التسعيرة الفورية */}
              {quote.hasTablePrice ? (
                <div className="bg-[#EFEAE2] border border-[#D4C9B8] rounded-xl p-4 space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-[#8A6B46]">
                      التسعيرة التقديرية للطلب
                    </span>
                    <span className="text-xs text-[#5C564E] tabular-nums">
                      {numericQty} شنطة × {quote.finalUnitPrice.toFixed(2)} ج.م
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-2xl font-bold text-[#1C1B1A] tabular-nums">
                      {quote.totalPrice.toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}{' '}
                      ج.م
                    </span>
                    <span className="text-sm font-semibold text-[#8A6B46] tabular-nums">
                      ({quote.finalUnitPrice.toFixed(2)} ج.م / للشنطة)
                    </span>
                  </div>

                  {/* تفصيل السعر خطوة بخطوة */}
                  <dl className="pt-2.5 border-t border-[#D4C9B8] space-y-1.5 text-xs text-[#5C564E]">
                    <div className="flex justify-between gap-2">
                      <dt>سعر الجدول الأساسي (100–500)</dt>
                      <dd className="tabular-nums text-[#1C1B1A]">
                        {quote.baseUnitPrice.toFixed(2)} ج.م
                      </dd>
                    </div>

                    {quote.quantityTier === 'under-100' && (
                      <div className="flex justify-between gap-2 text-amber-800">
                        <dt>زيادة كمية أقل من 100 شنطة (+15%)</dt>
                        <dd className="tabular-nums font-medium">
                          +{quote.tierAdjustmentPerBag.toFixed(2)} ج.م
                        </dd>
                      </div>
                    )}

                    {quote.quantityTier === 'bulk-over-500' && (
                      <div className="flex justify-between gap-2 text-emerald-800 font-semibold">
                        <dt>عرض الكميات فوق 500 شنطة (خصم 10%)</dt>
                        <dd className="tabular-nums">
                          {quote.tierAdjustmentPerBag.toFixed(2)} ج.م (وفّرت{' '}
                          {quote.bulkSavingsTotal.toFixed(0)} ج.م)
                        </dd>
                      </div>
                    )}

                    {quote.doubleSideAddon > 0 && (
                      <div className="flex justify-between gap-2">
                        <dt>طباعة وجهين</dt>
                        <dd className="tabular-nums text-[#1C1B1A]">+0.50 ج.م</dd>
                      </div>
                    )}

                    {quote.extraColorsAddon > 0 && (
                      <div className="flex justify-between gap-2">
                        <dt>ألوان طباعة إضافية ({printColorsCount - 1})</dt>
                        <dd className="tabular-nums text-[#1C1B1A]">
                          +{quote.extraColorsAddon.toFixed(2)} ج.م
                        </dd>
                      </div>
                    )}

                    {quote.metallicAddon > 0 && (
                      <div className="flex justify-between gap-2">
                        <dt>طباعة لون ذهبي / فضي ميتاليك</dt>
                        <dd className="tabular-nums text-[#1C1B1A]">+0.50 ج.م</dd>
                      </div>
                    )}
                  </dl>
                </div>
              ) : (
                <div className="bg-[#EFEAE2] border border-[#D4C9B8] rounded-xl p-4 text-xs sm:text-sm text-[#1C1B1A]">
                  هذا المقاس تسعيره خاص — أرسل المواصفات على واتساب وسنوافيك بالسعر فوراً.
                </div>
              )}

              {/* ملخص المواصفات المختارة */}
              <dl className="space-y-2.5 text-sm border-t border-[#E4DDD3] pt-4">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#5C564E]">الموديل والمقاس</dt>
                  <dd className="font-medium text-[#1C1B1A] tabular-nums text-left">
                    {size}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#5C564E]">لون الشنطة</dt>
                  <dd className="font-medium text-[#1C1B1A]">{selectedColorLabel}</dd>
                </div>
                {isLoopBag && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#5C564E]">لون اليد الخارجية</dt>
                    <dd className="font-medium text-[#1C1B1A]">
                      {handleColor === bagColor
                        ? `${selectedHandleLabel} (نفس لون الشنطة)`
                        : selectedHandleLabel}
                    </dd>
                  </div>
                )}
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#5C564E]">الطباعة</dt>
                  <dd className="font-medium text-[#1C1B1A]">
                    {selectedInkLabel} · {printColorsLabel} · {printSides}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <PriceListModal
        isOpen={isPriceTableOpen}
        onClose={() => setIsPriceTableOpen(false)}
      />
    </section>
  );
};
