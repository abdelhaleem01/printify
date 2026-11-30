import React from 'react';
import { X } from 'lucide-react';
import { BAG_PRICE_LIST } from '../data/brandConfig';

interface PriceListModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PriceListModal: React.FC<PriceListModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1B1A]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="price-list-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] bg-[#FAF8F4] border border-[#E4DDD3] rounded-2xl overflow-hidden flex flex-col shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E4DDD3] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#8A6B46]">
              أسعار الجنيه المصري · خامة موحدة 65 جرام
            </p>
            <h3 id="price-list-title" className="font-display text-xl font-bold text-[#1C1B1A]">
              جدول الأسعار الرسمي (كمية 100 – 500 شنطة)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق جدول الأسعار"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E4DDD3] text-[#1C1B1A] hover:bg-[#EAE4DA] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-5">
          <div className="overflow-x-auto border border-[#E4DDD3] rounded-xl bg-white">
            <table className="w-full text-sm text-right">
              <thead className="bg-[#EFEAE2] text-[#1C1B1A] border-b border-[#E4DDD3]">
                <tr>
                  <th className="py-3 px-4 font-bold">المقاس</th>
                  <th className="py-3 px-4 font-bold">شنطة يد داخلية (كلوة)</th>
                  <th className="py-3 px-4 font-bold">شنطة يد خارجية</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DDD3]">
                {BAG_PRICE_LIST.filter(
                  (row) => row.kelwaPrice !== null || row.loopPrice !== null
                ).map((row) => (
                  <tr key={row.size} className="hover:bg-[#FAF8F4]">
                    <td className="py-2.5 px-4 font-semibold text-[#1C1B1A] tabular-nums">
                      {row.size}
                    </td>
                    <td className="py-2.5 px-4 font-medium text-[#1C1B1A] tabular-nums">
                      {row.kelwaPrice !== null ? `${row.kelwaPrice.toFixed(2)} ج.م` : '—'}
                    </td>
                    <td className="py-2.5 px-4 font-medium text-[#1C1B1A] tabular-nums">
                      {row.loopPrice !== null ? `${row.loopPrice.toFixed(2)} ج.م` : 'غير متاح'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-[#EFEAE2] border border-[#D4C9B8] rounded-xl p-4 space-y-2 text-xs sm:text-sm text-[#1C1B1A]">
            <p className="font-bold text-[#8A6B46]">قواعد الكميات وإضافات الطباعة:</p>
            <ul className="space-y-1.5 text-[#5C564E]">
              <li>• أقل من 100 شنطة (50 – 99): يُضاف 15% على سعر الشنطة الأساسي.</li>
              <li>• من 100 إلى 500 شنطة: يُطبق سعر الجدول القياسي.</li>
              <li className="font-semibold text-[#1C1B1A]">
                • عرض الكميات الكبيرة (أعلى من 500 شنطة): خصم فوري 10% على سعر الشنطة.
              </li>
              <li>• طباعة وجهين: +0.50 ج.م (50 قرش) لكل شنطة.</li>
              <li>• زيادة لون طباعة إضافي (بحد أقصى 3 ألوان): +0.25 ج.م (25 قرش) لكل لون إضافي.</li>
              <li>• الطباعة باللون الذهبي أو الفضي الميتاليك: +0.50 ج.م (50 قرش) لكل شنطة.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
