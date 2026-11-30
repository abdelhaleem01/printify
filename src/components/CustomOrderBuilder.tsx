import React, { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Send } from 'lucide-react';
import {
  BAG_COLOR_OPTIONS,
  BagProduct,
  BrandConfig,
  PRINT_INK_OPTIONS,
} from '../data/brandConfig';
import { BagVisual } from './BagVisual';

interface CustomOrderBuilderProps {
  config: BrandConfig;
  selectedProduct: BagProduct;
  onSelectProduct: (product: BagProduct) => void;
}

const UNIFIED_GSM = '65 جرام';
const QUANTITY_PRESETS = ['50', '100', '250', '500', '1000'];

export const CustomOrderBuilder: React.FC<CustomOrderBuilderProps> = ({
  config,
  selectedProduct,
  onSelectProduct,
}) => {
  const [size, setSize] = useState(selectedProduct.sizes[0] || '');
  const gsm = UNIFIED_GSM;
  const [bagColor, setBagColor] = useState(selectedProduct.sampleBagColor);
  const [handleColor, setHandleColor] = useState(
    selectedProduct.sampleHandleColor || selectedProduct.sampleBagColor
  );
  const [inkColor, setInkColor] = useState(selectedProduct.sampleInkColor);
  const [previewText, setPreviewText] = useState('Your Brand');
  const [printSides, setPrintSides] = useState<'وجه واحد' | 'وجهين'>('وجه واحد');
  const [printColorsCount, setPrintColorsCount] = useState('لون واحد');
  const [quantity, setQuantity] = useState('50');

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedOrderId, setSubmittedOrderId] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    setSize(selectedProduct.sizes[0] || 'مقاس مخصص');
    setBagColor(selectedProduct.sampleBagColor);
    setHandleColor(
      selectedProduct.sampleHandleColor || selectedProduct.sampleBagColor
    );
    setInkColor(selectedProduct.sampleInkColor);
  }, [selectedProduct]);

  const isLoopBag = selectedProduct.shape === 'loop-tote';

  const selectedColorLabel =
    BAG_COLOR_OPTIONS.find((c) => c.hex === bagColor)?.label || 'مخصص';
  const selectedHandleLabel =
    BAG_COLOR_OPTIONS.find((c) => c.hex === handleColor)?.label || 'نفس لون الشنطة';
  const selectedInkLabel =
    PRINT_INK_OPTIONS.find((c) => c.hex.toUpperCase() === inkColor.toUpperCase())
      ?.label || `لون مخصص (${inkColor.toUpperCase()})`;

  const buildOrderMessage = (orderId?: string) => {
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
      `• لون الطباعة: ${selectedInkLabel} (${printColorsCount} - ${printSides})`,
      `• الكمية المطلوبة: ${quantity} قطعة`,
      previewText.trim() ? `• اسم البراند للطباعة: ${previewText.trim()}` : null,
      customerName.trim() ? `• الاسم: ${customerName.trim()}` : null,
      customerPhone.trim() ? `• رقم الهاتف: ${customerPhone.trim()}` : null,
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
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#8A6B46] mb-2">
            صمّم طلبك خلال دقيقة
          </p>
          <h2
            className="font-display text-2xl sm:text-3xl font-bold text-[#1C1B1A] mb-3"
            style={{ textWrap: 'balance' }}
          >
            اطلب شنطة مخصصة أو أرسل المواصفات عبر واتساب
          </h2>
          <p className="text-base text-[#5C564E] leading-relaxed">
            اختر الموديل والمقاس ولون الشنطة (ومع شنط اليد الخارجية اختر لون اليد بشكل
            مستقل أو بنفس لون الشنطة)، وشاهد معاينة مباشرة قبل الإرسال على الواتساب.
          </p>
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
                  المقاس المطلوب
                </label>
                <select
                  id="order-size"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#D9D0C3] rounded-lg text-[#1C1B1A] focus:outline-none focus:border-[#8A6B46]"
                >
                  {selectedProduct.sizes.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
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
                  <span className="text-xs text-[#5C564E]">
                    متاح جميع الألوان والذهبي والفضي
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
              </div>
            </div>

            {/* 3. الوزن والكمية وتفاصيل الطباعة */}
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
                  <option value="وجه واحد">وجه واحد</option>
                  <option value="وجهين">وجهين</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="order-colors-count"
                  className="block text-sm font-semibold text-[#1C1B1A] mb-2"
                >
                  عدد ألوان اللوجو
                </label>
                <select
                  id="order-colors-count"
                  value={printColorsCount}
                  onChange={(e) => setPrintColorsCount(e.target.value)}
                  className="w-full h-11 px-3 text-sm bg-white border border-[#D9D0C3] rounded-lg text-[#1C1B1A] focus:outline-none focus:border-[#8A6B46]"
                >
                  <option value="لون واحد">لون واحد</option>
                  <option value="لونين">لونين</option>
                  <option value="٣ ألوان فأكثر">٣ ألوان فأكثر</option>
                </select>
              </div>
            </div>

            {/* 4. الكمية واسم البراند للمعاينة */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="order-quantity"
                  className="block text-sm font-semibold text-[#1C1B1A] mb-2"
                >
                  الكمية المطلوبة (بالقطعة)
                </label>
                <div className="flex items-center gap-2 mb-2">
                  {QUANTITY_PRESETS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setQuantity(q)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md border tabular-nums transition-colors cursor-pointer ${
                        quantity === q
                          ? 'bg-[#1C1B1A] text-[#FAF8F4] border-[#1C1B1A]'
                          : 'bg-white text-[#5C564E] border-[#D9D0C3] hover:text-[#1C1B1A]'
                      }`}
                    >
                      {q}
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
                  أقل كمية متاحة للطلب: ٥٠ شنطة.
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
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#D9D0C3] rounded-lg text-[#1C1B1A] focus:outline-none focus:border-[#8A6B46]"
                />
                <p className="text-xs text-[#5C564E] mt-1.5">
                  يظهر فوراً في المعاينة الجانبية لشكل الطباعة.
                </p>
              </div>
            </div>

            {/* 5. بيانات العميل */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#E4DDD3]">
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
                  رقم الهاتف / الواتساب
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
                  placeholder="هل لديك تصميم جاهز أم تحتاج مساعدة في تجهيز اللوجو؟ اكتب أي تفاصيل أخرى..."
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
                    تم تجهيز طلب عرض السعر بنجاح — مرجع #{submittedOrderId}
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
                  لأسرع رد وتأكيد للتصميم، اضغط على زر إرسال الطلب عبر واتساب لإرسال هذه المواصفات مباشرة.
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
                <span>أرسل المواصفات على واتساب الآن</span>
              </button>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#1C1B1A] bg-[#EAE4DA] hover:bg-[#DDD3C3] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#8A6B46]" />
                <span>تأكيد ملخص الطلب</span>
              </button>
            </div>
          </form>

          {/* عمود المعاينة الحية */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#FAF8F4] border border-[#E4DDD3] rounded-2xl overflow-hidden">
            <div className="bg-[#EFEAE2] p-8 flex items-center justify-center aspect-[4/3] border-b border-[#E4DDD3]">
              <BagVisual
                shape={selectedProduct.shape}
                bagColor={bagColor}
                inkColor={inkColor}
                handleColor={isLoopBag ? handleColor : undefined}
                brandText={previewText || 'Printify'}
                className="max-w-[260px]"
              />
            </div>

            <div className="p-6 space-y-4">
              <div>
                <p className="text-xs text-[#8A6B46] font-medium mb-1">معاينة المواصفات المختارة</p>
                <h3 className="font-display text-lg font-bold text-[#1C1B1A]">
                  {selectedProduct.name}
                </h3>
              </div>

              <dl className="space-y-2.5 text-sm border-t border-[#E4DDD3] pt-4">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#5C564E]">المقاس</dt>
                  <dd className="font-medium text-[#1C1B1A] tabular-nums">{size}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#5C564E]">الوزن</dt>
                  <dd className="font-medium text-[#1C1B1A] tabular-nums">{gsm}</dd>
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
                    {selectedInkLabel} · {printSides}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#5C564E]">الكمية</dt>
                  <dd className="font-bold text-[#1C1B1A] tabular-nums">{quantity} قطعة</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
