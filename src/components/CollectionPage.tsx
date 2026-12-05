import React, { useState, useMemo } from 'react';
import { Search, X, Scale, ArrowLeft, ArrowRight } from 'lucide-react';
import { Product, StorePage } from '../types';
import { ProductCard } from './ProductCard';
import { ProductCompareModal } from './ProductCompareModal';
import {
  resinCategoryImg,
  crochetRoseBouquetImg,
  sketchesCategoryImg,
} from '../data/mockData';

interface CollectionPageProps {
  page: Exclude<StorePage, 'home'>;
  products: Product[];
  wishlistIds: Set<string>;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onNavigatePage: (page: StorePage) => void;
  onNavigateAllMixed: () => void;
  onBookCommission: () => void;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
}

const PAGE_METADATA: Record<
  Exclude<StorePage, 'home'>,
  {
    kicker: string;
    title: string;
    subtitle: string;
    materialNote: string;
    leadTime: string;
    heroImage: string;
    heroAlt: string;
  }
> = {
  resin: {
    kicker: 'Archival Botanical Casting',
    title: 'Resin Keepsakes Collection',
    subtitle:
      'Preserved bridal garlands, memorial blooms, couple photographs, and functional decor cast in UV-stabilized museum-grade resin.',
    materialNote: 'Non-Yellowing Optical Resin',
    leadTime: '2–3 Weeks Curing',
    heroImage: resinCategoryImg,
    heroAlt: 'Memory Marble Resin Keepsakes Collection',
  },
  crochet: {
    kicker: 'Hand-Stitched Cotton Atelier',
    title: 'Crochet Studio Collection',
    subtitle:
      'Forever yarn bouquets, heirloom baby blankets, organic amigurumi companions, lace runners, and botanical market bags worked stitch by stitch.',
    materialNote: '100% Combed Mercerized Cotton',
    leadTime: '5–10 Days Stitchwork',
    heroImage: crochetRoseBouquetImg,
    heroAlt: 'Memory Marble Handcrafted Crochet Collection',
  },
  sketches: {
    kicker: '300gsm Cold-Press Cotton Paper',
    title: 'Sketches & Fine Art Collection',
    subtitle:
      'Lifelike hand-drawn graphite and sepia portraits, architectural wedding venue illustrations, gold-ink vows, and pastel heirloom art.',
    materialNote: 'Archival Cotton Rag & Charcoal',
    leadTime: '10–14 Days Hand-Drawn',
    heroImage: sketchesCategoryImg,
    heroAlt: 'Memory Marble Hand-Drawn Sketches & Fine Art Collection',
  },
};

export const CollectionPage: React.FC<CollectionPageProps> = ({
  page,
  products,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  onNavigatePage,
  onNavigateAllMixed,
  onBookCommission,
  searchQuery: externalSearchQuery,
  onSearchChange: externalOnSearchChange,
}) => {
  const [localSearchQuery, setLocalSearchQuery] = useState('');
  const searchQuery = externalSearchQuery !== undefined ? externalSearchQuery : localSearchQuery;
  const setSearchQuery = externalOnSearchChange || setLocalSearchQuery;
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'newest' | 'rating'>('featured');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  const meta = PAGE_METADATA[page];

  const pageProducts = useMemo(() => {
    return products
      .filter((prod) => {
        if (prod.category !== page) return false;
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase();
          return (
            prod.title.toLowerCase().includes(query) ||
            prod.description.toLowerCase().includes(query) ||
            prod.materials.some((m) => m.toLowerCase().includes(query))
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
        if (sortBy === 'rating') return b.rating - a.rating;
        return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
      });
  }, [products, page, searchQuery, sortBy]);

  const totalInCategory = useMemo(
    () => products.filter((p) => p.category === page).length,
    [products, page]
  );

  const lowestPrice = useMemo(() => {
    const prices = products.filter((p) => p.category === page).map((p) => p.price);
    return prices.length > 0 ? Math.min(...prices) : 0;
  }, [products, page]);

  const compareProducts = useMemo(
    () =>
      compareIds
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [compareIds, products]
  );

  const handleToggleCompare = (product: Product) => {
    setCompareIds((prev) => {
      if (prev.includes(product.id)) return prev.filter((id) => id !== product.id);
      if (prev.length >= 2) return prev;
      return [...prev, product.id];
    });
  };

  const handleRemoveFromCompare = (productId: string) => {
    setCompareIds((prev) => {
      const next = prev.filter((id) => id !== productId);
      if (next.length === 0) setIsCompareModalOpen(false);
      return next;
    });
  };

  const otherCollections: { id: Exclude<StorePage, 'home'>; label: string }[] = [
    { id: 'resin', label: 'Resin Keepsakes' },
    { id: 'crochet', label: 'Crochet Studio' },
    { id: 'sketches', label: 'Sketches & Art' },
  ];

  return (
    <div className="bg-white min-h-[70vh]">
      {/* Dedicated Collection Page Breadcrumb & Cross-Collection Links */}
      <div className="bg-[#FAF8F4] border-b border-[#EBE7DF]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-[#6E6860]">
            <button
              type="button"
              onClick={onNavigateAllMixed}
              className="inline-flex items-center gap-1.5 text-[#111111] hover:text-[#8A6518] font-medium transition-colors cursor-pointer"
            >
              <ArrowLeft size={13} />
              <span>All Mixed Keepsakes</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#8A6518] font-medium">{meta.title}</span>
          </div>

          <div className="flex items-center gap-4 overflow-x-auto whitespace-nowrap">
            {otherCollections.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCompareIds([]);
                  onNavigatePage(col.id);
                }}
                className={`transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  page === col.id
                    ? 'text-[#111111] font-semibold underline underline-offset-4 decoration-[#C59B38]'
                    : 'text-[#6E6860] hover:text-[#111111]'
                }`}
              >
                {col.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dedicated Collection Page Hero */}
      <section className="bg-[#FAF8F4] border-b border-[#EBE7DF]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#8A6518] font-medium">
                  <span>{meta.kicker}</span>
                  <span aria-hidden="true">·</span>
                  <span>Memory Marble Studio</span>
                </div>

                <h1 className="font-serif text-3xl sm:text-5xl text-[#111111] font-normal leading-tight tracking-tight text-balance">
                  {meta.title}
                </h1>

                <p className="text-sm sm:text-base text-[#5A554E] leading-relaxed max-w-2xl">
                  {meta.subtitle}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onBookCommission}
                    className="inline-flex items-center justify-center gap-2 bg-[#111111] hover:bg-[#2B2B2B] text-white px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Book Custom Order</span>
                    <ArrowRight size={14} />
                  </button>

                  <button
                    type="button"
                    onClick={onNavigateAllMixed}
                    className="inline-flex items-center justify-center bg-white hover:bg-[#111111] text-[#111111] hover:text-white border border-[#111111] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    View Mixed Storefront
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-[#EBE7DF] grid grid-cols-3 gap-4 sm:gap-6">
                <div>
                  <span className="block font-serif text-2xl text-[#111111] font-medium tabular-nums">
                    {totalInCategory}
                  </span>
                  <span className="text-xs text-[#6E6860] block">Handcrafted Designs</span>
                </div>
                <div>
                  <span className="block font-serif text-2xl text-[#111111] font-medium tabular-nums">
                    From ₹{lowestPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-[#6E6860] block">{meta.materialNote}</span>
                </div>
                <div>
                  <span className="block font-serif text-2xl text-[#111111] font-medium">
                    {meta.leadTime}
                  </span>
                  <span className="text-xs text-[#6E6860] block">Worldwide Dispatch</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[240px] sm:min-h-[300px] overflow-hidden border border-[#EBE7DF] bg-[#F3EFE8]">
                <img
                  src={meta.heroImage}
                  alt={meta.heroAlt}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collection Product Grid & Toolbar */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EBE7DF] mb-8">
            <p className="text-xs text-[#5A554E] tabular-nums">
              Showing <strong className="text-[#111111] font-medium">{pageProducts.length}</strong> of{' '}
              <strong className="text-[#111111] font-medium">{totalInCategory}</strong> pieces in{' '}
              {meta.title}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex items-center bg-white border border-[#E2DDD5] rounded-md px-3 py-1.5 w-full sm:w-64 focus-within:border-[#111111] transition-colors">
                <Search size={14} className="text-[#8C847A] mr-2 shrink-0" />
                <input
                  type="text"
                  placeholder={`Search ${page} designs...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-xs text-[#111111] bg-transparent placeholder-[#8C847A] focus:outline-none min-w-0"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-[#8C847A] hover:text-[#111111] ml-1 cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as 'featured' | 'price-low' | 'price-high' | 'newest' | 'rating'
                  )
                }
                aria-label="Sort collection products"
                className="bg-white border border-[#E2DDD5] rounded-md px-3 py-1.5 text-xs font-medium text-[#111111] focus:outline-none focus:border-[#111111] cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest Arrivals</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {compareProducts.length > 0 && (
            <div className="mb-6 p-3.5 sm:px-5 bg-[#FAF8F4] border border-[#EBE7DF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111111]">
                  <Scale size={14} className="text-[#8A6518]" />
                  <span className="tabular-nums">Compare ({compareProducts.length}/2)</span>
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {compareProducts.map((p) => (
                    <div
                      key={p.id}
                      className="inline-flex items-center gap-2 px-2.5 py-1 bg-white border border-[#EBE7DF] text-xs text-[#111111]"
                    >
                      <span className="max-w-[160px] truncate">{p.title}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveFromCompare(p.id)}
                        aria-label={`Remove ${p.title} from comparison`}
                        className="text-[#6E6860] hover:text-[#111111] cursor-pointer"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setCompareIds([])}
                  className="px-3 py-1.5 text-xs font-medium text-[#6E6860] hover:text-[#111111] cursor-pointer"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => setIsCompareModalOpen(true)}
                  disabled={compareProducts.length < 2}
                  className="px-4 py-1.5 bg-[#111111] hover:bg-[#2B2B2B] disabled:bg-[#E2DDD5] disabled:text-[#6E6860] text-white text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                >
                  Compare Side-by-Side
                </button>
              </div>
            </div>
          )}

          {pageProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {pageProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.has(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onQuickView={onQuickView}
                  onAddToCart={onAddToCart}
                  isCompared={compareIds.includes(product.id)}
                  onToggleCompare={handleToggleCompare}
                  compareDisabled={compareIds.length >= 2}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-[#FAF8F4] border border-[#EBE7DF]">
              <p className="font-serif text-2xl text-[#111111] mb-2">
                No pieces match &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-3 px-6 py-2.5 bg-[#111111] text-white text-[11px] uppercase tracking-[0.16em] font-semibold hover:bg-[#2B2B2B] cursor-pointer"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </section>

      <ProductCompareModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        products={compareProducts}
        onRemoveProduct={handleRemoveFromCompare}
        onAddToCart={onAddToCart}
        onQuickView={onQuickView}
      />
    </div>
  );
};
