import React, { useState } from 'react';
import { BagProduct, DEFAULT_BRAND_CONFIG } from './data/brandConfig';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductModal } from './components/ProductModal';
import { CustomOrderBuilder } from './components/CustomOrderBuilder';
import { CraftsmanshipAndContact } from './components/CraftsmanshipAndContact';

export default function App() {
  const config = DEFAULT_BRAND_CONFIG;

  const [selectedProduct, setSelectedProduct] = useState<BagProduct>(
    config.products[0]
  );
  const [inspectedProduct, setInspectedProduct] = useState<BagProduct | null>(null);

  const scrollToOrder = () => {
    const el = document.getElementById('custom-order');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectForOrder = (product: BagProduct) => {
    setSelectedProduct(product);
    scrollToOrder();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2ED] text-[#1C1B1A]">
      <Header brandName={config.brandName} onOrderClick={scrollToOrder} />

      <main className="flex-1">
        <Hero config={config} onOrderClick={scrollToOrder} />

        <ProductCatalog
          products={config.products}
          onSelectForOrder={handleSelectForOrder}
          onInspectProduct={(prod) => setInspectedProduct(prod)}
        />

        <CustomOrderBuilder
          config={config}
          selectedProduct={selectedProduct}
          onSelectProduct={setSelectedProduct}
        />

        <CraftsmanshipAndContact config={config} />
      </main>

      {/* تذييل هادئ ومنظم */}
      <footer className="bg-[#151413] text-[#D4CCC0] border-t border-[#2B2825]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-latin font-bold text-[#FAF8F4] text-base">
              {config.brandName}
            </span>
            <span aria-hidden="true" className="text-[#5C564E]">·</span>
            <span>شنط قماش غير منسوج (كلوة ويد خارجية)</span>
            <span aria-hidden="true" className="text-[#5C564E]">·</span>
            <span className="tabular-nums">© {new Date().getFullYear()}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={config.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FAF8F4] transition-colors"
            >
              فيسبوك
            </a>
            <a
              href={`https://wa.me/${config.whatsappNumberInternational}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FAF8F4] transition-colors"
            >
              واتساب
            </a>
          </div>
        </div>
      </footer>

      <ProductModal
        product={inspectedProduct}
        whatsappNumberInternational={config.whatsappNumberInternational}
        onClose={() => setInspectedProduct(null)}
        onOrderProduct={handleSelectForOrder}
      />
    </div>
  );
}
