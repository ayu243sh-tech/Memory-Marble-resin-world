import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Product } from '../types';

interface CrochetSectionProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenCrochetPage: () => void;
}

export const CrochetSection: React.FC<CrochetSectionProps> = ({
  products,
  onQuickView,
  onAddToCart,
  onOpenCrochetPage,
}) => {
  const crochetProducts = products.filter((p) => p.category === 'crochet');
  if (crochetProducts.length === 0) return null;

  const flagship =
    crochetProducts.find((p) => p.id === 'prod-crochet-rose-bouquet') || crochetProducts[0];

  const spotlightIds = [
    'prod-crochet-sunflower-pot',
    'prod-crochet-granny-tote',
    'prod-crochet-bunny-plush',
    'prod-crochet-baby-blanket',
  ];

  const spotlightItems = spotlightIds
    .map((id) => crochetProducts.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const fallbackGrid =
    spotlightItems.length >= 4
      ? spotlightItems
      : crochetProducts.filter((p) => p.id !== flagship.id).slice(0, 4);

  return (
    <section
      id="crochet-section"
      aria-labelledby="crochet-studio-heading"
      className="py-16 lg:py-20 bg-[#FAF8F4] border-b border-[#EBE7DF]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#EBE7DF]">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#8A6518] font-medium">
              <span>New Collection</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{crochetProducts.length} Handcrafted Designs</span>
            </div>
            <h2
              id="crochet-studio-heading"
              className="font-serif text-3xl sm:text-4xl text-[#111111] font-normal tracking-tight text-balance"
            >
              The Crochet Studio
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="text-sm text-[#5A554E] max-w-md">
              Forever yarn bouquets, heirloom baby blankets, amigurumi keepsakes, and botanical totes stitched from 100% combed cotton.
            </p>
            <button
              type="button"
              onClick={onOpenCrochetPage}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#111111] hover:bg-[#2B2B2B] text-white text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Open Crochet Page</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Asymmetric Editorial Spotlight: Flagship + 2x2 Curated Grid */}
        <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Flagship Highlight */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-[#EBE7DF] overflow-hidden">
            <button
              type="button"
              onClick={() => onQuickView(flagship)}
              className="group text-left flex-1 flex flex-col cursor-pointer"
            >
              <div className="aspect-[4/3] w-full bg-[#F3EFE8] overflow-hidden border-b border-[#EBE7DF]">
                <img
                  src={flagship.images[0]}
                  alt={flagship.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[11px] text-[#6E6860] uppercase tracking-[0.12em]">
                    <span className="text-[#8A6518] font-medium">Signature Bouquet</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums text-[#111111]">★ {flagship.rating.toFixed(2)}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#111111] leading-snug group-hover:text-[#8A6518] transition-colors">
                    {flagship.title}
                  </h3>
                  <p className="text-xs text-[#5A554E] leading-relaxed">
                    {flagship.description}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#F0ECE4]">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-[#5A554E]">
                    <span className="inline-flex items-center gap-1.5">
                      <Check size={12} className="text-[#8A6518]" />
                      Mercerized Cotton
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Check size={12} className="text-[#8A6518]" />
                      Zero-Wilt Forever Stems
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-base font-semibold text-[#111111] tabular-nums">
                        ₹{flagship.price.toLocaleString('en-IN')}
                      </span>
                      {flagship.originalPrice && (
                        <span className="font-mono text-xs text-[#9C968D] line-through tabular-nums">
                          ₹{flagship.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>

                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#111111] group-hover:text-[#8A6518] inline-flex items-center gap-1">
                      <span>Customize & View</span>
                      <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </div>
            </button>
          </div>

          {/* 4-Card Curated Crochet Preview */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {fallbackGrid.map((item) => (
              <article
                key={item.id}
                onClick={() => onQuickView(item)}
                className="group bg-white border border-[#EBE7DF] hover:border-[#C5BEB2] overflow-hidden flex flex-col justify-between transition-colors cursor-pointer"
              >
                <div className="aspect-[4/3] w-full bg-[#F3EFE8] overflow-hidden border-b border-[#EBE7DF]">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-[#6E6860]">
                      <span className="uppercase tracking-[0.1em]">{item.categoryLabel}</span>
                      <span className="tabular-nums text-[#111111]">★ {item.rating.toFixed(2)}</span>
                    </div>
                    <h3 className="font-serif text-lg font-medium text-[#111111] leading-snug line-clamp-1 group-hover:text-[#8A6518] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6E6860] line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F0ECE4] space-y-2.5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono text-sm font-semibold text-[#111111] tabular-nums">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>
                      {item.originalPrice && (
                        <span className="font-mono text-[11px] text-[#9C968D] line-through tabular-nums">
                          ₹{item.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(item);
                      }}
                      className="w-full py-2 bg-white hover:bg-[#111111] text-[#111111] hover:text-white border border-[#111111] text-[11px] font-semibold tracking-[0.15em] uppercase transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Add to Bag
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Clean Bottom Strip to Browse Full Dedicated Crochet Page */}
        <div className="mt-8 pt-6 border-t border-[#EBE7DF] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#5A554E]">
          <p>
            Browse all <strong className="text-[#111111] font-medium tabular-nums">{crochetProducts.length} handmade crochet designs</strong> in our dedicated Crochet Studio page, or explore all keepsakes mixed below.
          </p>
          <button
            type="button"
            onClick={onOpenCrochetPage}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111111] hover:text-[#8A6518] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Browse All Crochet Designs</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
};
