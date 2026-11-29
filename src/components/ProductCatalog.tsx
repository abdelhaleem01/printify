import React, { useState } from 'react';
import { BagProduct, ProductCategory } from '../data/brandConfig';
import { BagVisual } from './BagVisual';
import { ArrowLeft, Eye } from 'lucide-react';

interface ProductCatalogProps {
  products: BagProduct[];
  onSelectForOrder: (product: BagProduct) => void;
  onInspectProduct: (product: BagProduct) => void;
}

const CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'جميع الشنط' },
  { id: 'kelwa', label: 'شنط كلوة (يد داخلية)' },
  { id: 'loop', label: 'شنط يد خارجية' },
];

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  onSelectForOrder,
  onInspectProduct,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((item) => item.category === activeCategory);

  return (
    <section id="products" className="py-16 lg:py-24 border-b border-[#E4DDD3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* رأس القسم + أزرار الفلترة */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-[#8A6B46] mb-2">
              معرض الأعمال والمنتجات
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold text-[#1C1B1A]"
              style={{ textWrap: 'balance' }}
            >
              تشكيلة الشنط والقماش غير المنسوج
            </h2>
          </div>

          {/* أزرار التصفية التفاعلية */}
          <div
            role="tablist"
            aria-label="تصفية حسب النوع"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EAE4DA] rounded-xl"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#1C1B1A] text-[#FAF8F4]'
                      : 'text-[#5C564E] hover:text-[#1C1B1A]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* شبكة المنتجات المتناسقة */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center bg-[#FAF8F4] border border-[#E4DDD3] rounded-2xl">
            <p className="text-[#5C564E] text-base">لا توجد منتجات في هذا التصنيف حالياً.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group bg-[#FAF8F4] border border-[#E4DDD3] rounded-2xl flex flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
              >
                {/* مساحة العرض البصري */}
                <div className="relative bg-[#EFEAE2] aspect-[4/3] p-6 flex items-center justify-center border-b border-[#E4DDD3]">
                  <BagVisual
                    shape={product.shape}
                    bagColor={product.sampleBagColor}
                    inkColor={product.sampleInkColor}
                    handleColor={product.sampleHandleColor}
                    brandText={product.sampleBrandText}
                    className="max-w-[230px] max-h-[185px] transition-transform duration-200 group-hover:scale-[1.03]"
                  />

                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    aria-label={`عرض تفاصيل ${product.name}`}
                    className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C1B1A] bg-[#FAF8F4]/95 hover:bg-white border border-[#E4DDD3] rounded-lg transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#8A6B46]" />
                    <span>التفاصيل</span>
                  </button>
                </div>

                {/* بيانات المنتج (بدون كبسولات/شرائح عشوائية) */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#5C564E] mb-2">
                      <span>{product.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{product.gsmRange}</span>
                      {product.featuredLabel && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#8A6B46] font-medium">
                            {product.featuredLabel}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#1C1B1A] mb-1">
                      {product.name}
                    </h3>
                    <p className="font-latin text-xs text-[#5C564E] mb-3">
                      {product.englishSubtitle}
                    </p>
                    <p className="text-sm text-[#5C564E] leading-relaxed mb-5 line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  {/* المواصفات السريعة وزر الطلب */}
                  <div className="pt-4 border-t border-[#E4DDD3] flex items-center justify-between gap-4">
                    <div className="text-xs text-[#5C564E]">
                      <span>أقل كمية: </span>
                      <strong className="text-[#1C1B1A] font-semibold tabular-nums">
                        {product.moq}
                      </strong>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectForOrder(product)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#FAF8F4] bg-[#1C1B1A] hover:bg-[#8A6B46] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>اطلب هذا الموديل</span>
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
