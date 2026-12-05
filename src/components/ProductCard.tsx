import React, { useState } from 'react';
import { Heart, Plus, Check, Scale, Percent } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  isCompared?: boolean;
  onToggleCompare?: (product: Product) => void;
  compareDisabled?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  isCompared = false,
  onToggleCompare,
  compareDisabled = false,
}) => {
  const [added, setAdded] = useState(false);

  const isGiftCard = product.customizationType === 'digital_gift_card';
  const secondaryImage =
    product.images.length > 1 && product.images[1] !== product.images[0]
      ? product.images[1]
      : null;

  const offerPrice = Math.round(product.price * 0.9);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isGiftCard) {
      onQuickView(product);
      return;
    }
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article
      onClick={() => onQuickView(product)}
      className={`group flex flex-col bg-white border transition-colors duration-200 overflow-hidden cursor-pointer ${
        isCompared
          ? 'border-[#111111] ring-1 ring-[#111111]/20'
          : 'border-[#EBEBEB] hover:border-[#D4CFC6]'
      }`}
    >
      {/* Square #F7F7F7 Image Container with Secondary Hover Swap & Clean Heart Icon */}
      <div className="relative aspect-square bg-[#F7F7F7] overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.title}
          className={`w-full h-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.04] ${
            secondaryImage ? 'group-hover:opacity-0' : ''
          }`}
          referrerPolicy="no-referrer"
        />

        {secondaryImage && (
          <img
            src={secondaryImage}
            alt={`${product.title} alternate view`}
            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out group-hover:scale-[1.04]"
            referrerPolicy="no-referrer"
          />
        )}

        {/* Minimal Outline Heart Button (Top-Right) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          aria-label={isWishlisted ? 'Remove from saved' : 'Save keepsake'}
          className={`absolute top-2.5 right-2.5 z-10 p-1.5 rounded-full transition-colors cursor-pointer ${
            isWishlisted
              ? 'text-[#B30068] bg-white/90'
              : 'text-[#333333] hover:text-[#111111] bg-white/75 hover:bg-white'
          }`}
        >
          <Heart size={16} strokeWidth={1.6} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Exact Palmonas Bottom Card Metadata */}
      <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between gap-2 bg-white">
        <div className="space-y-2">
          {/* Price + Strikethrough + Square Dark '+' Quick-Add Button */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-1.5 min-w-0">
              <span className="text-sm sm:text-[15px] font-bold text-[#111111] font-sans tabular-nums">
                {isGiftCard ? '₹1,000+' : `₹${product.price.toLocaleString('en-IN')}`}
              </span>
              {product.originalPrice && (
                <span className="text-xs sm:text-[13px] text-[#7D7974] line-through font-sans tabular-nums truncate">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleAdd}
              disabled={added}
              aria-label={isGiftCard ? 'Select gift card amount' : `Add ${product.title} to bag`}
              title={isGiftCard ? 'Customize Gift Card' : 'Quick Add to Bag'}
              className="w-8 h-8 rounded bg-[#111111] hover:bg-[#2B2B2B] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              {added ? <Check size={15} strokeWidth={2} /> : <Plus size={16} strokeWidth={2} />}
            </button>
          </div>

          {/* Offer Price Tag ("Get it for ₹X with offers") */}
          {!isGiftCard && (
            <div className="inline-flex items-center gap-1 bg-[#F7F6DE] border border-[#E6E3BA] rounded-full px-2 py-0.5 max-w-full">
              <span className="w-3.5 h-3.5 rounded-full bg-[#B5AF57] text-white flex items-center justify-center shrink-0">
                <Percent size={8} strokeWidth={2.5} />
              </span>
              <span className="text-[10px] text-[#35332A] font-medium truncate tabular-nums">
                Get it for <strong className="font-semibold">₹{offerPrice.toLocaleString('en-IN')}</strong> with offers
              </span>
            </div>
          )}
        </div>

        {/* Single-Line Product Title + Optional Subtle Compare Trigger */}
        <div className="pt-0.5 space-y-1">
          <h3 className="text-xs sm:text-[13px] font-normal text-[#222222] leading-snug truncate group-hover:text-[#111111]">
            {product.title}
          </h3>

          {onToggleCompare && (
            <div className="flex items-center justify-between pt-1 opacity-80 group-hover:opacity-100 transition-opacity">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (!compareDisabled || isCompared) {
                    onToggleCompare(product);
                  }
                }}
                disabled={compareDisabled && !isCompared}
                className={`inline-flex items-center gap-1 text-[10px] transition-colors whitespace-nowrap ${
                  isCompared
                    ? 'text-[#B30068] font-medium cursor-pointer'
                    : compareDisabled
                    ? 'text-[#C2BCB2] cursor-not-allowed'
                    : 'text-[#8C877F] hover:text-[#111111] cursor-pointer'
                }`}
              >
                <Scale size={10} />
                <span>{isCompared ? 'Comparing' : 'Compare'}</span>
              </button>
              <span className="text-[10px] text-[#8C877F] tabular-nums">
                ★ {product.rating.toFixed(1)}
              </span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
