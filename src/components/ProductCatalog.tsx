import React, { useState, useMemo } from 'react';
import { Search, X, Scale, ArrowRight } from 'lucide-react';
import { Product, Category, StorePage } from '../types';
import { ProductCard } from './ProductCard';
import { ProductCompareModal } from './ProductCompareModal';

interface ProductCatalogProps {
  products: Product[];
  selectedCategory: Category | 'all';
  onSelectCategory: (category: Category | 'all') => void;
  wishlistIds: Set<string>;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenCollectionPage?: (page: Exclude<StorePage, 'home'>) => void;
}

type DiscoveryTab = 'all' | 'new' | 'resin' | 'crochet' | 'jewelry' | 'sketches' | 'giftcards';

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  searchQuery,
  onSearchChange,
  onOpenCollectionPage,
}) => {
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'newest' | 'rating'>('featured');
  const [showNewOnly, setShowNewOnly] = useState(false);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  const activeTab: DiscoveryTab = showNewOnly ? 'new' : selectedCategory;

  const handleSelectTab = (tab: DiscoveryTab) => {
    if (tab === 'new') {
      setShowNewOnly(true);
      onSelectCategory('all');
    } else {
      setShowNewOnly(false);
      onSelectCategory(tab);
    }
  };

  const filteredProducts = useMemo(() => {
    const matching = products.filter((prod) => {
      if (showNewOnly && !prod.isNewArrival) {
        return false;
      }
      if (!showNewOnly && selectedCategory !== 'all' && prod.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        return (
          prod.title.toLowerCase().includes(query) ||
          prod.description.toLowerCase().includes(query) ||
          prod.categoryLabel.toLowerCase().includes(query) ||
          prod.materials.some((m) => m.toLowerCase().includes(query))
        );
      }
      return true;
    });

    if (sortBy === 'featured' && selectedCategory === 'all' && !showNewOnly) {
      const categoryOrder: Category[] = ['resin', 'crochet', 'jewelry', 'sketches', 'giftcards'];
      const buckets = new Map<Category, Product[]>();
      categoryOrder.forEach((cat) => {
        buckets.set(
          cat,
          matching
            .filter((p) => p.category === cat)
            .sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0))
        );
      });
      const mixed: Product[] = [];
      let remaining = true;
      let idx = 0;
      while (remaining) {
        remaining = false;
        for (const cat of categoryOrder) {
          const list = buckets.get(cat) || [];
          if (idx < list.length) {
            mixed.push(list[idx]);
            remaining = true;
          }
        }
        idx++;
      }
      return mixed;
    }

    return [...matching].sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'newest') {
        return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
      }
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
    });
  }, [products, selectedCategory, showNewOnly, searchQuery, sortBy]);

  const displayedProducts = useMemo(() => {
    if (showAllProducts || searchQuery.trim() || selectedCategory !== 'all') {
      return filteredProducts;
    }
    return filteredProducts.slice(0, 10);
  }, [filteredProducts, showAllProducts, searchQuery, selectedCategory]);

  const compareProducts = useMemo(
    () =>
      compareIds
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [compareIds, products]
  );

  const handleToggleCompare = (product: Product) => {
    setCompareIds((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      }
      if (prev.length >= 2) {
        return prev;
      }
      return [...prev, product.id];
    });
  };

  const handleRemoveFromCompare = (productId: string) => {
    setCompareIds((prev) => {
      const next = prev.filter((id) => id !== productId);
      if (next.length === 0) {
        setIsCompareModalOpen(false);
      }
      return next;
    });
  };

  const tabs: { id: DiscoveryTab; label: string }[] = [
    { id: 'all', label: `All Mixed (${products.length})` },
    { id: 'new', label: 'New Arrivals' },
    { id: 'resin', label: 'Resin Keepsakes' },
    { id: 'crochet', label: 'Crochet Studio' },
    { id: 'jewelry', label: 'Jewelry' },
    { id: 'sketches', label: 'Sketches' },
    { id: 'giftcards', label: 'Gift Cards' },
  ];

  const dedicatedPageTarget: Exclude<StorePage, 'home'> | null =
    selectedCategory === 'resin' || selectedCategory === 'crochet' || selectedCategory === 'sketches'
      ? selectedCategory
      : null;

  return (
    <section id="shop-section" className="py-10 sm:py-14 bg-white border-t border-[#F2EFEA]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Palmonas Pill Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-7">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectTab(tab.id)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-[13px] transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  isActive
                    ? 'bg-[#EAE7E3] border-[#ADA8A0] text-[#111111] font-medium'
                    : 'bg-white border-[#DCD7CF] text-[#4A4640] hover:border-[#111111] font-normal'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Utility Row: Search, Sort & Open Full Collection Page */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs text-[#6E6860]">
            <span className="tabular-nums">
              Showing <strong className="text-[#111111] font-medium">{displayedProducts.length}</strong> of{' '}
              <strong className="text-[#111111] font-medium">{filteredProducts.length}</strong> keepsakes
            </span>
            {dedicatedPageTarget && onOpenCollectionPage && (
              <button
                type="button"
                onClick={() => onOpenCollectionPage(dedicatedPageTarget)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#B30068] hover:underline cursor-pointer"
              >
                <span>Open Full Page</span>
                <ArrowRight size={12} />
              </button>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative flex items-center bg-white border border-[#E2DDD5] rounded-md px-3 py-1.5 w-full sm:w-56 focus-within:border-[#111111] transition-colors">
              <Search size={14} className="text-[#8C847A] mr-2 shrink-0" />
              <input
                type="text"
                placeholder="Search keepsakes..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full text-xs text-[#111111] bg-transparent placeholder-[#8C847A] focus:outline-none min-w-0"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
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
                setSortBy(e.target.value as 'featured' | 'price-low' | 'price-high' | 'newest' | 'rating')
              }
              aria-label="Sort products"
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

        {/* Inline Compare Bar when items are selected */}
        {compareProducts.length > 0 && (
          <div className="mb-5 p-3.5 sm:px-5 bg-[#FAF8F4] border border-[#EBE7DF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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
                {compareProducts.length === 1 && (
                  <span className="text-xs text-[#6E6860]">
                    Select 1 more piece to compare
                  </span>
                )}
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
                className="px-4 py-1.5 bg-[#111111] hover:bg-[#2B2B2B] disabled:bg-[#E2DDD5] disabled:text-[#6E6860] text-white text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
              >
                Compare Side-by-Side
              </button>
            </div>
          </div>
        )}

        {/* 5-Column Palmonas Product Showcase Grid */}
        {displayedProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {displayedProducts.map((product) => (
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

            {/* Centered "View all" Button (Palmonas Style) */}
            {filteredProducts.length > 10 && !searchQuery.trim() && selectedCategory === 'all' && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllProducts((prev) => !prev)}
                  className="px-9 py-2.5 bg-white hover:bg-[#111111] text-[#111111] hover:text-white border border-[#C9C4BC] hover:border-[#111111] rounded text-sm font-normal transition-colors cursor-pointer"
                >
                  {showAllProducts ? 'Show Featured 10' : 'View all'}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16 bg-[#FAF8F4] border border-[#EBE7DF]">
            <p className="font-serif text-2xl text-[#111111] mb-2">
              No keepsakes match your filters
            </p>
            <p className="text-xs text-[#6E6860] mb-5">
              Try clearing your search or switching back to all collections.
            </p>
            <button
              onClick={() => {
                setShowNewOnly(false);
                onSelectCategory('all');
                onSearchChange('');
              }}
              className="px-6 py-2.5 bg-[#111111] text-white text-[11px] uppercase tracking-[0.16em] font-semibold hover:bg-[#2B2B2B] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Floating Desktop Quick Trigger when 2 items selected */}
      {compareProducts.length === 2 && !isCompareModalOpen && (
        <div className="fixed bottom-16 md:bottom-5 left-1/2 -translate-x-1/2 z-40">
          <button
            type="button"
            onClick={() => setIsCompareModalOpen(true)}
            className="flex items-center gap-2 bg-[#111111] hover:bg-[#2B2B2B] text-white px-5 py-2.5 shadow-lg text-[11px] uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Scale size={14} />
            <span>Compare Selected (2)</span>
          </button>
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      <ProductCompareModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        products={compareProducts}
        onRemoveProduct={handleRemoveFromCompare}
        onAddToCart={onAddToCart}
        onQuickView={onQuickView}
      />
    </section>
  );
};
