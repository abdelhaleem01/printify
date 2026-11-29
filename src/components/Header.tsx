import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  brandName: string;
  onOrderClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ brandName, onOrderClick }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#products', label: 'المنتجات' },
    { href: '#custom-order', label: 'طلب مخصص' },
    { href: '#craftsmanship', label: 'معايير الجودة' },
    { href: '#contact', label: 'تواصل معنا' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F5F2ED]/95 backdrop-blur-sm border-b border-[#E4DDD3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-latin text-2xl font-bold tracking-tight whitespace-nowrap shrink-0 text-[#1C1B1A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A6B46]"
        >
          <span>{brandName.slice(0, 5)}</span>
          <span className="text-[#8A6B46]">{brandName.slice(5)}</span>
        </a>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C564E]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#1C1B1A] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#B4926B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOrderClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#FAF8F4] bg-[#1C1B1A] hover:bg-[#33302D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            اطلب الآن
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E4DDD3] text-[#1C1B1A] bg-[#FAF8F4] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E4DDD3] bg-[#FAF8F4] px-5 py-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-base font-medium text-[#1C1B1A] border-b border-[#E4DDD3]/60 last:border-b-0"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOrderClick();
            }}
            className="w-full mt-2 py-3 text-sm font-semibold text-[#FAF8F4] bg-[#1C1B1A] rounded-lg cursor-pointer"
          >
            اطلب الآن
          </button>
        </div>
      )}
    </header>
  );
};
