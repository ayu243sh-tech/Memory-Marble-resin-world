import React, { useState } from 'react';
import { X, Trash2, ArrowRight, ShieldCheck, ShoppingBag } from 'lucide-react';
import { CartItem, IssuedGiftCard } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  giftCards?: IssuedGiftCard[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: (appliedCoupon: string | null, discountAmount: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  giftCards = [],
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const allDigital =
    items.length > 0 && items.every((item) => item.product.customizationType === 'digital_gift_card');

  // Free shipping threshold ₹1,999 (Digital gift cards always ship free)
  const freeShippingThreshold = 1999;
  const isFreeShipping = allDigital || subtotal >= freeShippingThreshold || items.length === 0;
  const shippingAmount = isFreeShipping ? 0 : 150;
  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const matchedGiftCard = appliedCoupon
    ? giftCards.find(
        (card) => card.code.toUpperCase() === appliedCoupon.toUpperCase() && card.remainingBalance > 0
      )
    : undefined;

  // Coupon or Gift Card calculation
  let discountAmount = 0;
  if (appliedCoupon === 'MEMORY10') {
    discountAmount = Math.round(subtotal * 0.1);
  } else if (appliedCoupon === 'WELCOME5') {
    discountAmount = Math.min(subtotal, 250);
  } else if (matchedGiftCard) {
    discountAmount = Math.min(subtotal, matchedGiftCard.remainingBalance);
  }

  const grandTotal = Math.max(0, subtotal - discountAmount + shippingAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const code = couponCode.trim().toUpperCase();
    if (!code) return;

    const matchingCard = giftCards.find((card) => card.code.toUpperCase() === code);
    if (code === 'MEMORY10' || code === 'WELCOME5') {
      setAppliedCoupon(code);
      setCouponCode('');
    } else if (matchingCard) {
      if (matchingCard.remainingBalance <= 0) {
        setCouponError('This gift card balance has already been redeemed.');
        return;
      }
      setAppliedCoupon(matchingCard.code.toUpperCase());
      setCouponCode('');
    } else {
      setCouponError('Invalid code. Try MEMORY10 or a valid MM-GIFT-... code.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-md bg-[#FAF8F5] border-l border-[#DACFBF] shadow-2xl flex flex-col">
          
          {/* Drawer Header */}
          <div className="shrink-0 p-4 sm:p-6 bg-white border-b border-[#EAE3DA] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag size={20} className="text-[#8C5D23]" />
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-stone-900">
                Your Keepsake Bag ({items.reduce((s, i) => s + i.quantity, 0)})
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="shrink-0 px-4 sm:px-6 py-2.5 sm:py-3 bg-[#FAF5EE] border-b border-[#EAE0D3] text-xs">
            {isFreeShipping && subtotal > 0 ? (
              <span className="text-emerald-800 font-medium flex items-center gap-1.5">
                <span>
                  {allDigital
                    ? 'Digital E-Card · Instant Email Delivery (FREE)'
                    : 'Complimentary express courier shipping unlocked'}
                </span>
              </span>
            ) : (
              <div className="space-y-1.5">
                <span className="text-stone-600 block">
                  Add <strong className="text-stone-900 font-mono">₹{amountNeededForFreeShipping.toLocaleString('en-IN')}</strong> more to get <strong>Free Express Shipping</strong>
                </span>
                <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#7D323E] transition-all duration-300"
                    style={{ width: `${progressToFreeShipping}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-6 space-y-3 sm:space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#F5EFE9] mx-auto flex items-center justify-center text-stone-400">
                  <ShoppingBag size={26} />
                </div>
                <h4 className="font-serif text-lg text-stone-800">Your bag is empty</h4>
                <p className="text-xs text-stone-500 max-w-xs mx-auto">
                  Browse our preserved floral keepsakes, botanical jewelry, or custom sketches.
                </p>
                <button
                  onClick={onClose}
                  className="px-5 py-2 bg-[#2D241E] text-white text-xs font-semibold rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 bg-white rounded-xl border border-[#EAE3DA] shadow-2xs"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    className="w-18 h-18 object-cover rounded-lg bg-stone-100 border border-stone-200 shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h5 className="font-serif text-sm font-semibold text-stone-900 line-clamp-1">
                          {item.product.title}
                        </h5>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-stone-400 hover:text-[#7D323E] p-1 cursor-pointer transition-colors"
                          title="Remove item"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      {/* Customization Details if applied */}
                      {item.customOptions && (
                        <div className="mt-1 text-[11px] text-stone-500 space-y-0.5 bg-[#FAF6F0] p-1.5 rounded border border-[#EFE5D8]">
                          {item.customOptions.recipientEmail && (
                            <p className="truncate">
                              <strong>Recipient:</strong>{' '}
                              {item.customOptions.recipientName
                                ? `${item.customOptions.recipientName} (${item.customOptions.recipientEmail})`
                                : item.customOptions.recipientEmail}
                            </p>
                          )}
                          {item.customOptions.senderName && (
                            <p><strong>From:</strong> {item.customOptions.senderName}</p>
                          )}
                          {item.customOptions.deliveryDate ? (
                            <p><strong>Scheduled:</strong> {item.customOptions.deliveryDate}</p>
                          ) : item.product.customizationType === 'digital_gift_card' ? (
                            <p><strong>Delivery:</strong> Instant via Email</p>
                          ) : null}
                          {item.customOptions.yarnPalette && (
                            <p><strong>Yarn Palette:</strong> {item.customOptions.yarnPalette}</p>
                          )}
                          {item.customOptions.engravingText && (
                            <p><strong>Engraving / Tag:</strong> {item.customOptions.engravingText}</p>
                          )}
                          {item.customOptions.flowerColorTheme && (
                            <p><strong>Florals:</strong> {item.customOptions.flowerColorTheme}</p>
                          )}
                          {item.customOptions.foilType && item.customOptions.foilType !== 'none' && (
                            <p><strong>Foil:</strong> {item.customOptions.foilType.replace('_', ' ')}</p>
                          )}
                          {item.customOptions.photoName && (
                            <p className="truncate"><strong>Photo:</strong> {item.customOptions.photoName}</p>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-stone-100">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-stone-200 rounded-md bg-stone-50 overflow-hidden text-xs">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="px-2 py-0.5 text-stone-600 hover:bg-stone-200 cursor-pointer font-bold"
                        >
                          -
                        </button>
                        <span className="px-2 py-0.5 font-semibold font-mono tabular-nums text-stone-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="px-2 py-0.5 text-stone-600 hover:bg-stone-200 cursor-pointer font-bold"
                        >
                          +
                        </button>
                      </div>

                      <span className="text-xs font-semibold text-stone-900 font-mono tabular-nums">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>

                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer with Coupon & Checkout */}
          {items.length > 0 && (
            <div className="shrink-0 p-4 sm:p-6 bg-white border-t border-[#EAE3DA] space-y-3 sm:space-y-4">
              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Coupon or Gift Card (MM-GIFT-...)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="w-full bg-[#FAF8F5] border border-[#DACFBF] rounded-lg px-3 py-2 text-xs text-stone-800 focus:outline-none focus:border-[#C5A059] uppercase tracking-wider"
                  />
                  {appliedCoupon && (
                    <span className="absolute right-2 top-2 text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-bold">
                      {appliedCoupon} Active
                    </span>
                  )}
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                >
                  Apply
                </button>
              </form>

              {couponError && (
                <p className="text-[11px] text-[#7D323E]">{couponError}</p>
              )}

              {/* Subtotal Calculations */}
              <div className="space-y-1.5 text-xs text-stone-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums font-medium text-stone-900">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>
                      {matchedGiftCard
                        ? `Gift Card (${appliedCoupon})`
                        : `Coupon Discount (${appliedCoupon})`}
                    </span>
                    <span className="font-mono tabular-nums">-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>{allDigital ? 'Digital Email Delivery' : 'Express Courier Shipping'}</span>
                  <span className="font-mono tabular-nums font-medium text-stone-900">
                    {shippingAmount === 0 ? (
                      <span className="text-emerald-700 font-semibold">FREE</span>
                    ) : (
                      `₹${shippingAmount}`
                    )}
                  </span>
                </div>

                <div className="flex justify-between pt-2 border-t border-stone-200 text-sm font-semibold text-stone-900">
                  <span className="font-serif text-base">Estimated Total</span>
                  <span className="font-mono text-base tabular-nums font-bold">
                    ₹{grandTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Primary Checkout CTA */}
              <button
                onClick={() => onProceedToCheckout(appliedCoupon, discountAmount)}
                className="w-full py-3.5 bg-[#2D241E] hover:bg-[#43362C] text-[#FAF8F5] rounded-lg text-xs font-semibold tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={15} />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-stone-400">
                <ShieldCheck size={14} className="text-[#8C5D23]" />
                <span>Safe SSL Checkout · 100% Satisfaction Guarantee</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
