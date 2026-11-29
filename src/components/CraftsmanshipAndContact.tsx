import React, { useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { BrandConfig } from '../data/brandConfig';

interface CraftsmanshipAndContactProps {
  config: BrandConfig;
}

const PILLARS = [
  {
    num: '01.',
    title: 'خامات صديقة للبيئة وعالية التحمل',
    desc: 'نستخدم قماش سبون بوند غير منسوج (Virgin Non-Woven) بوزن موحد 65 جرام يجمع بين المتانة العملية والملمس الأنيق وإعادة الاستخدام المتعددة.',
  },
  {
    num: '02.',
    title: 'دقة طباعة تبرز هوية براندك',
    desc: 'طباعة سلك سكرين وأوفست بأحبار ثابتة لا تبهت، تحافظ على حدة الخطوط وتفاصيل اللوجو سواء على الأوف وايت أو الأسود.',
  },
  {
    num: '03.',
    title: 'تقفيل ولحام احترافي',
    desc: 'تقفيل ألتراسونيك حراري أو خياطة معززة عند المقابض والقاعدة لتتحمل الشنطة وزن المنتجات الثقيلة بثقة تامة.',
  },
  {
    num: '04.',
    title: 'مرونة المقاسات والكميات',
    desc: 'نلبي طلبات المحلات الناشئة والشركات الكبرى في شنط الكلوة واليد الخارجية، بداية من 50 شنطة مطبوعة حتى الكميات التجارية الكبيرة.',
  },
];

export const CraftsmanshipAndContact: React.FC<CraftsmanshipAndContactProps> = ({
  config,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyPhone = async (id: string, number: string) => {
    try {
      await navigator.clipboard.writeText(number);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const whatsappUrl = `https://wa.me/${config.whatsappNumberInternational}?text=${encodeURIComponent(
    `مرحباً ${config.brandName}، أود الاستفسار عن الشنط غير المنسوجة.`
  )}`;

  return (
    <>
      {/* قسم معايير الجودة والتصنيع */}
      <section id="craftsmanship" className="py-16 lg:py-24 border-b border-[#E4DDD3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#8A6B46] mb-2">
                لماذا Printify؟
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold text-[#1C1B1A] mb-4"
                style={{ textWrap: 'balance' }}
              >
                معايير تصنيع مصممة لواجهة علامتك التجارية
              </h2>
              <p className="text-sm sm:text-base text-[#5C564E] leading-relaxed">
                الشنطة هي أول ما يراه الناس في يد عميلك بعد الشراء. نحرص على أن تعكس الخامة
                والطباعة قيمة منتجك من اللحظة الأولى.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.num}
                  className="bg-[#FAF8F4] border border-[#E4DDD3] rounded-2xl p-6"
                >
                  <p className="font-latin text-sm font-bold text-[#8A6B46] mb-2 tabular-nums">
                    {pillar.num}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#1C1B1A] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#5C564E] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* قسم التواصل المباشر وأرقام الهاتف والفيسبوك */}
      <section id="contact" className="py-16 lg:py-24 bg-[#1C1B1A] text-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#B4926B] mb-2">
                تواصل معنا مباشرة
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold text-[#FAF8F4] mb-4"
                style={{ textWrap: 'balance' }}
              >
                أرقام التواصل وصفحة الفيسبوك الرسمية
              </h2>
              <p className="text-base text-[#D4CCC0] leading-relaxed mb-6">
                تواصل معنا للاستفسار عن الأسعار، طلب عينات من الخامات والألوان، أو إرسال شعارك
                لتنفيذه على المقاس المناسب لنشاطك.
              </p>

              <div className="space-y-2 text-sm text-[#D4CCC0]">
                <p>
                  <span className="text-[#B4926B]">مواعيد العمل: </span>
                  {config.workingHours}
                </p>
                <p>
                  <span className="text-[#B4926B]">الشحن والتوصيل: </span>
                  {config.locationText}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* بطاقة أرقام الهاتف */}
              <div className="bg-[#262422] border border-[#383430] rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2.5 text-[#B4926B]">
                  <Phone className="w-5 h-5" />
                  <h3 className="font-display text-base font-bold text-[#FAF8F4]">
                    أرقام الهاتف والمبيعات
                  </h3>
                </div>

                <div className="space-y-3">
                  {config.phones.map((phone) => (
                    <div
                      key={phone.id}
                      className="flex items-center justify-between gap-3 py-2.5 border-b border-[#383430] last:border-b-0"
                    >
                      <div>
                        <p className="text-xs text-[#C7BFB3]">{phone.label}</p>
                        <a
                          href={`tel:${phone.number.replace(/\s+/g, '')}`}
                          dir="ltr"
                          className="text-base font-semibold text-[#FAF8F4] hover:text-[#B4926B] transition-colors tabular-nums"
                        >
                          {phone.number}
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopyPhone(phone.id, phone.number)}
                        aria-label={`نسخ رقم ${phone.number}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-[#FAF8F4] bg-[#33302D] hover:bg-[#44403C] rounded-md transition-colors cursor-pointer"
                      >
                        {copiedId === phone.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#B4926B]" />
                            <span>نُسخ</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>نسخ</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* بطاقة الواتساب وصفحة الفيسبوك */}
              <div className="flex flex-col gap-5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#B4926B] hover:bg-[#C3A37E] text-[#1C1B1A] rounded-2xl p-6 flex flex-col justify-between transition-colors"
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5">
                      <MessageCircle className="w-5 h-5" />
                      <h3 className="font-display text-lg font-bold">راسلنا على واتساب</h3>
                    </div>
                    <ExternalLink className="w-4 h-4" />
                  </div>
                  <p className="text-sm text-[#1C1B1A]/90">
                    إرسال رسالة مباشرة لتسعير الكميات ومعاينة نماذج الطباعة.
                  </p>
                </a>

                <a
                  href={config.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#262422] hover:bg-[#312E2B] border border-[#383430] text-[#FAF8F4] rounded-2xl p-6 flex flex-col justify-between transition-colors"
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <h3 className="font-display text-lg font-bold">
                      صفحة الفيسبوك الرسمية
                    </h3>
                    <ExternalLink className="w-4 h-4 text-[#B4926B]" />
                  </div>
                  <p className="text-sm text-[#D4CCC0] mb-2">
                    تابع أحدث أعمالنا اليومية وعروض الكميات على فيسبوك.
                  </p>
                  <span dir="ltr" className="font-latin text-xs text-[#B4926B] underline underline-offset-4">
                    {config.facebookHandle}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
