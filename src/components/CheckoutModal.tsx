import React, { useState, useEffect } from 'react';
import { X, Check, ShieldCheck, ArrowRight, CreditCard, Smartphone, Truck, Gift, Mail } from 'lucide-react';
import { CartItem, ShippingAddress, Order, IssuedGiftCard } from '../types';
import confetti from 'canvas-confetti';
import { User as FirebaseUser } from 'firebase/auth';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  appliedCoupon: string | null;
  discountAmount: number;
  onOrderCompleted: (order: Order) => void;
  initialAddress?: ShippingAddress;
  user?: FirebaseUser | null;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  appliedCoupon,
  discountAmount,
  onOrderCompleted,
  initialAddress,
  user,
}) => {
  const [step, setStep] = useState<'shipping' | 'payment' | 'success'>('shipping');
  
  const getAddressStorageKey = (uid?: string) => `mm_saved_address_${uid || 'guest'}`;

  const loadInitialAddress = (): ShippingAddress => {
    if (initialAddress) return initialAddress;
    try {
      const saved = localStorage.getItem(getAddressStorageKey(user?.uid));
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          fullName: parsed.fullName || user?.displayName || '',
          email: parsed.email || user?.email || '',
          phone: parsed.phone || '',
          street: parsed.street || '',
          apartment: parsed.apartment || '',
          city: parsed.city || '',
          state: parsed.state || '',
          postalCode: parsed.postalCode || '',
          country: parsed.country || 'India',
        };
      }
    } catch {
      // ignore storage errors
    }
    return {
      fullName: user?.displayName || '',
      email: user?.email || '',
      phone: '',
      street: '',
      apartment: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'India',
    };
  };

  // Shipping Form State
  const [address, setAddress] = useState<ShippingAddress>(loadInitialAddress);
  const [formError, setFormError] = useState<string | null>(null);

  const [giftMessage, setGiftMessage] = useState('');
  const [premiumGiftWrapping, setPremiumGiftWrapping] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'COD'>('UPI');
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  useEffect(() => {
    setAddress(loadInitialAddress());
  }, [user?.uid]);

  useEffect(() => {
    if (user) {
      setAddress((prev) => ({
        ...prev,
        fullName: prev.fullName || user.displayName || '',
        email: prev.email || user.email || '',
      }));
    }
  }, [user]);

  useEffect(() => {
    if (isOpen) {
      setStep('shipping');
      setCompletedOrder(null);
      setFormError(null);
      setGiftMessage('');
      setPremiumGiftWrapping(false);
    }
  }, [isOpen]);

  const allDigital =
    items.length > 0 && items.every((item) => item.product.customizationType === 'digital_gift_card');

  useEffect(() => {
    if (allDigital && paymentMethod === 'COD') {
      setPaymentMethod('UPI');
    }
  }, [allDigital, paymentMethod]);

  if (!isOpen) return null;

  const GIFT_WRAPPING_FEE = 249;
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingFee = allDigital || subtotal >= 1999 ? 0 : 150;
  const giftWrappingFee = premiumGiftWrapping ? GIFT_WRAPPING_FEE : 0;
  const total = Math.max(0, subtotal - discountAmount + shippingFee + giftWrappingFee);

  const createGiftCode = () => {
    const seg1 = Math.random().toString(36).substring(2, 6).toUpperCase();
    const seg2 = Math.floor(1000 + Math.random() * 9000);
    return `MM-GIFT-${seg1}-${seg2}`;
  };

  const handleContinueToPayment = () => {
    setFormError(null);
    if (!address.fullName.trim() || !address.email.trim() || !address.phone.trim()) {
      setFormError('Please enter your full name, email address, and phone number.');
      return;
    }
    if (!address.email.includes('@')) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!allDigital) {
      if (
        !address.street.trim() ||
        !address.city.trim() ||
        !address.state.trim() ||
        !/^\d{6}$/.test(address.postalCode.trim())
      ) {
        setFormError('Please complete your street address, city, state, and a valid 6-digit PIN code.');
        return;
      }
    }
    setStep('payment');
  };

  const handlePlaceOrder = () => {
    setFormError(null);
    if (paymentMethod === 'UPI' && (!upiId.trim() || !upiId.includes('@'))) {
      setFormError('Please enter a valid UPI ID (e.g. yourname@okicici).');
      return;
    }
    if (paymentMethod === 'Card') {
      const digits = cardNumber.replace(/\D/g, '');
      if (digits.length < 12 || !cardExpiry.trim() || cardCvv.trim().length < 3) {
        setFormError('Please enter valid card number, expiry date, and CVV.');
        return;
      }
    }

    try {
      localStorage.setItem(getAddressStorageKey(user?.uid), JSON.stringify(address));
    } catch {
      // ignore storage errors
    }

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const trimmedGiftMessage = giftMessage.trim();
      const orderNum = `MM-ORD-${Math.floor(1000 + Math.random() * 9000)}`;
      const nowIso = new Date().toISOString();

      const generatedGiftCards: IssuedGiftCard[] = [];
      items.forEach((item) => {
        if (item.product.customizationType === 'digital_gift_card') {
          for (let i = 0; i < item.quantity; i += 1) {
            const cardAmount = item.customOptions?.giftCardAmount || item.product.price;
            generatedGiftCards.push({
              code: createGiftCode(),
              amount: cardAmount,
              remainingBalance: cardAmount,
              recipientName: item.customOptions?.recipientName || 'Cherished Recipient',
              recipientEmail: item.customOptions?.recipientEmail || address.email,
              senderName: item.customOptions?.senderName || address.fullName,
              message: item.customOptions?.notes || trimmedGiftMessage || undefined,
              deliveryDate: item.customOptions?.deliveryDate || undefined,
              createdAt: nowIso,
              orderNumber: orderNum,
              status: item.customOptions?.deliveryDate ? 'Scheduled' : 'Sent via Email',
            });
          }
        }
      });

      const wrappingNote = premiumGiftWrapping
        ? 'Premium Gift Wrapping: Velvet-lined blush keepsake box, silk ribbon, wax seal & dried rose petal wrap.'
        : undefined;

      const newOrder: Order = {
        id: `ord-${Date.now()}`,
        orderNumber: orderNum,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        createdAt: nowIso,
        items: [...items],
        subtotal,
        shipping: shippingFee,
        discount: discountAmount,
        couponCode: appliedCoupon || undefined,
        total,
        status: allDigital ? 'Delivered' : 'Processing',
        shippingAddress: address,
        paymentMethod,
        trackingNumber: allDigital
          ? `EMAIL-DISPATCH-${Math.floor(100000 + Math.random() * 900000)}`
          : `DELHIVERY-${Math.floor(10000000 + Math.random() * 90000000)}`,
        ...(trimmedGiftMessage ? { giftMessage: trimmedGiftMessage } : {}),
        ...(premiumGiftWrapping
          ? {
              premiumGiftWrapping: true,
              giftWrappingFee,
              orderNote: wrappingNote,
            }
          : {}),
        ...(generatedGiftCards.length > 0 ? { issuedGiftCards: generatedGiftCards } : {}),
      };

      setCompletedOrder(newOrder);
      onOrderCompleted(newOrder);
      setStep('success');

      try {
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // ignore
      }
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto">
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#DACFBF] overflow-hidden my-auto max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-[#EAE3DA] bg-[#FAF8F5]">
          <div className="flex items-center gap-2">
            <span className="font-serif text-base sm:text-lg font-bold text-stone-900">
              {step === 'success' ? 'Order Confirmation' : 'Secure Checkout'}
            </span>
            <span className="text-[11px] sm:text-xs text-stone-400 font-mono hidden xs:inline">· 256-Bit SSL Encrypted</span>
          </div>
          {step !== 'success' && (
            <button
              onClick={onClose}
              className="p-1.5 text-stone-500 hover:text-stone-900 rounded-full hover:bg-stone-200/60 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-4 sm:p-6 flex-1">
          {step === 'shipping' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-stone-700">
                  1. {allDigital ? 'Billing & Dispatch Contact' : 'Shipping & Contact Information'}
                </h4>
                <span className="text-xs text-[#8C5D23] font-medium">
                  {allDigital ? 'Instant Email Delivery (FREE)' : 'Free domestic over ₹1,999'}
                </span>
              </div>

              {formError && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-800">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-stone-600 mb-1 font-medium">Full Name *</label>
                  <input
                    type="text"
                    placeholder="Your full name"
                    value={address.fullName}
                    onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block text-stone-600 mb-1 font-medium">Email Address *</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={address.email}
                    onChange={(e) => setAddress({ ...address, email: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block text-stone-600 mb-1 font-medium">Phone Number *</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={address.phone}
                    onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block text-stone-600 mb-1 font-medium">
                    Postal / PIN Code {!allDigital && '*'}
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="6-digit PIN code"
                    value={address.postalCode}
                    onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-stone-600 mb-1 font-medium">
                    Street Address {!allDigital && '*'}
                  </label>
                  <input
                    type="text"
                    placeholder="House / Flat No., Street, Locality"
                    value={address.street}
                    onChange={(e) => setAddress({ ...address, street: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block text-stone-600 mb-1 font-medium">
                    City {!allDigital && '*'}
                  </label>
                  <input
                    type="text"
                    placeholder="City"
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block text-stone-600 mb-1 font-medium">
                    State {!allDigital && '*'}
                  </label>
                  <input
                    type="text"
                    placeholder="State"
                    value={address.state}
                    onChange={(e) => setAddress({ ...address, state: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              {/* Premium Gift Wrapping Toggle */}
              <label
                htmlFor="checkout-premium-wrapping"
                className={`flex items-start gap-3 p-4 rounded-xl border transition-colors cursor-pointer ${
                  premiumGiftWrapping
                    ? 'bg-[#FDF2F4] border-[#6E2A35]'
                    : 'bg-white border-[#EBD6DA] hover:bg-[#FDF2F4]/60'
                }`}
              >
                <input
                  id="checkout-premium-wrapping"
                  type="checkbox"
                  checked={premiumGiftWrapping}
                  onChange={(e) => setPremiumGiftWrapping(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-[#D8B0B8] accent-[#6E2A35] cursor-pointer shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#1C1917]">
                      Premium Gift Wrapping
                    </span>
                    <span className="font-mono font-semibold text-[#6E2A35] tabular-nums shrink-0">
                      +₹{GIFT_WRAPPING_FEE}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#6B6259] leading-relaxed">
                    Velvet-lined blush keepsake box, silk satin ribbon, hand-stamped wax seal, and dried rose petal presentation for an elevated unboxing experience.
                  </p>
                </div>
              </label>

              {/* Optional Gift Message */}
              <div className="p-4 rounded-xl border border-[#EBD6DA] bg-[#FDF2F4] space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="checkout-gift-message"
                    className="flex items-center gap-1.5 font-medium text-[#1C1917]"
                  >
                    <Gift size={14} className="text-[#6E2A35]" />
                    <span>Add Gift Message</span>
                    <span className="text-[11px] font-normal text-[#6B6259]">(Optional)</span>
                  </label>
                  <span className="text-[11px] font-mono tabular-nums text-[#6B6259]">
                    {giftMessage.length}/250
                  </span>
                </div>
                <textarea
                  id="checkout-gift-message"
                  rows={3}
                  maxLength={250}
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  placeholder="Write a personal note to be printed on our archival blush keepsake card..."
                  className="w-full bg-white border border-[#EBD6DA] rounded-lg px-3 py-2 text-xs text-[#1C1917] placeholder:text-[#9C9286] focus:outline-none focus:border-[#6E2A35] resize-none"
                />
                <p className="text-[11px] text-[#6B6259]">
                  Complimentary archival note card included with gift orders.
                </p>
              </div>

              {/* Order Mini-Recap */}
              <div className="bg-[#FAF5EE] p-4 rounded-xl border border-[#DFC386]/50 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-stone-600">Subtotal ({items.length} items)</span>
                  <span className="font-mono tabular-nums font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount ({appliedCoupon})</span>
                    <span className="font-mono tabular-nums">-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                {premiumGiftWrapping && (
                  <div className="flex justify-between text-[#6E2A35]">
                    <span>Premium Gift Wrapping</span>
                    <span className="font-mono tabular-nums font-semibold">+₹{giftWrappingFee}</span>
                  </div>
                )}
                {giftMessage.trim() && (
                  <div className="flex justify-between text-[#6E2A35]">
                    <span>Gift Note Card</span>
                    <span className="font-medium">Included (Free)</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-stone-600">
                    {allDigital ? 'Digital Email Delivery' : 'Courier Shipping'}
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-emerald-700">
                    {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#EAE0D3] font-bold text-stone-900">
                  <span>Grand Total</span>
                  <span className="font-mono tabular-nums text-sm">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={handleContinueToPayment}
                  className="px-6 py-3 bg-[#2D241E] hover:bg-[#43362C] text-white rounded-lg text-xs font-semibold tracking-wider flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}

          {step === 'payment' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-stone-700">
                  2. Select Payment Gateway
                </h4>
                <button
                  onClick={() => {
                    setFormError(null);
                    setStep('shipping');
                  }}
                  className="text-xs text-[#7D323E] underline cursor-pointer"
                >
                  &larr; Back to Shipping
                </button>
              </div>

              {formError && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-800">
                  {formError}
                </div>
              )}

              {/* Payment Tabs */}
              <div className={`grid gap-3 text-xs ${allDigital ? 'grid-cols-2' : 'grid-cols-3'}`}>
                {[
                  { id: 'UPI', label: 'UPI / QR', icon: Smartphone, desc: 'GPay, PhonePe, Paytm' },
                  { id: 'Card', label: 'Credit / Debit', icon: CreditCard, desc: 'Visa, Mastercard, RuPay' },
                  ...(!allDigital
                    ? [{ id: 'COD', label: 'Cash on Delivery', icon: Truck, desc: 'Pay when delivered' }]
                    : []),
                ].map((m) => {
                  const Icon = m.icon;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id as any)}
                      className={`p-3.5 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                        paymentMethod === m.id
                          ? 'bg-[#FAF5EE] border-[#7D323E] text-[#7D323E] font-semibold ring-1 ring-[#7D323E]'
                          : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      <Icon size={18} className="mb-2" />
                      <span className="font-semibold block">{m.label}</span>
                      <span className="text-[10px] text-stone-500 font-normal">{m.desc}</span>
                    </button>
                  );
                })}
              </div>

              {/* Payment Fields */}
              <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#DACFBF] space-y-3 text-xs">
                {paymentMethod === 'UPI' && (
                  <div>
                    <label className="block text-stone-700 font-medium mb-1">
                      Enter UPI ID / VPA
                    </label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="yourname@okicici or mobile@upi"
                      className="w-full bg-white border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800 focus:outline-none focus:border-[#C5A059]"
                    />
                    <p className="text-[11px] text-stone-500 mt-1">
                      You will receive a payment request notification on your UPI app.
                    </p>
                  </div>
                )}

                {paymentMethod === 'Card' && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-stone-700 font-medium mb-1">Card Number</label>
                      <input
                        type="text"
                        placeholder="4532 0000 0000 0000"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full bg-white border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800 font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-stone-700 font-medium mb-1">Expiry (MM/YY)</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full bg-white border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-stone-700 font-medium mb-1">CVV</label>
                        <input
                          type="password"
                          placeholder="•••"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          maxLength={4}
                          className="w-full bg-white border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800 font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'COD' && (
                  <div className="space-y-2 text-stone-600">
                    <p>Pay with Cash or UPI upon courier arrival at your doorstep.</p>
                    <p className="text-[11px] text-stone-500">
                      Our dispatch team will place a quick phone verification call prior to packing.
                    </p>
                  </div>
                )}
              </div>

              {/* Pay Now Button */}
              <button
                onClick={handlePlaceOrder}
                disabled={isProcessing}
                className="w-full py-3.5 bg-[#7D323E] hover:bg-[#682833] text-white rounded-lg text-xs font-semibold tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                {isProcessing ? (
                  <span>Securing Order...</span>
                ) : (
                  <>
                    <ShieldCheck size={16} />
                    <span>Pay & Confirm Order · ₹{total.toLocaleString('en-IN')}</span>
                  </>
                )}
              </button>
            </div>
          )}

          {step === 'success' && completedOrder && (
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full mx-auto flex items-center justify-center">
                <Check size={32} />
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest text-[#8C5D23] font-bold font-mono">
                  Order Successfully Placed
                </span>
                <h3 className="font-serif text-3xl font-semibold text-stone-900 mt-1">
                  Thank You, {completedOrder.shippingAddress.fullName}!
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto mt-2">
                  Your order <strong>#{completedOrder.orderNumber}</strong> has been received by our Shahjahanpur studio. A confirmation has been sent to <strong>{completedOrder.shippingAddress.email}</strong>.
                </p>
              </div>

              {/* Receipt Summary */}
              <div className="bg-[#FAF8F5] rounded-xl p-5 border border-[#DACFBF] max-w-md mx-auto text-xs text-left space-y-2.5">
                <div className="flex justify-between border-b border-stone-200 pb-2">
                  <span className="text-stone-500">Tracking Code:</span>
                  <span className="font-mono font-semibold text-stone-800">{completedOrder.trackingNumber}</span>
                </div>
                <div className="flex justify-between border-b border-stone-200 pb-2">
                  <span className="text-stone-500">Items Ordered:</span>
                  <span className="font-semibold text-stone-800">{completedOrder.items.length} keepsake(s)</span>
                </div>
                <div className="flex justify-between border-b border-stone-200 pb-2">
                  <span className="text-stone-500">Payment:</span>
                  <span className="font-semibold text-stone-800">{completedOrder.paymentMethod} (Confirmed)</span>
                </div>
                {completedOrder.premiumGiftWrapping && (
                  <div className="border-b border-stone-200 pb-2 space-y-1">
                    <div className="flex justify-between">
                      <span className="text-stone-500">Premium Gift Wrapping:</span>
                      <span className="font-mono font-semibold text-[#6E2A35] tabular-nums">
                        +₹{completedOrder.giftWrappingFee || 249}
                      </span>
                    </div>
                    {completedOrder.orderNote && (
                      <p className="text-[11px] text-stone-600">{completedOrder.orderNote}</p>
                    )}
                  </div>
                )}
                {completedOrder.giftMessage && (
                  <div className="border-b border-stone-200 pb-2 space-y-1">
                    <span className="text-stone-500 block">Gift Message:</span>
                    <p className="text-stone-800 italic">&ldquo;{completedOrder.giftMessage}&rdquo;</p>
                  </div>
                )}
                <div className="flex justify-between pt-1 font-bold text-stone-900">
                  <span>Total Paid:</span>
                  <span className="font-mono tabular-nums text-sm">₹{completedOrder.total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {completedOrder.issuedGiftCards && completedOrder.issuedGiftCards.length > 0 && (
                <div className="bg-[#FDF2F4] rounded-xl p-5 border border-[#EBD6DA] max-w-md mx-auto text-left space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#1C1917] flex items-center gap-1.5">
                      <Gift size={14} className="text-[#6E2A35]" />
                      Digital Gift Cards Issued
                    </span>
                    <span className="text-[11px] font-medium text-[#6E2A35]">
                      {completedOrder.issuedGiftCards.length} Card(s)
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {completedOrder.issuedGiftCards.map((card) => {
                      const mailSubject = `You received a ₹${card.amount.toLocaleString('en-IN')} Memory Marble Gift Card from ${card.senderName}`;
                      const mailBody = `Dear ${card.recipientName},\n\n${card.senderName} has sent you a Memory Marble Digital Gift Card worth ₹${card.amount.toLocaleString('en-IN')}.\n\nRedemption Code: ${card.code}\n${card.message ? `\nPersonal Note: "${card.message}"\n` : ''}\nRedeem at checkout in the Memory Marble keepsake studio anytime — no expiry date.`;

                      return (
                        <div
                          key={card.code}
                          className="bg-white border border-[#EBD6DA] rounded-lg p-3 space-y-1.5 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono font-bold text-[#6E2A35] tabular-nums">
                              {card.code}
                            </span>
                            <span className="font-mono font-semibold text-[#1C1917] tabular-nums">
                              ₹{card.amount.toLocaleString('en-IN')}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#575049]">
                            {card.status === 'Scheduled' && card.deliveryDate
                              ? `Scheduled for ${card.deliveryDate} to `
                              : 'Dispatched via email to '}
                            <strong className="text-[#1C1917]">{card.recipientEmail}</strong>
                          </p>
                          <a
                            href={`mailto:${encodeURIComponent(card.recipientEmail)}?subject=${encodeURIComponent(
                              mailSubject
                            )}&body=${encodeURIComponent(mailBody)}`}
                            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#6E2A35] hover:underline pt-0.5"
                          >
                            <Mail size={12} />
                            <span>Send Email Copy</span>
                          </a>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-[#2D241E] hover:bg-[#43362C] text-white rounded-lg text-xs font-semibold cursor-pointer shadow-sm"
                >
                  Continue Browsing
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
