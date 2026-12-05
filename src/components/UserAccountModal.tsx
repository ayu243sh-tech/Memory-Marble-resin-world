import React, { useState, useEffect } from 'react';
import { 
  X, 
  User as UserIcon, 
  Heart, 
  Package, 
  Clock, 
  MapPin, 
  ChevronRight, 
  CheckCircle2, 
  ShoppingBag, 
  LogOut, 
  Sparkles, 
  ShieldCheck,
  Truck,
  Gift,
  Mail
} from 'lucide-react';
import { Order, OrderStatus, CustomCommission, Product, CommissionStatus } from '../types';
import { User as FirebaseUser } from 'firebase/auth';
import { LoyaltyBadge } from './LoyaltyBadge';

interface UserAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  commissions: CustomCommission[];
  wishlistProducts: Product[];
  onRemoveWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  user: FirebaseUser | null;
  onSignInWithGoogle: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onOpenDropOffLocator?: () => void;
  initialTab?: 'commissions' | 'orders' | 'wishlist' | 'profile';
}

export const UserAccountModal: React.FC<UserAccountModalProps> = ({
  isOpen,
  onClose,
  orders,
  commissions,
  wishlistProducts,
  onRemoveWishlist,
  onAddToCart,
  user,
  onSignInWithGoogle,
  onSignOut,
  onOpenDropOffLocator,
  initialTab = 'commissions',
}) => {
  const [activeTab, setActiveTab] = useState<'commissions' | 'orders' | 'wishlist' | 'profile'>(initialTab);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const statusSteps: CommissionStatus[] = [
    'Order Placed',
    'Materials Received',
    'In Production',
    'Curing & Polishing',
    'Shipped'
  ];

  const orderSteps: { key: OrderStatus; label: string; description: string }[] = [
    {
      key: 'Processing',
      label: 'Processing',
      description: 'Order verified and queued for studio intake.',
    },
    {
      key: 'Casting',
      label: 'Casting',
      description: 'Pressed botanicals, photos, and optical resin poured into mold.',
    },
    {
      key: 'Curing',
      label: 'Curing',
      description: 'Multi-day archival curing and hand polishing in progress.',
    },
    {
      key: 'Shipped',
      label: 'Shipped',
      description: 'Packed in protective keepsake box and dispatched via courier.',
    },
    {
      key: 'Delivered',
      label: 'Delivered',
      description: 'Delivered safely to the recipient address.',
    },
  ];

  const getOrderStepIndex = (status: OrderStatus): number => {
    switch (status) {
      case 'Processing':
      case 'Materials Pending':
        return 0;
      case 'Casting':
      case 'In Production':
        return 1;
      case 'Curing':
        return 2;
      case 'Shipped':
        return 3;
      case 'Delivered':
        return 4;
      default:
        return 0;
    }
  };

  const getStepProgress = (currentStatus: CommissionStatus) => {
    const index = statusSteps.indexOf(currentStatus);
    if (index === -1) {
      if (currentStatus === 'Materials Shipped by Client') return 0.5;
      if (currentStatus === 'Quality Check') return 3.5;
      if (currentStatus === 'Delivered') return 5;
      return 1;
    }
    return index;
  };

  const handleGoogleSignIn = async () => {
    setIsSigningIn(true);
    setAuthError(null);
    try {
      await onSignInWithGoogle();
    } catch (err: any) {
      console.error('Sign in failed:', err);
      setAuthError(err.message || 'Google sign-in was interrupted. Please try again.');
    } finally {
      setIsSigningIn(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto">
      <div
        className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-[#DACFBF] overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with User Info & Sign-In/Out */}
        <div className="shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-5 border-b border-[#EAE3DA] bg-[#FAF8F5]">
          <div className="flex items-center gap-3">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName || 'User'}
                className="w-11 h-11 rounded-full border-2 border-[#DFC386] object-cover shadow-xs"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-11 h-11 rounded-full bg-[#FAF0E6] border border-[#DFC386] flex items-center justify-center text-[#8C5D23] font-serif font-bold text-base">
                {user?.displayName ? user.displayName.charAt(0).toUpperCase() : <UserIcon size={20} />}
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-xl font-semibold text-stone-900 leading-tight">
                  {user ? user.displayName || 'Cherished Collector' : 'My Keepsake Account'}
                </h3>
                {user && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-semibold">
                    <ShieldCheck size={11} /> Verified
                  </span>
                )}
              </div>
              <p className="text-xs text-stone-500 mt-0.5">
                {user ? user.email : 'Sign in to sync your custom commissions and orders'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            {user ? (
              <button
                onClick={onSignOut}
                className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Sign out of Firebase"
              >
                <LogOut size={13} />
                <span>Sign Out</span>
              </button>
            ) : (
              <button
                onClick={handleGoogleSignIn}
                disabled={isSigningIn}
                className="px-3.5 py-2 bg-white hover:bg-stone-50 text-stone-800 border border-[#DACFBF] rounded-lg text-xs font-semibold shadow-xs flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                {/* Google G SVG */}
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>{isSigningIn ? 'Connecting...' : 'Sign in with Google'}</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-200/50 cursor-pointer ml-1"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Guest Banner if not signed in */}
        {!user && (
          <div className="shrink-0 bg-[#FAF5EE] border-b border-[#DFC386]/60 px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-stone-700">
              <Sparkles size={14} className="text-[#8C5D23] shrink-0" />
              <span>Sign in with Google to securely persist your memory orders and track preservation progress in real-time.</span>
            </div>
            <button
              onClick={handleGoogleSignIn}
              disabled={isSigningIn}
              className="text-[#7D323E] font-semibold underline hover:text-[#5E252E] cursor-pointer self-start sm:self-auto shrink-0"
            >
              Sign in now &rarr;
            </button>
          </div>
        )}

        {authError && (
          <div className="shrink-0 bg-red-50 border-b border-red-200 px-6 py-2 text-xs text-red-700">
            {authError}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="shrink-0 flex border-b border-[#EAE3DA] bg-white px-4 sm:px-6 gap-4 sm:gap-6 text-xs font-medium overflow-x-auto min-w-0 max-w-full whitespace-nowrap">
          <button
            onClick={() => setActiveTab('commissions')}
            className={`py-3.5 border-b-2 transition-all cursor-pointer shrink-0 ${
              activeTab === 'commissions'
                ? 'border-[#7D323E] text-[#7D323E] font-semibold'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            Custom Keepsakes ({commissions.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`py-3.5 border-b-2 transition-all cursor-pointer shrink-0 ${
              activeTab === 'orders'
                ? 'border-[#7D323E] text-[#7D323E] font-semibold'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            Order Tracking ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('wishlist')}
            className={`py-3.5 border-b-2 transition-all cursor-pointer shrink-0 ${
              activeTab === 'wishlist'
                ? 'border-[#7D323E] text-[#7D323E] font-semibold'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            Saved Keepsakes ({wishlistProducts.length})
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`py-3.5 border-b-2 transition-all cursor-pointer shrink-0 ${
              activeTab === 'profile'
                ? 'border-[#7D323E] text-[#7D323E] font-semibold'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            Collector Profile
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
          {activeTab !== 'profile' && (
            <LoyaltyBadge orders={orders} commissions={commissions} variant="compact" />
          )}

          {/* TAB 1: Custom Commissions */}
          {activeTab === 'commissions' && (
            <div className="space-y-6">
              {commissions.length === 0 ? (
                <div className="text-center py-12 text-stone-500 space-y-2">
                  <div className="w-12 h-12 rounded-full bg-[#FAF0E6] text-[#8C5D23] mx-auto flex items-center justify-center">
                    <Clock size={20} />
                  </div>
                  <h4 className="font-serif text-base font-semibold text-stone-800">
                    No Custom Commissions Yet
                  </h4>
                  <p className="text-xs text-stone-500 max-w-sm mx-auto">
                    You haven't commissioned a custom flower resin, memorial, or sketch piece yet.
                  </p>
                </div>
              ) : (
                commissions.map((comm) => {
                  const progressIdx = getStepProgress(comm.status);

                  return (
                    <div
                      key={comm.id}
                      className="bg-[#FAF8F5] border border-[#DACFBF] rounded-xl p-4 sm:p-5 space-y-4"
                    >
                      {/* Top Row */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200/80 pb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-[#8C5D23]">
                              #{comm.orderNumber}
                            </span>
                            <span className="text-[10px] bg-[#E8DFD3] text-[#221B16] px-2 py-0.5 rounded-full font-medium">
                              {comm.status}
                            </span>
                          </div>
                          <h4 className="font-serif text-base font-semibold text-stone-900 mt-1">
                            {comm.serviceType}
                          </h4>
                        </div>
                        <div className="text-left sm:text-right">
                          <span className="text-xs text-stone-500 block">Est. Delivery</span>
                          <span className="font-medium text-xs text-stone-800">
                            {comm.estimatedDelivery}
                          </span>
                        </div>
                      </div>

                      {/* Stepper Progress Bar */}
                      <div>
                        <div className="text-[11px] font-semibold text-stone-600 mb-2">
                          Atelier Preservation Progress:
                        </div>
                        <div className="grid grid-cols-5 gap-1 text-center">
                          {statusSteps.map((stepName, idx) => {
                            const isCompleted = idx <= progressIdx;
                            const isCurrent = idx === Math.floor(progressIdx);

                            return (
                              <div key={stepName} className="flex flex-col items-center">
                                <div
                                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold mb-1 transition-colors ${
                                    isCompleted
                                      ? 'bg-[#7D323E] text-white shadow-xs'
                                      : 'bg-stone-200 text-stone-500'
                                  }`}
                                >
                                  {isCompleted ? <CheckCircle2 size={12} /> : idx + 1}
                                </div>
                                <span
                                  className={`text-[9px] leading-tight break-words ${
                                    isCurrent
                                      ? 'font-bold text-[#7D323E]'
                                      : isCompleted
                                      ? 'text-stone-700 font-medium'
                                      : 'text-stone-400'
                                  }`}
                                >
                                  {stepName}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Details Box */}
                      <div className="bg-white rounded-lg p-3 border border-stone-200 text-xs grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div>
                          <strong className="block text-stone-900 font-medium">Material Provided:</strong>
                          <span className="text-stone-600">{comm.materialType}</span>
                        </div>
                        <div>
                          <strong className="block text-stone-900 font-medium">Tracking Reference:</strong>
                          <span className="font-mono text-stone-700">{comm.trackingNumber || 'Slot reserved'}</span>
                        </div>
                        <div>
                          <strong className="block text-stone-900 font-medium">Total Value:</strong>
                          <span className="font-mono font-semibold text-stone-900">₹{comm.amount.toLocaleString('en-IN')}</span>
                        </div>
                      </div>

                      {/* Drop-off Locator prompt */}
                      {onOpenDropOffLocator && (
                        <div className="pt-1 flex items-center justify-between text-xs">
                          <button
                            onClick={onOpenDropOffLocator}
                            className="text-[#8C5D23] hover:text-[#7D323E] font-medium flex items-center gap-1 cursor-pointer"
                          >
                            <MapPin size={13} />
                            <span>Locate nearby drop-off courier hubs via Google Maps &rarr;</span>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* TAB 2: Real-Time Order Status Tracking */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-[#FDF2F4] border border-[#EBD6DA] text-[11px] text-[#575049]">
                <span className="flex items-center gap-2 font-medium text-[#1C1917]">
                  <Truck size={14} className="text-[#6E2A35] shrink-0" />
                  <span>
                    {user
                      ? 'Real-time studio order tracking synced via Cloud Firestore'
                      : 'Step-by-step order tracking · Sign in with Google for live cross-device sync'}
                  </span>
                </span>
                <span className="font-mono text-[#6B6259] tabular-nums shrink-0">
                  {orders.length} {orders.length === 1 ? 'order' : 'orders'}
                </span>
              </div>

              {orders.length === 0 ? (
                <div className="text-center py-12 text-stone-500 space-y-2">
                  <div className="w-12 h-12 rounded-full bg-[#FDF2F4] border border-[#EBD6DA] text-[#6E2A35] mx-auto flex items-center justify-center">
                    <Package size={20} />
                  </div>
                  <h4 className="font-serif text-base font-semibold text-stone-800">
                    No Shop Purchases Yet
                  </h4>
                  <p className="text-xs text-stone-500">
                    Browse our handcrafted resin boxes, jewelry, and fine art sketch catalog.
                  </p>
                </div>
              ) : (
                orders.map((ord) => {
                  const activeStepIdx = getOrderStepIndex(ord.status);
                  const activeStepMeta = orderSteps[activeStepIdx] || orderSteps[0];
                  const progressWidth = `${(activeStepIdx / (orderSteps.length - 1)) * 100}%`;

                  return (
                    <article
                      key={ord.id}
                      className="p-4 sm:p-5 bg-[#FDF2F4]/65 border border-[#EBD6DA] rounded-xl space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EBD6DA] pb-3 text-xs">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono font-bold text-[#1C1917] tabular-nums">
                            #{ord.orderNumber}
                          </span>
                          <span className="text-[#D8B0B8]" aria-hidden="true">·</span>
                          <span className="font-medium text-[#6E2A35]">
                            {activeStepMeta.label}
                          </span>
                          {ord.trackingNumber && (
                            <>
                              <span className="text-[#D8B0B8]" aria-hidden="true">·</span>
                              <span className="font-mono text-[11px] text-[#6B6259] tabular-nums">
                                {ord.trackingNumber}
                              </span>
                            </>
                          )}
                        </div>
                        <span className="text-[#6B6259] font-mono text-[11px] tabular-nums">
                          {ord.date || ord.createdAt}
                        </span>
                      </div>

                      {/* Step-by-Step Progress Indicator */}
                      <div className="bg-white rounded-lg p-3.5 sm:p-4 border border-[#EBD6DA] space-y-3">
                        <div className="relative pt-1">
                          {/* Track background */}
                          <div className="hidden sm:block absolute top-4 left-[10%] right-[10%] h-0.5 bg-[#EBD6DA]" />
                          {/* Active progress fill */}
                          <div
                            className="hidden sm:block absolute top-4 left-[10%] h-0.5 bg-[#6E2A35] transition-all duration-300"
                            style={{ width: `calc(${progressWidth} * 0.8)` }}
                          />

                          <div className="grid grid-cols-5 gap-1 relative z-10 text-center">
                            {orderSteps.map((step, idx) => {
                              const isCompleted = idx < activeStepIdx;
                              const isCurrent = idx === activeStepIdx;
                              const isDoneOrCurrent = idx <= activeStepIdx;

                              return (
                                <div key={step.key} className="flex flex-col items-center gap-1.5">
                                  <div
                                    className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-[10px] font-mono font-semibold transition-colors ${
                                      isCompleted
                                        ? 'bg-[#6E2A35] text-white'
                                        : isCurrent
                                        ? 'bg-white border-2 border-[#6E2A35] text-[#6E2A35]'
                                        : 'bg-[#F8E8EB] border border-[#EBD6DA] text-[#8C8276]'
                                    }`}
                                    aria-current={isCurrent ? 'step' : undefined}
                                  >
                                    {isCompleted ? <CheckCircle2 size={13} /> : idx + 1}
                                  </div>
                                  <span
                                    className={`text-[10px] sm:text-[11px] leading-tight ${
                                      isCurrent
                                        ? 'font-semibold text-[#6E2A35]'
                                        : isDoneOrCurrent
                                        ? 'font-medium text-[#1C1917]'
                                        : 'text-[#8C8276]'
                                    }`}
                                  >
                                    {step.label}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        <p className="text-[11px] text-[#575049] pt-2 border-t border-[#F3E1E5] flex flex-wrap items-center justify-between gap-2">
                          <span>
                            <strong className="text-[#1C1917] font-medium">Current Stage:</strong>{' '}
                            {activeStepMeta.description}
                          </span>
                          {ord.updatedAt && (
                            <span className="font-mono text-[10px] text-[#6B6259] tabular-nums">
                              Updated {new Date(ord.updatedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                            </span>
                          )}
                        </p>
                      </div>

                      {/* Order Items */}
                      <div className="space-y-1.5">
                        {ord.items.map((it) => (
                          <div key={it.product.id} className="flex items-center justify-between text-xs">
                            <span className="text-[#1C1917]">
                              {it.product.title}{' '}
                              <span className="text-[#6B6259] font-mono tabular-nums">×{it.quantity}</span>
                            </span>
                            <span className="font-mono tabular-nums text-[#575049]">
                              ₹{(it.product.price * it.quantity).toLocaleString('en-IN')}
                            </span>
                          </div>
                        ))}
                      </div>

                      {ord.premiumGiftWrapping && (
                        <div className="pt-2 border-t border-[#EBD6DA] text-xs text-[#575049] space-y-0.5">
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-[#1C1917]">Premium Gift Wrapping</span>
                            <span className="font-mono text-[#6E2A35] tabular-nums">
                              +₹{ord.giftWrappingFee || 249}
                            </span>
                          </div>
                          {ord.orderNote && (
                            <p className="text-[11px] text-[#6B6259]">{ord.orderNote}</p>
                          )}
                        </div>
                      )}

                      {ord.giftMessage && (
                        <div className="pt-2 border-t border-[#EBD6DA] text-xs text-[#575049]">
                          <span className="font-medium text-[#1C1917]">Gift Message:</span>{' '}
                          <span className="italic">&ldquo;{ord.giftMessage}&rdquo;</span>
                        </div>
                      )}

                      {ord.issuedGiftCards && ord.issuedGiftCards.length > 0 && (
                        <div className="pt-2 border-t border-[#EBD6DA] space-y-2 text-xs">
                          <span className="font-medium text-[#1C1917] flex items-center gap-1.5">
                            <Gift size={13} className="text-[#6E2A35]" />
                            Issued Digital Gift Cards
                          </span>
                          <div className="space-y-1.5">
                            {ord.issuedGiftCards.map((card) => {
                              const mailSubject = `Memory Marble Digital Gift Card (₹${card.amount.toLocaleString('en-IN')}) from ${card.senderName}`;
                              const mailBody = `Dear ${card.recipientName},\n\n${card.senderName} sent you a Memory Marble Digital Gift Card worth ₹${card.amount.toLocaleString('en-IN')}.\n\nRedemption Code: ${card.code}\n${card.message ? `\nMessage: "${card.message}"\n` : ''}\nApply this code at checkout on Memory Marble anytime.`;
                              return (
                                <div
                                  key={card.code}
                                  className="bg-white border border-[#EBD6DA] rounded-md px-3 py-2 flex flex-wrap items-center justify-between gap-2"
                                >
                                  <div className="space-y-0.5">
                                    <div className="flex items-center gap-2">
                                      <span className="font-mono font-semibold text-[#6E2A35] tabular-nums">
                                        {card.code}
                                      </span>
                                      <span className="text-[11px] text-[#6B6259]">
                                        {card.status} · {card.recipientEmail}
                                      </span>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <span className="font-mono font-semibold text-[#1C1917] tabular-nums">
                                      ₹{card.amount.toLocaleString('en-IN')}
                                    </span>
                                    <a
                                      href={`mailto:${encodeURIComponent(card.recipientEmail)}?subject=${encodeURIComponent(
                                        mailSubject
                                      )}&body=${encodeURIComponent(mailBody)}`}
                                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6E2A35] hover:underline"
                                    >
                                      <Mail size={12} />
                                      <span>Email</span>
                                    </a>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <div className="pt-2 border-t border-[#EBD6DA] flex justify-between text-xs font-semibold text-[#1C1917]">
                        <span>Total Paid ({ord.paymentMethod})</span>
                        <span className="font-mono tabular-nums">₹{ord.total.toLocaleString('en-IN')}</span>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          )}

          {/* TAB 3: Wishlist */}
          {activeTab === 'wishlist' && (
            <div className="space-y-4">
              {wishlistProducts.length === 0 ? (
                <div className="text-center py-12 text-stone-500 space-y-2">
                  <div className="w-12 h-12 rounded-full bg-[#FAF0E6] text-[#8C5D23] mx-auto flex items-center justify-center">
                    <Heart size={20} />
                  </div>
                  <h4 className="font-serif text-base font-semibold text-stone-800">
                    Your Wishlist is Empty
                  </h4>
                  <p className="text-xs text-stone-500">
                    Click the heart icon on any keepsake in the shop to save it for later.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {wishlistProducts.map((p) => (
                    <div
                      key={p.id}
                      className="p-3 bg-[#FAF8F5] border border-[#DACFBF] rounded-xl flex items-center gap-3"
                    >
                      <img
                        src={p.images[0]}
                        alt={p.title}
                        className="w-14 h-14 object-cover rounded-lg bg-stone-100 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <h5 className="font-serif text-sm font-semibold text-stone-900 truncate">
                          {p.title}
                        </h5>
                        <span className="font-mono text-xs font-semibold text-stone-700">
                          ₹{p.price.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1.5 shrink-0">
                        <button
                          onClick={() => onAddToCart(p)}
                          className="px-2.5 py-1.5 bg-[#2D241E] hover:bg-stone-800 text-white rounded text-[11px] font-semibold cursor-pointer"
                        >
                          Add to Bag
                        </button>
                        <button
                          onClick={() => onRemoveWishlist(p)}
                          className="text-[10px] text-stone-400 hover:text-stone-700 text-center cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: Collector Profile */}
          {activeTab === 'profile' && (
            <div className="space-y-4 text-xs">
              <LoyaltyBadge orders={orders} commissions={commissions} variant="full" />

              <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#DACFBF] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-stone-900 flex items-center gap-1.5">
                    <UserIcon size={14} className="text-[#8C5D23]" />
                    <span>Firebase Authenticated Collector</span>
                  </span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded font-mono">
                    Cloud Firestore Synced
                  </span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <span className="text-stone-500 block text-[11px]">Display Name</span>
                    <span className="text-stone-800 font-medium">{user?.displayName || 'Guest Collector'}</span>
                  </div>
                  <div>
                    <span className="text-stone-500 block text-[11px]">Email Address</span>
                    <span className="text-stone-800 font-medium">{user?.email || 'Not connected'}</span>
                  </div>
                  <div>
                    <span className="text-stone-500 block text-[11px]">User UID</span>
                    <span className="text-stone-800 font-mono text-[10px] truncate block">{user?.uid || 'guest-session'}</span>
                  </div>
                  <div>
                    <span className="text-stone-500 block text-[11px]">Atelier Membership</span>
                    <span className="text-stone-800 font-medium">Bespoke Heirloom Patron</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#DACFBF] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-stone-900 flex items-center gap-1.5">
                    <MapPin size={14} className="text-[#8C5D23]" />
                    <span>Primary Keepsake Shipping Address</span>
                  </span>
                  {orders[0]?.shippingAddress && (
                    <span className="text-[10px] bg-stone-200 px-2 py-0.5 rounded text-stone-700">
                      From Latest Order
                    </span>
                  )}
                </div>
                {orders[0]?.shippingAddress ? (
                  <div className="space-y-0.5">
                    <p className="text-stone-700 font-medium">{orders[0].shippingAddress.fullName}</p>
                    <p className="text-stone-600">
                      {orders[0].shippingAddress.street}
                      {orders[0].shippingAddress.apartment ? `, ${orders[0].shippingAddress.apartment}` : ''}
                    </p>
                    <p className="text-stone-600">
                      {orders[0].shippingAddress.city}, {orders[0].shippingAddress.state} — {orders[0].shippingAddress.postalCode}, {orders[0].shippingAddress.country}
                    </p>
                    <p className="text-stone-500">Phone: {orders[0].shippingAddress.phone}</p>
                  </div>
                ) : (
                  <p className="text-stone-500">
                    No shipping address saved yet. Your delivery details will appear here automatically after you place an order.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
