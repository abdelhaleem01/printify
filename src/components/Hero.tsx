import React from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { BrandConfig } from '../data/brandConfig';

interface HeroProps {
  config: BrandConfig;
  onOrderClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ config, onOrderClick }) => {
  const whatsappUrl = `https://wa.me/${config.whatsappNumberInternational}?text=${encodeURIComponent(
    `مرحباً ${config.brandName}، أريد الاستفسار عن أسعار وطباعة الشنط غير المنسوجة.`
  )}`;

  return (
    <section id="top" className="border-b border-[#E4DDD3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* العمود الأيمن: النص الرئيسي والإجراءات */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#8A6B46] mb-4">
                تصنيع وطباعة الشنط والقماش غير المنسوج · Your Brand. Your Bag.
              </p>

              <h1
                className="font-display font-bold text-[#1C1B1A] leading-[1.2] mb-6"
                style={{
                  fontSize: 'clamp(2.15rem, 4vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                شنط غير منسوجة مطبوعة بهوية براندك وأعلى جودة تنفيذ
              </h1>

              <p className="text-base sm:text-lg text-[#5C564E] leading-relaxed max-w-2xl mb-8">
                ننفذ في <span className="font-latin font-semibold text-[#1C1B1A]">{config.brandName}</span>{' '}
                شنط القماش غير المنسوج بموديليها: شنط الكلوة (بيد داخلية) وشنط اليد الخارجية
                للمحلات والشركات بمختلف المقاسات والألوان، مع طباعة دقيقة تبرز شعارك.
              </p>

              {/* الإجراء الأساسي + زر الواتساب */}
              <div className="flex flex-wrap items-center gap-4 mb-10">
                <button
                  type="button"
                  onClick={onOrderClick}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#FAF8F4] bg-[#1C1B1A] hover:bg-[#33302D] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>صمّم واطلب شنطتك</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#1C1B1A] bg-[#FAF8F4] hover:bg-[#EAE4DA] border border-[#D4C9B8] rounded-lg transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#8A6B46]" />
                  <span>تواصل واتساب مباشرة</span>
                </a>
              </div>
            </div>

            {/* شريط المزايا من اللوجو بدون حشو بصري */}
            <div className="pt-6 border-t border-[#E4DDD3] flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#5C564E]">
              <span>خامات صديقة للبيئة</span>
              <span aria-hidden="true" className="text-[#B4926B]">·</span>
              <span>قوة تحمل ومتانة عالية</span>
              <span aria-hidden="true" className="text-[#B4926B]">·</span>
              <span>طباعة عالية الدقة</span>
              <span aria-hidden="true" className="text-[#B4926B]">·</span>
              <span>مناسبة للمحلات والشركات</span>
            </div>
          </div>

          {/* العمود الأيسر: عرض اللوجو الرسمي للبراند */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 bg-[#FAF8F4] border border-[#E4DDD3] rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center relative overflow-hidden">
              <div className="w-full max-w-sm aspect-square rounded-xl overflow-hidden bg-[#F5F2ED] border border-[#E4DDD3]/80 flex items-center justify-center">
                <img
                  src={config.logoPath}
                  alt={`${config.brandName} — Custom Non-Woven Bags Logo`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="w-full mt-5 pt-4 border-t border-[#E4DDD3] flex items-center justify-between gap-4 text-xs sm:text-sm text-[#5C564E]">
                <span>الهوية الرسمية للبراند</span>
                <a
                  href={config.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#8A6B46] hover:text-[#1C1B1A] underline underline-offset-4 transition-colors whitespace-nowrap"
                >
                  صفحة الفيسبوك الرسمية
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* شريط معلومات التواصل السريع بعرض الصفحة تحت الهيرو */}
        <div className="mt-10 pt-8 border-t border-[#E4DDD3] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-[#5C564E] mb-1">
              {config.phones[0]?.label || 'واتساب المبيعات والطلبات'}
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-base font-semibold text-[#1C1B1A] hover:text-[#8A6B46] transition-colors tabular-nums"
              dir="ltr"
            >
              {config.phones[0]?.number || '01500866234'}
            </a>
          </div>
          <div>
            <p className="text-xs text-[#5C564E] mb-1">
              {config.phones[1]?.label || 'رقم الاتصال المباشر'}
            </p>
            <a
              href={`tel:${(config.phones[1]?.number || '01033916972').replace(/\s+/g, '')}`}
              className="inline-block text-base font-semibold text-[#1C1B1A] hover:text-[#8A6B46] transition-colors tabular-nums"
              dir="ltr"
            >
              {config.phones[1]?.number || '01033916972'}
            </a>
          </div>
          <div>
            <p className="text-xs text-[#5C564E] mb-1">مواعيد العمل</p>
            <p className="text-base font-semibold text-[#1C1B1A]">{config.workingHours}</p>
          </div>
          <div>
            <p className="text-xs text-[#5C564E] mb-1">نطاق التوريد والشحن</p>
            <p className="text-base font-semibold text-[#1C1B1A]">{config.locationText}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
