import React, { useState } from 'react';
import { ArrowLeft, Search, CheckCircle2, AlertCircle, Package } from 'lucide-react';
import { User as FirebaseUser } from 'firebase/auth';
import { signInWithGoogle } from '../lib/firebase';
import { Order, CustomCommission } from '../types';
import { MemoryMarbleLogo } from './MemoryMarbleLogo';

interface LoginPageProps {
  user: FirebaseUser | null;
  onClose: () => void;
  onOpenAccountPortal: () => void;
  orders: Order[];
  commissions: CustomCommission[];
}

export const LoginPage: React.FC<LoginPageProps> = ({
  user,
  onClose,
  onOpenAccountPortal,
  orders,
  commissions,
}) => {
  const [activeTab, setActiveTab] = useState<'signin' | 'lookup'>('signin');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Guest Order / Commission Lookup
  const [lookupIdentifier, setLookupIdentifier] = useState('');
  const [lookupEmail, setLookupEmail] = useState('');
  const [lookupResult, setLookupResult] = useState<{
    type: 'order' | 'commission';
    item: any;
  } | null>(null);
  const [lookupError, setLookupError] = useState('');

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      await signInWithGoogle();
      setSuccessMsg('Signed in successfully.');
      setTimeout(() => {
        onOpenAccountPortal();
      }, 600);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Google sign-in could not be completed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuestLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError('');
    setLookupResult(null);

    const term = lookupIdentifier.trim().toLowerCase();
    const email = lookupEmail.trim().toLowerCase();

    if (!term || !email) {
      setLookupError('Enter both your Order / Commission reference number and email address.');
      return;
    }

    const foundCommission = commissions.find(
      (c) =>
        (c.orderNumber.toLowerCase() === term || c.id.toLowerCase() === term) &&
        c.clientEmail.toLowerCase() === email
    );

    if (foundCommission) {
      setLookupResult({ type: 'commission', item: foundCommission });
      return;
    }

    const foundOrder = orders.find(
      (o) =>
        (o.orderNumber.toLowerCase() === term || o.id.toLowerCase() === term) &&
        o.shippingAddress.email.toLowerCase() === email
    );

    if (foundOrder) {
      setLookupResult({ type: 'order', item: foundOrder });
      return;
    }

    setLookupError('No matching order or custom commission found for those details.');
  };

  return (
    <div className="min-h-screen bg-[#FDF2F4] flex flex-col">
      {/* Minimal Top Bar */}
      <header className="border-b border-[#E6E0D6] bg-[#FDF2F4]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#575049] hover:text-[#1C1917] transition-colors cursor-pointer"
          >
            <ArrowLeft size={15} />
            <span>Back to Store</span>
          </button>

          <MemoryMarbleLogo size="sm" variant="dark" />
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-12 sm:py-16">
        {user ? (
          <div className="w-full max-w-md bg-white border border-[#E6E0D6] rounded-md p-8 text-center space-y-5">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName || 'Collector'}
                className="w-16 h-16 rounded-full mx-auto object-cover border border-[#E6E0D6]"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-16 h-16 rounded-full mx-auto bg-[#F4F1EB] border border-[#E6E0D6] flex items-center justify-center font-serif text-xl text-[#1C1917]">
                {user.displayName?.charAt(0).toUpperCase() || 'M'}
              </div>
            )}

            <div className="space-y-1">
              <span className="text-xs font-medium text-[#8C6D3F]">Signed In</span>
              <h1 className="font-serif text-2xl text-[#1C1917]">
                {user.displayName || 'Collector'}
              </h1>
              <p className="text-xs font-mono text-[#6B6259]">{user.email}</p>
            </div>

            <p className="text-xs text-[#575049] leading-relaxed">
              Your custom floral preservation commissions, shipping details, and saved keepsakes are synced to your account.
            </p>

            <div className="space-y-2.5 pt-2">
              <button
                onClick={onOpenAccountPortal}
                className="w-full py-2.5 px-4 bg-[#1C1917] hover:bg-[#332E2A] text-[#FAF9F6] text-xs font-medium rounded-md transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <Package size={15} />
                <span>Open Account & Orders</span>
              </button>
              <button
                onClick={onClose}
                className="w-full py-2.5 px-4 bg-white hover:bg-[#FDF2F4] border border-[#D4CCC0] text-[#1C1917] text-xs font-medium rounded-md transition-colors cursor-pointer"
              >
                Return to Collections
              </button>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Context */}
            <div className="lg:col-span-5 space-y-6 pt-2">
              <div className="space-y-2">
                <span className="text-xs text-[#8C6D3F] font-medium block">
                  Collector Portal
                </span>
                <h1 className="font-serif text-3xl text-[#1C1917] font-normal">
                  Sign In & Order Tracking
                </h1>
                <p className="text-xs sm:text-sm text-[#575049] leading-relaxed">
                  Access your custom preservation timeline, saved wishlist, and past catalog orders.
                </p>
              </div>

              <div className="divide-y divide-[#E6E0D6] border-y border-[#E6E0D6] text-xs">
                <div className="py-3.5">
                  <h2 className="font-medium text-[#1C1917]">Live Curing Milestones</h2>
                  <p className="text-[#6B6259] mt-0.5">
                    Monitor petal dehydration, pouring, and final polish updates.
                  </p>
                </div>
                <div className="py-3.5">
                  <h2 className="font-medium text-[#1C1917]">Pre-Filled Checkout</h2>
                  <p className="text-[#6B6259] mt-0.5">
                    Save your contact details across custom commissions and ready pieces.
                  </p>
                </div>
                <div className="py-3.5">
                  <h2 className="font-medium text-[#1C1917]">Guest Reference Lookup</h2>
                  <p className="text-[#6B6259] mt-0.5">
                    Check order status directly using your reference number and email.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Clean 2-Tab Card */}
            <div className="lg:col-span-7 bg-white border border-[#E6E0D6] rounded-md overflow-hidden">
              <div className="grid grid-cols-2 border-b border-[#E6E0D6] bg-[#FDF2F4] text-xs font-medium">
                <button
                  onClick={() => {
                    setActiveTab('signin');
                    setErrorMsg(null);
                  }}
                  className={`py-3.5 text-center transition-colors cursor-pointer ${
                    activeTab === 'signin'
                      ? 'bg-white text-[#1C1917] border-b-2 border-[#6E2A35]'
                      : 'text-[#6B6259] hover:text-[#1C1917]'
                  }`}
                >
                  Client Sign In
                </button>
                <button
                  onClick={() => {
                    setActiveTab('lookup');
                    setErrorMsg(null);
                  }}
                  className={`py-3.5 text-center transition-colors cursor-pointer ${
                    activeTab === 'lookup'
                      ? 'bg-white text-[#1C1917] border-b-2 border-[#6E2A35]'
                      : 'text-[#6B6259] hover:text-[#1C1917]'
                  }`}
                >
                  Track Order
                </button>
              </div>

              <div className="p-6 sm:p-8">
                {errorMsg && (
                  <div className="mb-5 p-3 rounded-md bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2">
                    <AlertCircle size={15} className="shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {successMsg && (
                  <div className="mb-5 p-3 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start gap-2">
                    <CheckCircle2 size={15} className="shrink-0 mt-0.5" />
                    <span>{successMsg}</span>
                  </div>
                )}

                {activeTab === 'signin' ? (
                  <div className="space-y-6">
                    <div className="space-y-1.5">
                      <h2 className="font-serif text-xl text-[#1C1917]">
                        Continue with Google
                      </h2>
                      <p className="text-xs text-[#6B6259] leading-relaxed">
                        Sign in securely with your Google account to sync your custom commissions, catalog orders, and saved keepsakes across devices.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleGoogleSignIn}
                      disabled={isLoading}
                      className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-md border border-[#D4CCC0] bg-white hover:bg-[#FDF2F4] text-[#1C1917] font-medium text-xs sm:text-sm transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="#4285F4"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                        />
                      </svg>
                      <span>{isLoading ? 'Signing in...' : 'Sign in with Google'}</span>
                    </button>

                    <div className="pt-4 border-t border-[#EFECE6] flex items-center justify-between text-xs text-[#6B6259]">
                      <span>Looking up a single order?</span>
                      <button
                        type="button"
                        onClick={() => setActiveTab('lookup')}
                        className="text-[#6E2A35] font-medium hover:underline cursor-pointer"
                      >
                        Track without signing in &rarr;
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div className="space-y-1">
                      <h2 className="font-serif text-xl text-[#1C1917]">
                        Guest Order & Commission Lookup
                      </h2>
                      <p className="text-xs text-[#6B6259]">
                        Check live production status using your reference number and booking email.
                      </p>
                    </div>

                    <form onSubmit={handleGuestLookup} className="space-y-4">
                      <div>
                        <label className="block text-xs font-medium text-[#1C1917] mb-1">
                          Order or Commission #
                        </label>
                        <div className="relative">
                          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8276]" />
                          <input
                            type="text"
                            required
                            value={lookupIdentifier}
                            onChange={(e) => setLookupIdentifier(e.target.value)}
                            placeholder="e.g. MM-CUST-1048 or MM-ORD-8831"
                            className="w-full pl-9 pr-3 py-2 bg-[#FDF2F4] border border-[#E6E0D6] rounded-md text-xs text-[#1C1917] focus:outline-none focus:border-[#6E2A35]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#1C1917] mb-1">
                          Booking Email
                        </label>
                        <input
                          type="email"
                          required
                          value={lookupEmail}
                          onChange={(e) => setLookupEmail(e.target.value)}
                          placeholder="radhika@example.com"
                          className="w-full px-3 py-2 bg-[#FDF2F4] border border-[#E6E0D6] rounded-md text-xs text-[#1C1917] focus:outline-none focus:border-[#6E2A35]"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 px-4 bg-[#1C1917] hover:bg-[#332E2A] text-[#FAF9F6] font-medium rounded-md text-xs transition-colors cursor-pointer"
                      >
                        Check Status
                      </button>
                    </form>

                    {lookupError && (
                      <div className="p-3 rounded-md bg-amber-50 border border-amber-200 text-amber-900 text-xs">
                        {lookupError}
                      </div>
                    )}

                    {lookupResult && (
                      <div className="p-4 rounded-md bg-[#FDF2F4] border border-[#E6E0D6] space-y-2 text-xs">
                        <div className="flex items-center justify-between pb-2 border-b border-[#E6E0D6]">
                          <span className="font-mono font-medium text-[#1C1917]">
                            #{lookupResult.item.orderNumber}
                          </span>
                          <span className="font-medium text-[#6E2A35]">
                            {lookupResult.item.status}
                          </span>
                        </div>
                        {lookupResult.type === 'commission' ? (
                          <div className="space-y-1 text-[#575049]">
                            <p>Service: {lookupResult.item.serviceType}</p>
                            <p>Material: {lookupResult.item.materialType}</p>
                            <p>Est. Completion: {lookupResult.item.estimatedDelivery}</p>
                          </div>
                        ) : (
                          <div className="space-y-1 text-[#575049]">
                            <p className="font-mono tabular-nums">
                              Total: ₹{lookupResult.item.total?.toLocaleString('en-IN')}
                            </p>
                            <p>Items: {lookupResult.item.items?.length || 0} pieces</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
