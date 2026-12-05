import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  MapPin,
  Store,
  Heart,
  User,
  ShoppingCart,
  ChevronDown,
  Menu,
  X,
  Check,
} from 'lucide-react';
import { User as FirebaseUser } from 'firebase/auth';
import { Category, StorePage } from '../types';

interface HeaderProps {
  activePage: StorePage;
  onNavigatePage: (page: StorePage) => void;
  cartCount: number;
  wishlistCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
  onOpenLogin: () => void;
  onNavigateHome: () => void;
  onNavigateShop: (category?: Category | 'all') => void;
  onNavigateCustomPortal: () => void;
  onNavigateAbout: () => void;
  onOpenDropOffLocator: () => void;
  onOpenPackagingGuide: () => void;
  user?: FirebaseUser | null;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  onNavigatePage,
  cartCount,
  wishlistCount,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onOpenLogin,
  onNavigateHome,
  onNavigateShop,
  onNavigateCustomPortal,
  onNavigateAbout,
  onOpenDropOffLocator,
  onOpenPackagingGuide,
  user,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isPincodeOpen, setIsPincodeOpen] = useState(false);
  const [pincodeInput, setPincodeInput] = useState(() => {
    try {
      return localStorage.getItem('mm_pincode') || '';
    } catch {
      return '';
    }
  });
  const [savedPincode, setSavedPincode] = useState(() => {
    try {
      return localStorage.getItem('mm_pincode') || '';
    } catch {
      return '';
    }
  });
  const [pincodeStatus, setPincodeStatus] = useState<string>('');
  const [heartBeatTick, setHeartBeatTick] = useState(0);
  const [isBeating, setIsBeating] = useState(false);
  const isFirstRender = useRef(true);
  const pincodeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setHeartBeatTick((t) => t + 1);
    setIsBeating(true);
    const timer = setTimeout(() => setIsBeating(false), 650);
    return () => clearTimeout(timer);
  }, [wishlistCount]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (pincodeRef.current && !pincodeRef.current.contains(e.target as Node)) {
        setIsPincodeOpen(false);
      }
    };
    if (isPincodeOpen) {
      document.addEventListener('mousedown', handleOutside);
    }
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isPincodeOpen]);

  const handlePincodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincodeInput.replace(/\D/g, '').slice(0, 6);
    if (cleaned.length !== 6) {
      setPincodeStatus('Please enter a valid 6-digit Indian pincode.');
      return;
    }
    setSavedPincode(cleaned);
    setPincodeInput(cleaned);
    try {
      localStorage.setItem('mm_pincode', cleaned);
    } catch {
      // ignore storage errors
    }
    setPincodeStatus(
      `Express insured delivery available to ${cleaned} (3–5 business days after studio crafting).`
    );
  };

  const handleSearchFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  const segmentedPages: { id: StorePage; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'resin', label: 'Resin' },
    { id: 'crochet', label: 'Crochet' },
    { id: 'sketches', label: 'Sketches' },
  ];

  return (
    <header className="relative z-40 w-full bg-white border-b border-[#EBE7DF]">
      {showAnnouncement && (
        <div className="w-full bg-[#111111] text-white text-[10px] sm:text-[11px] tracking-[0.15em] uppercase py-2 px-8 relative flex items-center justify-center text-center">
          <p className="truncate">
            Complimentary Insured Shipping Above ₹1,999 &nbsp;·&nbsp; Use Code:{' '}
            <strong className="font-semibold text-[#F8E7BA]">MEMORY10</strong> for 10% Off
          </p>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-1 cursor-pointer"
          >
            <X size={13} />
          </button>
        </div>
      )}
      {/* Row 1: Wordmark + Wide Search Input + Right Utility Icons */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Left: Mobile Menu + Minimalist Tracked Brand Wordmark + Search Bar */}
        <div className="flex items-center gap-4 lg:gap-7 flex-1 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 -ml-1.5 text-[#1C1917] hover:text-[#6E2A35] transition-colors cursor-pointer shrink-0"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <button
            type="button"
            onClick={onNavigateHome}
            className="text-left cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1917]"
          >
            <span className="font-sans text-[15px] sm:text-[17px] font-normal tracking-[0.28em] text-[#1C1917] uppercase select-none">
              Memory Marble
            </span>
          </button>

          <form
            onSubmit={handleSearchFormSubmit}
            className="hidden md:flex items-center w-full max-w-[420px] border border-[#E5E2DC] rounded-md px-3.5 py-2 bg-white focus-within:border-[#1C1917] transition-colors"
          >
            <input
              type="text"
              placeholder="Search keepsakes, resin, crochet..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search products"
              className="w-full text-[13px] text-[#1C1917] bg-transparent placeholder-[#8C847A] focus:outline-none min-w-0"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="text-[#8C847A] hover:text-[#1C1917] mr-2 cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
            <button
              type="submit"
              aria-label="Submit search"
              className="text-[#6B6259] hover:text-[#1C1917] transition-colors cursor-pointer shrink-0"
            >
              <Search size={17} strokeWidth={1.6} />
            </button>
          </form>
        </div>

        {/* Right: Enter Pincode + Store Locator + Wishlist + Account + Cart */}
        <div className="flex items-center gap-3.5 sm:gap-5 shrink-0">
          {/* Pincode Check Trigger */}
          <div ref={pincodeRef} className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setIsPincodeOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1C1917] hover:text-[#6E2A35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Check Delivery Pincode"
            >
              <MapPin size={15} strokeWidth={2} className="text-[#1C1917]" />
              <span className="tabular-nums">
                {savedPincode ? savedPincode : 'Enter Pincode'}
              </span>
            </button>

            {isPincodeOpen && (
              <div className="absolute right-0 top-full mt-2.5 w-72 bg-white border border-[#E5E0D8] rounded-md shadow-xl p-4 z-50 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#1C1917]">
                    Delivery &amp; Studio Dispatch
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsPincodeOpen(false)}
                    className="text-[#8C847A] hover:text-[#1C1917] cursor-pointer"
                    aria-label="Close pincode dialog"
                  >
                    <X size={14} />
                  </button>
                </div>

                <form onSubmit={handlePincodeSubmit} className="flex gap-2">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="6-digit pincode"
                    value={pincodeInput}
                    onChange={(e) => setPincodeInput(e.target.value)}
                    className="flex-1 min-w-0 border border-[#E5E0D8] rounded px-2.5 py-1.5 text-xs text-[#1C1917] font-mono tabular-nums focus:outline-none focus:border-[#1C1917]"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 bg-[#1C1917] hover:bg-[#332E2A] text-white text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Check
                  </button>
                </form>

                {pincodeStatus && (
                  <p className="text-[11px] text-[#575049] leading-relaxed flex items-start gap-1.5">
                    <Check size={13} className="text-[#6E2A35] shrink-0 mt-0.5" />
                    <span>{pincodeStatus}</span>
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setIsPincodeOpen(false);
                    onOpenDropOffLocator();
                  }}
                  className="w-full text-left text-[11px] font-medium text-[#6E2A35] hover:underline pt-1 border-t border-[#F2EFE9] cursor-pointer"
                >
                  Open Courier Drop-Off Maps &rarr;
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenDropOffLocator}
            aria-label="Studio & Courier Drop-Off Locations"
            title="Studio & Courier Drop-Off Maps"
            className="p-1 text-[#1C1917] hover:text-[#6E2A35] transition-colors cursor-pointer shrink-0"
          >
            <Store size={19} strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Saved wishlist (${wishlistCount} items)`}
            title="Saved Keepsakes"
            className="relative p-1 text-[#1C1917] hover:text-[#6E2A35] transition-colors cursor-pointer shrink-0"
          >
            <span
              key={heartBeatTick}
              className={`inline-flex items-center justify-center ${
                heartBeatTick > 0 ? 'animate-heart-beat' : ''
              }`}
            >
              <Heart
                size={19}
                strokeWidth={1.5}
                className={isBeating || wishlistCount > 0 ? 'text-[#6E2A35]' : 'text-[#1C1917]'}
                fill={wishlistCount > 0 ? 'currentColor' : 'none'}
              />
            </span>
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#6E2A35] text-white text-[10px] font-mono tabular-nums flex items-center justify-center leading-none">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={user ? onOpenAccount : onOpenLogin}
            aria-label={user ? 'Open Collector Account' : 'Sign In'}
            title={user ? user.displayName || 'Collector Account' : 'Sign In & Track Orders'}
            className="p-1 text-[#1C1917] hover:text-[#6E2A35] transition-colors cursor-pointer shrink-0 flex items-center gap-1.5"
          >
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName || 'Account'}
                className="w-6 h-6 rounded-full object-cover border border-[#E5E0D8]"
                referrerPolicy="no-referrer"
              />
            ) : (
              <User size={19} strokeWidth={1.5} />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Shopping bag (${cartCount} items)`}
            title="View Keepsake Bag"
            className="relative p-1 text-[#1C1917] hover:text-[#6E2A35] transition-colors cursor-pointer shrink-0"
          >
            <ShoppingCart size={19} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#1C1917] text-white text-[10px] font-mono tabular-nums flex items-center justify-center leading-none">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="md:hidden px-4 pb-3">
        <form
          onSubmit={handleSearchFormSubmit}
          className="flex items-center w-full border border-[#E5E2DC] rounded-md px-3 py-1.5 bg-white focus-within:border-[#1C1917]"
        >
          <input
            type="text"
            placeholder="Search keepsakes, resin, crochet..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search products on mobile"
            className="w-full text-xs text-[#1C1917] bg-transparent placeholder-[#8C847A] focus:outline-none min-w-0"
          />
          <button
            type="submit"
            aria-label="Search"
            className="text-[#6B6259] hover:text-[#1C1917] ml-2 cursor-pointer"
          >
            <Search size={15} />
          </button>
        </form>
      </div>

      {/* Row 2: Centered Category & Studio Links Bar */}
      <nav
        aria-label="Collection Categories"
        className="hidden md:block border-t border-[#F4F1EC] bg-white"
      >
        <div className="max-w-[1380px] mx-auto px-6 h-11 flex items-center justify-center gap-6 lg:gap-8 text-[13px] text-[#1C1917]">
          <button
            type="button"
            onClick={() => {
              onSearchChange('Bridal');
              onNavigateShop('all');
            }}
            className="hover:text-[#6E2A35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Wedding Edit
          </button>

          {/* Resin Studio Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('resin')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => onNavigatePage('resin')}
              className={`inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2 ${
                activePage === 'resin' ? 'text-[#6E2A35] font-medium' : 'hover:text-[#6E2A35]'
              }`}
            >
              <span>Resin Products</span>
              <ChevronDown size={13} strokeWidth={1.6} />
            </button>
            {openDropdown === 'resin' && (
              <div className="absolute left-0 top-full w-48 bg-white border border-[#ECE7DF] rounded-md shadow-lg py-1.5 z-50 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    onNavigatePage('resin');
                    setOpenDropdown(null);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-[#FAF6EC] text-[#1C1917] font-medium cursor-pointer"
                >
                  All Resin Keepsakes
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('Lamp');
                    onNavigatePage('resin');
                    setOpenDropdown(null);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-[#FAF6EC] text-[#575049] cursor-pointer"
                >
                  Floral LED Lamps
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('Frame');
                    onNavigatePage('resin');
                    setOpenDropdown(null);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-[#FAF6EC] text-[#575049] cursor-pointer"
                >
                  Memory Photo Frames
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('Coaster');
                    onNavigatePage('resin');
                    setOpenDropdown(null);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-[#FAF6EC] text-[#575049] cursor-pointer"
                >
                  Marble Coasters &amp; Trays
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onNavigateShop('all');
            }}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'home' ? 'text-[#6E2A35] font-medium' : 'hover:text-[#6E2A35]'
            }`}
          >
            All Mixed Keepsakes
          </button>

          {/* Crochet Studio Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('crochet')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => onNavigatePage('crochet')}
              className={`inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2 ${
                activePage === 'crochet' ? 'text-[#6E2A35] font-medium' : 'hover:text-[#6E2A35]'
              }`}
            >
              <span>Crochet Studio</span>
              <ChevronDown size={13} strokeWidth={1.6} />
            </button>
            {openDropdown === 'crochet' && (
              <div className="absolute left-0 top-full w-52 bg-white border border-[#ECE7DF] rounded-md shadow-lg py-1.5 z-50 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    onNavigatePage('crochet');
                    setOpenDropdown(null);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-[#FAF6EC] text-[#1C1917] font-medium cursor-pointer"
                >
                  All 30 Crochet Designs
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('Bouquet');
                    onNavigatePage('crochet');
                    setOpenDropdown(null);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-[#FAF6EC] text-[#575049] cursor-pointer"
                >
                  Forever Yarn Bouquets
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('Blanket');
                    onNavigatePage('crochet');
                    setOpenDropdown(null);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-[#FAF6EC] text-[#575049] cursor-pointer"
                >
                  Heirloom Baby Blankets
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('Tote');
                    onNavigatePage('crochet');
                    setOpenDropdown(null);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-[#FAF6EC] text-[#575049] cursor-pointer"
                >
                  Granny-Square Totes &amp; Bags
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigatePage('sketches')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'sketches' ? 'text-[#6E2A35] font-medium' : 'hover:text-[#6E2A35]'
            }`}
          >
            Sketches &amp; Art
          </button>

          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onNavigateShop('jewelry');
            }}
            className="hover:text-[#6E2A35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Botanical Jewelry
          </button>

          <button
            type="button"
            onClick={onNavigateCustomPortal}
            className="hover:text-[#6E2A35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Custom Studio
          </button>

          {/* Gifting Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('gifting')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onNavigateShop('giftcards');
              }}
              className="inline-flex items-center gap-1 hover:text-[#6E2A35] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2"
            >
              <span>Gifting</span>
              <ChevronDown size={13} strokeWidth={1.6} />
            </button>
            {openDropdown === 'gifting' && (
              <div className="absolute right-0 top-full w-48 bg-white border border-[#ECE7DF] rounded-md shadow-lg py-1.5 z-50 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    onNavigateShop('giftcards');
                    setOpenDropdown(null);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-[#FAF6EC] text-[#1C1917] font-medium cursor-pointer"
                >
                  Digital Gift Cards
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenPackagingGuide();
                    setOpenDropdown(null);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-[#FAF6EC] text-[#575049] cursor-pointer"
                >
                  Flower Packing Guide
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onNavigateAbout}
            className="inline-flex items-center gap-1 hover:text-[#6E2A35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>About Us</span>
          </button>
        </div>
      </nav>

      {/* Row 3: Centered Champagne Segmented Collection Bar (Home | Resin | Crochet | Sketches) */}
      <div className="bg-white border-t border-[#F4F1EC] py-3 px-4">
        <div
          role="tablist"
          aria-label="Storefront Collection Pages"
          className="max-w-3xl mx-auto rounded-full bg-[#FAF6EB] border border-[#E5DEC9] p-1 grid grid-cols-4 gap-1"
        >
          {segmentedPages.map((tab) => {
            const isActive = activePage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  onSearchChange('');
                  onNavigatePage(tab.id);
                }}
                className={`py-2 px-3 rounded-full text-xs sm:text-[13px] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#F8E7BA] border border-[#D4A74A] text-[#1C1917] font-medium shadow-2xs'
                    : 'text-[#6B6259] hover:text-[#1C1917] border border-transparent font-normal'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#EFECE6] bg-white px-4 py-4 space-y-1">
          <button
            type="button"
            onClick={() => {
              onNavigatePage('resin');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2.5 px-2 text-sm font-medium text-[#1C1917] border-b border-[#F4F1EC] cursor-pointer"
          >
            Resin Products
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigatePage('crochet');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2.5 px-2 text-sm font-medium text-[#1C1917] border-b border-[#F4F1EC] cursor-pointer"
          >
            Crochet Studio
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigatePage('sketches');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2.5 px-2 text-sm font-medium text-[#1C1917] border-b border-[#F4F1EC] cursor-pointer"
          >
            Sketches &amp; Art
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigateShop('all');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2.5 px-2 text-sm font-medium text-[#1C1917] border-b border-[#F4F1EC] cursor-pointer"
          >
            All Products Mixed
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigateCustomPortal();
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2.5 px-2 text-sm font-medium text-[#1C1917] border-b border-[#F4F1EC] cursor-pointer"
          >
            Custom Studio
          </button>
          <button
            type="button"
            onClick={() => {
              onOpenDropOffLocator();
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2.5 px-2 text-sm font-medium text-[#1C1917] border-b border-[#F4F1EC] cursor-pointer"
          >
            Courier Drop-Off Maps
          </button>
          <button
            type="button"
            onClick={() => {
              if (user) {
                onOpenAccount();
              } else {
                onOpenLogin();
              }
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2.5 px-2 text-sm font-medium text-[#6E2A35] cursor-pointer"
          >
            {user ? `Account (${user.displayName?.split(' ')[0] || 'Signed In'})` : 'Sign In & Track Order'}
          </button>
        </div>
      )}
    </header>
  );
};
