import React from 'react';
import { X, ShoppingBag, Check } from 'lucide-react';
import { Product } from '../types';

interface ProductCompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onRemoveProduct: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCompareModal: React.FC<ProductCompareModalProps> = ({
  isOpen,
  onClose,
  products,
  onRemoveProduct,
  onAddToCart,
  onQuickView,
}) => {
  if (!isOpen || products.length === 0) return null;

  const [first, second] = products;

  const rows: {
    label: string;
    render: (product: Product) => React.ReactNode;
  }[] = [
    {
      label: 'Price',
      render: (p) => (
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-base font-semibold text-[#1C1917] tabular-nums">
            ₹{p.price.toLocaleString('en-IN')}
          </span>
          {p.originalPrice && (
            <span className="font-mono text-xs text-[#9C9286] line-through tabular-nums">
              ₹{p.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>
      ),
    },
    {
      label: 'Rating',
      render: (p) => (
        <span className="text-xs text-[#1C1917] tabular-nums">
          ★ {p.rating.toFixed(2)} <span className="text-[#6B6259]">({p.reviewCount} reviews)</span>
        </span>
      ),
    },
    {
      label: 'Dimensions',
      render: (p) => <span className="text-xs text-[#575049] leading-relaxed">{p.dimensions}</span>,
    },
    {
      label: 'Materials',
      render: (p) => (
        <ul className="space-y-1 text-xs text-[#575049]">
          {p.materials.map((mat, i) => (
            <li key={i} className="flex items-start gap-1.5">
              <span className="text-[#8C6D3F]" aria-hidden="true">·</span>
              <span>{mat}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      label: 'Customization',
      render: (p) =>
        p.hasCustomization ? (
          <div className="space-y-1 text-xs">
            <span className="inline-flex items-center gap-1 font-medium text-[#6E2A35]">
              <Check size={13} /> Custom personalization included
            </span>
            {p.customizationPrompt && (
              <p className="text-[#6B6259] leading-relaxed">{p.customizationPrompt}</p>
            )}
          </div>
        ) : (
          <span className="text-xs text-[#6B6259]">Signature studio edition</span>
        ),
    },
    {
      label: 'Care',
      render: (p) => (
        <ul className="space-y-1 text-xs text-[#575049]">
          {p.careInstructions.map((care, i) => (
            <li key={i} className="flex items-start gap-1.5">
              <span className="text-[#8C6D3F]" aria-hidden="true">·</span>
              <span>{care}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      label: 'Availability',
      render: (p) => (
        <span className="text-xs text-[#1C1917] tabular-nums">
          {p.stock > 0 ? `In stock (${p.stock} slots)` : 'Made to order'}
        </span>
      ),
    },
  ];

  const renderColumnHeader = (product?: Product) => {
    if (!product) {
      return (
        <div className="h-full min-h-[180px] flex items-center justify-center border border-dashed border-[#E4C3CA] rounded-md bg-[#FDF2F4] p-6 text-center">
          <p className="text-xs text-[#6B6259]">
            Select one more keepsake from the catalog to compare side-by-side.
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-3">
        <div className="relative aspect-[4/3] rounded-md overflow-hidden bg-[#F8E8EB] border border-[#EBD6DA]">
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] text-[#8C6D3F] font-medium">
              {product.categoryLabel}
            </span>
            <button
              type="button"
              onClick={() => onRemoveProduct(product.id)}
              className="text-[11px] text-[#6B6259] hover:text-[#6E2A35] underline cursor-pointer"
            >
              Remove
            </button>
          </div>
          <h4 className="font-serif text-lg font-medium text-[#1C1917] leading-snug">
            {product.title}
          </h4>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              onAddToCart(product);
              onClose();
            }}
            className="flex-1 py-2 px-3 bg-[#1C1917] hover:bg-[#332E2A] text-[#FDF2F4] rounded-md text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <ShoppingBag size={13} />
            <span>Add to Bag</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onQuickView(product);
            }}
            className="py-2 px-3 bg-white hover:bg-[#FDF2F4] border border-[#E4C3CA] text-[#1C1917] rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            Details
          </button>
        </div>
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-md border border-[#EBD6DA] shadow-xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="compare-modal-title"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#EBD6DA] bg-[#FDF2F4]">
          <div>
            <h3 id="compare-modal-title" className="font-serif text-xl sm:text-2xl font-medium text-[#1C1917]">
              Compare Keepsakes
            </h3>
            <p className="text-xs text-[#6B6259]">
              Side-by-side materials, dimensions, and pricing
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="p-2 text-[#575049] hover:text-[#1C1917] rounded-md hover:bg-[#F8E8EB] transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Comparison Content */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-6">
          {/* Product Headers Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pb-6 border-b border-[#EBD6DA]">
            <div className="hidden sm:block sm:col-span-3 pt-2">
              <span className="text-xs font-medium text-[#6B6259]">Selected Pieces</span>
            </div>
            <div className="sm:col-span-4">{renderColumnHeader(first)}</div>
            <div className="sm:col-span-5">{renderColumnHeader(second)}</div>
          </div>

          {/* Specification Rows */}
          <div className="divide-y divide-[#F3E1E5]">
            {rows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 py-4 items-start"
              >
                <div className="sm:col-span-3">
                  <span className="text-xs font-medium text-[#1C1917]">{row.label}</span>
                </div>
                <div className="sm:col-span-4">
                  <span className="sm:hidden text-[11px] font-medium text-[#8C6D3F] block mb-1">
                    {first.title}
                  </span>
                  {row.render(first)}
                </div>
                <div className="sm:col-span-5">
                  {second ? (
                    <>
                      <span className="sm:hidden text-[11px] font-medium text-[#8C6D3F] block mb-1">
                        {second.title}
                      </span>
                      {row.render(second)}
                    </>
                  ) : (
                    <span className="text-xs text-[#9C9286]">—</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
