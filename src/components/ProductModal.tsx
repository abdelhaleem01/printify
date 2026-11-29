import React from 'react';
import { X, ArrowLeft, MessageCircle } from 'lucide-react';
import { BagProduct } from '../data/brandConfig';
import { BagVisual } from './BagVisual';

interface ProductModalProps {
  product: BagProduct | null;
  whatsappNumberInternational: string;
  onClose: () => void;
  onOrderProduct: (product: BagProduct) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  whatsappNumberInternational,
  onClose,
  onOrderProduct,
}) => {
  if (!product) return null;

  const whatsappDirect = `https://wa.me/${whatsappNumberInternational}?text=${encodeURIComponent(
    `مرحباً Printify، أريد عرض سعر لموديل: ${product.name} (${product.englishSubtitle}).`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1B1A]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FAF8F4] border border-[#E4DDD3] rounded-2xl overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E4DDD3]">
          <div>
            <p className="text-xs text-[#8A6B46] font-medium">{product.categoryLabel}</p>
            <h3 id="product-modal-title" className="font-display text-xl font-bold text-[#1C1B1A]">
              {product.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق النافذة"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E4DDD3] text-[#1C1B1A] hover:bg-[#EAE4DA] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-[#EFEAE2] p-6 flex items-center justify-center border-b md:border-b-0 md:border-l border-[#E4DDD3]">
            <BagVisual
              shape={product.shape}
              bagColor={product.sampleBagColor}
              inkColor={product.sampleInkColor}
              handleColor={product.sampleHandleColor}
              brandText={product.sampleBrandText}
              className="max-w-[220px]"
            />
          </div>

          <div className="md:col-span-7 p-6 space-y-5">
            <p className="text-sm text-[#5C564E] leading-relaxed">{product.description}</p>

            <dl className="grid grid-cols-2 gap-4 pt-3 border-t border-[#E4DDD3] text-sm">
              <div>
                <dt className="text-xs text-[#5C564E] mb-0.5">وزن الخامة (GSM)</dt>
                <dd className="font-semibold text-[#1C1B1A] tabular-nums">{product.gsmRange}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#5C564E] mb-0.5">أقل كمية للطلب</dt>
                <dd className="font-semibold text-[#1C1B1A] tabular-nums">{product.moq}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs text-[#5C564E] mb-2">المقاسات المتاحة ({product.sizes.length} مقاساً)</dt>
                <dd className="grid grid-cols-3 gap-x-3 gap-y-1.5 font-medium text-[#1C1B1A] text-xs tabular-nums">
                  {product.sizes.map((s) => (
                    <span key={s} className="py-0.5 border-b border-[#E4DDD3]/70">
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs text-[#5C564E] mb-0.5">تقنية الطباعة</dt>
                <dd className="font-medium text-[#1C1B1A]">{product.printMethod}</dd>
              </div>
            </dl>

            <div className="pt-4 border-t border-[#E4DDD3] flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onOrderProduct(product);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#FAF8F4] bg-[#1C1B1A] hover:bg-[#33302D] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>تخصيص وطلب هذا الموديل</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#1C1B1A] bg-[#EAE4DA] hover:bg-[#DFD6C7] rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#8A6B46]" />
                <span>سؤال واتساب</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
