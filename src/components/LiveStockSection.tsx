import React, {useState} from 'react';
import {MessageCircle, Smartphone, Watch, Zap} from 'lucide-react';
import {
  buildWhatsAppUrl,
  ProductCategory,
  STOCK_PRODUCTS,
  StockProduct,
} from '../data/showroomData';
import {ProductVisual} from './ProductVisual';

const FILTER_TABS: {id: ProductCategory; label: string; icon: React.ReactNode}[] = [
  {id: 'all', label: 'બધા મોડેલ્સ', icon: null},
  {id: 'smartphones', label: 'સ્માર્ટફોન', icon: <Smartphone className="h-4 w-4" />},
  {id: 'wearables', label: 'વોચ & ઇયરબડ્સ', icon: <Watch className="h-4 w-4" />},
  {id: 'chargers', label: 'ફાસ્ટ ચાર્જર', icon: <Zap className="h-4 w-4" />},
];

interface LiveStockSectionProps {
  onFilterChange?: (category: ProductCategory) => void;
}

export const LiveStockSection: React.FC<LiveStockSectionProps> = ({onFilterChange}) => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');

  const filteredProducts: StockProduct[] =
    activeCategory === 'all'
      ? STOCK_PRODUCTS
      : STOCK_PRODUCTS.filter((item) => item.category === activeCategory);

  const handleTabClick = (category: ProductCategory) => {
    setActiveCategory(category);
    onFilterChange?.(category);
  };

  return (
    <section id="stock" className="border-b border-white/10 bg-[#0F172A] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="reveal reveal-down max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#06B6D4] sm:text-sm">
              લાઈવ શોરૂમ ઇન્વેન્ટરી · ગોંડલ
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl lg:text-4xl"
              style={{textWrap: 'balance'}}
            >
              અત્યારે સ્ટોકમાં હાજર લેટેસ્ટ સ્માર્ટફોન
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
              દરેક મોડેલ શોરૂમ પર લાઈવ ડેમો માટે તૈયાર છે. સીધો આજનો બેસ્ટ ભાવ અને એક્સચેન્જ બોનસ જાણવા WhatsApp કરો.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Product category filter"
            className="reveal reveal-right flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#090D16] p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabClick(tab.id)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 sm:text-sm ${
                    isActive
                      ? 'bg-[#F59E0B] text-[#090D16]'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => {
            const revealClass =
              index % 3 === 0
                ? 'reveal-left'
                : index % 3 === 2
                  ? 'reveal-right'
                  : 'reveal-up';

            return (
              <article
                key={product.id}
                className={`reveal ${revealClass} group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#131B2E] p-5 transition-transform duration-200 hover:-translate-y-1 hover:border-[#06B6D4]/50`}
                style={{transitionDelay: `${(index % 3) * 60}ms`}}
              >
                <div>
                  <ProductVisual
                    variant={product.visual}
                    accentFrom={product.accentFrom}
                    accentTo={product.accentTo}
                  />

                  {/* Unboxed Clean Metadata Line */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#06B6D4]">{product.brand}</span>
                    <span className="font-medium text-[#F59E0B]">{product.statusLabel}</span>
                  </div>

                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#F8FAFC]">
                    {product.name}
                  </h3>
                  <p className="text-sm text-slate-300">{product.nameGu}</p>

                  <ul className="mt-3.5 space-y-1.5 border-t border-white/10 pt-3 text-xs text-slate-300">
                    {product.highlights.map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <span className="text-[#06B6D4]" aria-hidden="true">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-lg font-bold text-[#F8FAFC] tabular-nums">
                      {product.priceDisplay}
                    </span>
                    <span className="text-xs font-medium text-slate-300 tabular-nums">
                      {product.emiNote}
                    </span>
                  </div>

                  <a
                    href={buildWhatsAppUrl(product.whatsappQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-4 py-2.5 text-sm font-semibold text-[#F59E0B] whitespace-nowrap transition-colors duration-150 hover:bg-[#F59E0B] hover:text-[#090D16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp પર ભાવ & EMI પૂછો</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
