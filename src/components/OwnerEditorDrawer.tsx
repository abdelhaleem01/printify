import React, { useState } from 'react';
import { Check, Copy, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { BagProduct, BrandConfig } from '../data/brandConfig';

interface OwnerEditorDrawerProps {
  isOpen: boolean;
  config: BrandConfig;
  onClose: () => void;
  onSaveConfig: (next: BrandConfig) => void;
  onResetConfig: () => void;
}

export const OwnerEditorDrawer: React.FC<OwnerEditorDrawerProps> = ({
  isOpen,
  config,
  onClose,
  onSaveConfig,
  onResetConfig,
}) => {
  const [draft, setDraft] = useState<BrandConfig>(config);
  const [activeTab, setActiveTab] = useState<'contact' | 'products'>('contact');
  const [copiedJson, setCopiedJson] = useState(false);

  React.useEffect(() => {
    setDraft(config);
  }, [config, isOpen]);

  if (!isOpen) return null;

  const updatePhone = (index: number, field: 'label' | 'number', value: string) => {
    const updated = draft.phones.map((p, i) =>
      i === index ? { ...p, [field]: value } : p
    );
    setDraft({ ...draft, phones: updated });
  };

  const addPhone = () => {
    setDraft({
      ...draft,
      phones: [
        ...draft.phones,
        {
          id: `phone-${Date.now()}`,
          label: 'رقم إضافي',
          number: '0100 000 0000',
        },
      ],
    });
  };

  const removePhone = (index: number) => {
    if (draft.phones.length <= 1) return;
    setDraft({
      ...draft,
      phones: draft.phones.filter((_, i) => i !== index),
    });
  };

  const updateProduct = (
    index: number,
    field: keyof BagProduct,
    value: string
  ) => {
    const updated = draft.products.map((prod, i) =>
      i === index ? { ...prod, [field]: value } : prod
    );
    setDraft({ ...draft, products: updated });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig(draft);
    onClose();
  };

  const handleCopyConfig = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(draft, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1B1A]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-editor-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#FAF8F4] h-full overflow-y-auto border-r border-[#E4DDD3] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[#FAF8F4] px-6 py-4 border-b border-[#E4DDD3] flex items-center justify-between gap-4">
          <div>
            <h2 id="owner-editor-title" className="font-display text-lg font-bold text-[#1C1B1A]">
              إدارة وتعديل بيانات الموقع
            </h2>
            <p className="text-xs text-[#5C564E]">
              تعديل فوري للأرقام والروابط والمنتجات (يُحفظ في المتصفح ويمكن نسخه لملف الكود)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق لوحة التعديل"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E4DDD3] text-[#1C1B1A] hover:bg-[#EAE4DA] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4">
          <div className="flex items-center gap-2 p-1 bg-[#EAE4DA] rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('contact')}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                activeTab === 'contact'
                  ? 'bg-[#1C1B1A] text-[#FAF8F4]'
                  : 'text-[#5C564E] hover:text-[#1C1B1A]'
              }`}
            >
              الأرقام والفيسبوك والواتساب
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('products')}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                activeTab === 'products'
                  ? 'bg-[#1C1B1A] text-[#FAF8F4]'
                  : 'text-[#5C564E] hover:text-[#1C1B1A]'
              }`}
            >
              تعديل المنتجات ({draft.products.length})
            </button>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="flex-1 p-6 space-y-6">
          {activeTab === 'contact' ? (
            <>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1C1B1A] mb-1.5">
                    رقم الواتساب للطلبات (بالصيغة الدولية بدون +)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={draft.whatsappNumberInternational}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        whatsappNumberInternational: e.target.value.replace(/[^0-9]/g, ''),
                      })
                    }
                    placeholder="201000000000"
                    className="w-full h-10 px-3 text-sm bg-white border border-[#D9D0C3] rounded-lg text-right tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1C1B1A] mb-1.5">
                    رابط صفحة الفيسبوك
                  </label>
                  <input
                    type="url"
                    dir="ltr"
                    value={draft.facebookUrl}
                    onChange={(e) =>
                      setDraft({ ...draft, facebookUrl: e.target.value })
                    }
                    className="w-full h-10 px-3 text-sm bg-white border border-[#D9D0C3] rounded-lg text-left"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#1C1B1A] mb-1.5">
                      مواعيد العمل
                    </label>
                    <input
                      type="text"
                      value={draft.workingHours}
                      onChange={(e) =>
                        setDraft({ ...draft, workingHours: e.target.value })
                      }
                      className="w-full h-10 px-3 text-sm bg-white border border-[#D9D0C3] rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1C1B1A] mb-1.5">
                      نطاق التوصيل
                    </label>
                    <input
                      type="text"
                      value={draft.locationText}
                      onChange={(e) =>
                        setDraft({ ...draft, locationText: e.target.value })
                      }
                      className="w-full h-10 px-3 text-sm bg-white border border-[#D9D0C3] rounded-lg"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E4DDD3] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#1C1B1A]">أرقام التواصل الظاهرة</span>
                  <button
                    type="button"
                    onClick={addPhone}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-[#EAE4DA] hover:bg-[#DDD3C3] rounded-md text-[#1C1B1A] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>إضافة رقم</span>
                  </button>
                </div>

                {draft.phones.map((phone, index) => (
                  <div
                    key={phone.id}
                    className="grid grid-cols-12 gap-2 items-center bg-white p-3 border border-[#E4DDD3] rounded-xl"
                  >
                    <input
                      type="text"
                      value={phone.label}
                      onChange={(e) => updatePhone(index, 'label', e.target.value)}
                      placeholder="الوصف"
                      className="col-span-5 h-9 px-2.5 text-xs border border-[#D9D0C3] rounded-md"
                    />
                    <input
                      type="text"
                      dir="ltr"
                      value={phone.number}
                      onChange={(e) => updatePhone(index, 'number', e.target.value)}
                      placeholder="0100 000 0000"
                      className="col-span-6 h-9 px-2.5 text-xs border border-[#D9D0C3] rounded-md text-right tabular-nums"
                    />
                    <button
                      type="button"
                      onClick={() => removePhone(index)}
                      aria-label="حذف الرقم"
                      className="col-span-1 h-9 inline-flex items-center justify-center text-[#5C564E] hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-4">
              {draft.products.map((prod, index) => (
                <div
                  key={prod.id}
                  className="bg-white border border-[#E4DDD3] rounded-xl p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#8A6B46]">
                      {prod.categoryLabel}
                    </span>
                    <span className="font-latin text-xs text-[#5C564E]">{prod.id}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-[#5C564E] mb-1">اسم المنتج</label>
                      <input
                        type="text"
                        value={prod.name}
                        onChange={(e) => updateProduct(index, 'name', e.target.value)}
                        className="w-full h-9 px-2.5 text-sm border border-[#D9D0C3] rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#5C564E] mb-1">أقل كمية (MOQ)</label>
                      <input
                        type="text"
                        value={prod.moq}
                        onChange={(e) => updateProduct(index, 'moq', e.target.value)}
                        className="w-full h-9 px-2.5 text-sm border border-[#D9D0C3] rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#5C564E] mb-1">الوزن (GSM)</label>
                      <input
                        type="text"
                        value={prod.gsmRange}
                        onChange={(e) => updateProduct(index, 'gsmRange', e.target.value)}
                        className="w-full h-9 px-2.5 text-sm border border-[#D9D0C3] rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#5C564E] mb-1">النص المطبوع بالمعاينة</label>
                      <input
                        type="text"
                        value={prod.sampleBrandText}
                        onChange={(e) =>
                          updateProduct(index, 'sampleBrandText', e.target.value)
                        }
                        className="w-full h-9 px-2.5 text-sm border border-[#D9D0C3] rounded-md"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Footer Actions */}
          <div className="pt-4 border-t border-[#E4DDD3] space-y-3">
            <button
              type="submit"
              className="w-full py-3 text-sm font-semibold text-[#FAF8F4] bg-[#1C1B1A] hover:bg-[#33302D] rounded-lg inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4 text-[#B4926B]" />
              <span>حفظ التعديلات على الموقع</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyConfig}
                className="flex-1 py-2.5 px-3 text-xs font-medium text-[#1C1B1A] bg-[#EAE4DA] hover:bg-[#DDD3C3] rounded-lg inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedJson ? 'تم نسخ الإعدادات' : 'نسخ بيانات JSON للتعديل البرمجي'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onResetConfig();
                  onClose();
                }}
                className="py-2.5 px-3 text-xs font-medium text-[#5C564E] hover:text-[#1C1B1A] border border-[#D9D0C3] rounded-lg inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>استعادة الافتراضي</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
