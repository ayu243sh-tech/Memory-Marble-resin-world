import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  X,
  Heart,
  Star,
  Upload,
  ShieldCheck,
  Check,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Maximize2,
  Share2,
  Link2,
  Mail,
  ArrowLeft,
  Sparkles,
  Gem,
  Percent,
  RotateCw,
  RefreshCw,
  IndianRupee,
} from 'lucide-react';
import { Product, CustomOptions, Review } from '../types';
import { INITIAL_REVIEWS, INITIAL_PRODUCTS } from '../data/mockData';
import { ProductCard } from './ProductCard';

interface ProductDetailModalProps {
  product: Product | null;
  products?: Product[];
  wishlistIds?: Set<string>;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, customOptions?: CustomOptions) => void;
  onBuyNow?: (product: Product, quantity: number, customOptions?: CustomOptions) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onSelectProduct?: (product: Product) => void;
  onApplyOfferCoupon?: (code: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  products = INITIAL_PRODUCTS,
  wishlistIds,
  onClose,
  onAddToCart,
  onBuyNow,
  isWishlisted,
  onToggleWishlist,
  onSelectProduct,
  onApplyOfferCoupon,
}) => {
  const [selectedImg, setSelectedImg] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<
    'description' | 'specifications' | 'care' | 'returns' | null
  >('description');
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxZoom, setLightboxZoom] = useState(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  // Customization intake state
  const [uploadedPhoto, setUploadedPhoto] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState<string>('');
  const [engravingText, setEngravingText] = useState<string>('');
  const [foilType, setFoilType] = useState<'24k_gold' | 'rose_gold' | 'silver' | 'none'>('24k_gold');
  const [flowerColorTheme, setFlowerColorTheme] = useState<string>('Blush Pink & Ivory');
  const [yarnPalette, setYarnPalette] = useState<string>('Blush Rose & Sage');
  const [specialNotes, setSpecialNotes] = useState<string>('');
  const [giftCardAmount, setGiftCardAmount] = useState<number>(1500);
  const [recipientName, setRecipientName] = useState<string>('');
  const [recipientEmail, setRecipientEmail] = useState<string>('');
  const [senderName, setSenderName] = useState<string>('');
  const [deliveryDate, setDeliveryDate] = useState<string>('');
  const [giftCardError, setGiftCardError] = useState<string>('');
  const [addedSuccess, setAddedSuccess] = useState(false);

  // Offer & Pincode state
  const [couponCollected, setCouponCollected] = useState(false);
  const [pincodeInput, setPincodeInput] = useState(() => {
    try {
      return localStorage.getItem('mm_pincode') || '';
    } catch {
      return '';
    }
  });
  const [pincodeResult, setPincodeResult] = useState<string>('');
  const [activeOfferTab, setActiveOfferTab] = useState<'bundle4' | 'bundle3' | 'under1999'>('bundle4');
  const [reviewStarFilter, setReviewStarFilter] = useState<'all' | '5' | '4' | '3'>('all');

  // Recently Viewed history persisted in localStorage
  const [recentIds, setRecentIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('mm_recently_viewed');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Product reviews state
  const [customReviews, setCustomReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem('mm_product_reviews');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewLocation, setReviewLocation] = useState('');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewQuote, setReviewQuote] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const reviewsSectionRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; y: number; originX: number; originY: number }>({
    x: 0,
    y: 0,
    originX: 0,
    originY: 0,
  });
  const dragMovedRef = useRef(false);

  // Reset per-product state and scroll smoothly to top on product change
  useEffect(() => {
    if (!product) return;
    setSelectedImg(0);
    setQuantity(1);
    setIsLightboxOpen(false);
    setLightboxZoom(1);
    setPanOffset({ x: 0, y: 0 });
    setOpenAccordion('description');
    setShowReviewForm(false);
    setReviewSubmitted(false);
    setCopiedLink(false);
    setGiftCardAmount(1500);
    setRecipientName('');
    setRecipientEmail('');
    setSenderName('');
    setDeliveryDate('');
    setGiftCardError('');
    setYarnPalette('Blush Rose & Sage');
    setAddedSuccess(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    setRecentIds((prev) => {
      const next = [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 6);
      try {
        localStorage.setItem('mm_recently_viewed', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, [product?.id]);

  useEffect(() => {
    if (lightboxZoom <= 1) {
      setPanOffset({ x: 0, y: 0 });
    }
  }, [lightboxZoom]);

  useEffect(() => {
    if (!isLightboxOpen || !product) return;
    const totalImages = product.images.length;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setIsLightboxOpen(false);
      } else if (e.key === 'ArrowRight' && totalImages > 1) {
        setSelectedImg((prev) => (prev + 1) % totalImages);
        setLightboxZoom(1);
      } else if (e.key === 'ArrowLeft' && totalImages > 1) {
        setSelectedImg((prev) => (prev - 1 + totalImages) % totalImages);
        setLightboxZoom(1);
      } else if (e.key === '+' || e.key === '=') {
        setLightboxZoom((z) => Math.min(3, Number((z + 0.5).toFixed(2))));
      } else if (e.key === '-') {
        setLightboxZoom((z) => Math.max(1, Number((z - 0.5).toFixed(2))));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, product]);

  useEffect(() => {
    try {
      localStorage.setItem('mm_product_reviews', JSON.stringify(customReviews));
    } catch {
      // ignore storage errors
    }
  }, [customReviews]);

  const productReviews = useMemo(() => {
    if (!product) return [];
    const combined = [...customReviews, ...INITIAL_REVIEWS];
    const matched = combined.filter(
      (r) =>
        r.productId === product.id ||
        r.productName.toLowerCase() === product.title.toLowerCase()
    );
    return matched.length > 0 ? matched : INITIAL_REVIEWS.slice(0, 4);
  }, [product, customReviews]);

  const filteredReviews = useMemo(() => {
    if (reviewStarFilter === 'all') return productReviews;
    const target = Number(reviewStarFilter);
    return productReviews.filter((r) => Math.round(r.rating) === target);
  }, [productReviews, reviewStarFilter]);

  const offerProducts = useMemo(() => {
    if (!product) return [];
    const pool = products.filter((p) => p.id !== product.id && p.customizationType !== 'digital_gift_card');
    if (activeOfferTab === 'under1999') {
      return pool.filter((p) => p.price <= 1999).slice(0, 5);
    }
    if (activeOfferTab === 'bundle3') {
      return pool.filter((p) => p.category === 'crochet' || p.category === 'jewelry').slice(0, 5);
    }
    return pool.slice(0, 5);
  }, [products, product, activeOfferTab]);

  const recentlyViewedProducts = useMemo(() => {
    if (!product) return [];
    return recentIds
      .filter((id) => id !== product.id)
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p))
      .slice(0, 5);
  }, [recentIds, products, product]);

  if (!product) return null;

  const isGiftCard = product.customizationType === 'digital_gift_card';
  const isCrochetCustom = product.customizationType === 'crochet_custom';
  const activeUnitPrice = isGiftCard ? giftCardAmount : product.price;

  const discountPct =
    !isGiftCard && product.originalPrice && product.originalPrice > activeUnitPrice
      ? Math.round(((product.originalPrice - activeUnitPrice) / product.originalPrice) * 100)
      : 0;

  const averageRating = product.rating;
  const totalReviewCount =
    product.reviewCount +
    customReviews.filter(
      (r) =>
        r.productId === product.id ||
        r.productName.toLowerCase() === product.title.toLowerCase()
    ).length;

  const ratingBars = [
    { stars: 5, count: Math.max(1, Math.round(totalReviewCount * 0.81)) },
    { stars: 4, count: Math.round(totalReviewCount * 0.12) },
    { stars: 3, count: Math.round(totalReviewCount * 0.04) },
    { stars: 2, count: Math.round(totalReviewCount * 0.02) },
    { stars: 1, count: Math.round(totalReviewCount * 0.01) },
  ];

  // Build up to 4 gallery images cleanly for Palmonas 2x2 grid
  const galleryImages =
    product.images.length >= 2 ? product.images.slice(0, 4) : [product.images[0]];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoName(file.name);
      const url = URL.createObjectURL(file);
      setUploadedPhoto(url);
    }
  };

  const buildOrderPayload = (): { targetProduct: Product; options?: CustomOptions } | null => {
    if (isGiftCard) {
      const trimmedEmail = recipientEmail.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
      if (!trimmedEmail || !emailValid) {
        setGiftCardError('Please enter a valid recipient email address for digital delivery.');
        return null;
      }
      setGiftCardError('');
      return {
        targetProduct: { ...product, price: giftCardAmount },
        options: {
          giftCardAmount,
          recipientName: recipientName.trim() || 'A Cherished Friend',
          recipientEmail: trimmedEmail,
          senderName: senderName.trim() || undefined,
          deliveryDate: deliveryDate || undefined,
          notes: specialNotes.trim() || undefined,
        },
      };
    }

    if (isCrochetCustom) {
      return {
        targetProduct: product,
        options: {
          yarnPalette,
          engravingText: engravingText.trim() || undefined,
          notes: specialNotes.trim() || undefined,
        },
      };
    }

    if (product.hasCustomization) {
      return {
        targetProduct: product,
        options: {
          photoUrl: uploadedPhoto || undefined,
          photoName: photoName || undefined,
          engravingText: engravingText.trim() || undefined,
          foilType,
          flowerColorTheme,
          notes: specialNotes.trim() || undefined,
        },
      };
    }

    return { targetProduct: product };
  };

  const handleAddToCartAction = () => {
    const payload = buildOrderPayload();
    if (!payload) return;
    onAddToCart(payload.targetProduct, quantity, payload.options);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 1400);
  };

  const handleBuyNowAction = () => {
    const payload = buildOrderPayload();
    if (!payload) return;
    if (onBuyNow) {
      onBuyNow(payload.targetProduct, quantity, payload.options);
    } else {
      onAddToCart(payload.targetProduct, quantity, payload.options);
    }
  };

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincodeInput.replace(/\D/g, '').slice(0, 6);
    if (cleaned.length !== 6) {
      setPincodeResult('Please enter a valid 6-digit Indian pincode.');
      return;
    }
    setPincodeInput(cleaned);
    try {
      localStorage.setItem('mm_pincode', cleaned);
    } catch {
      // ignore
    }
    setPincodeResult(`Estimated insured dispatch to ${cleaned}: 3–5 business days after studio crafting.`);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewTitle.trim() || !reviewQuote.trim()) return;

    const newReview: Review = {
      id: `rev-user-${Date.now()}`,
      productId: product.id,
      author: reviewAuthor.trim(),
      location: reviewLocation.trim() || 'India',
      rating: reviewRating,
      date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }),
      title: reviewTitle.trim(),
      quote: reviewQuote.trim(),
      productName: product.title,
      verified: true,
    };

    setCustomReviews((prev) => [newReview, ...prev]);
    setReviewAuthor('');
    setReviewLocation('');
    setReviewTitle('');
    setReviewQuote('');
    setReviewRating(5);
    setShowReviewForm(false);
    setReviewSubmitted(true);
  };

  const renderStars = (rating: number, size = 14) => (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          fill={star <= Math.round(rating) ? 'currentColor' : 'none'}
          className={star <= Math.round(rating) ? 'text-[#F5B400]' : 'text-[#D6D2CA]'}
        />
      ))}
    </div>
  );

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?keepsake=${encodeURIComponent(product.id)}`
      : `https://memorymarble.studio/?keepsake=${encodeURIComponent(product.id)}`;

  const handleCopyShareLink = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // ignore
    }
  };

  const getInitials = (name: string) => {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Subtle Top Breadcrumb Bar */}
      <div className="border-b border-[#EFECE6] bg-white">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4 text-xs text-[#6E6860]">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-[#111111] hover:text-[#B30068] font-medium transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft size={14} />
              <span>Back</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="hidden sm:inline truncate">{product.categoryLabel}</span>
            <span className="hidden sm:inline" aria-hidden="true">/</span>
            <span className="text-[#111111] truncate">{product.title}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1 text-[11px] text-[#6E6860] hover:text-[#111111] cursor-pointer"
            >
              {copiedLink ? <Check size={12} /> : <Link2 size={12} />}
              <span>{copiedLink ? 'Link Copied' : 'Share'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main 2-Column Editorial Palmonas Product Section */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 Columns: 2-Column Editorial Photo Gallery */}
          <div className="lg:col-span-7">
            <div
              className={`grid gap-3 sm:gap-4 ${
                galleryImages.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {galleryImages.map((img, idx) => (
                <button
                  key={`${product.id}-img-${idx}`}
                  type="button"
                  onClick={() => {
                    setSelectedImg(idx);
                    setLightboxZoom(1);
                    setPanOffset({ x: 0, y: 0 });
                    setIsLightboxOpen(true);
                  }}
                  aria-label={`Inspect ${product.title} image ${idx + 1}`}
                  className="group relative aspect-square w-full bg-[#F8F8F8] overflow-hidden cursor-zoom-in border border-[#F0EFEA]"
                >
                  <img
                    src={img}
                    alt={`${product.title} view ${idx + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-3 right-3 bg-white/90 text-[#111111] px-2.5 py-1 rounded text-[11px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 shadow-xs">
                    <Maximize2 size={11} />
                    <span>Zoom</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right 5 Columns: Crisp Palmonas Buy Box */}
          <div className="lg:col-span-5 space-y-5">
            {/* Price + % OFF Badge + Top-Right Heart */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center flex-wrap gap-2.5">
                  {!isGiftCard && product.originalPrice && (
                    <span className="text-lg sm:text-xl text-[#8C877F] line-through font-normal tabular-nums">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                  <span className="text-2xl sm:text-[28px] font-bold text-[#111111] leading-none tabular-nums">
                    ₹{activeUnitPrice.toLocaleString('en-IN')}
                  </span>
                  {discountPct > 0 && (
                    <span className="bg-[#111111] text-white text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full tabular-nums">
                      {discountPct}% OFF
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#6E6860] mt-1">
                  {isGiftCard
                    ? 'Instant digital email delivery · Zero expiry'
                    : 'Inclusive of all taxes'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onToggleWishlist(product)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className="p-2 text-[#111111] hover:text-[#B30068] transition-colors cursor-pointer shrink-0"
              >
                <Heart
                  size={21}
                  strokeWidth={1.6}
                  fill={isWishlisted ? 'currentColor' : 'none'}
                  className={isWishlisted ? 'text-[#B30068]' : ''}
                />
              </button>
            </div>

            {/* Product Title & Rating Summary */}
            <div className="space-y-2">
              <h1 className="font-sans text-xl sm:text-2xl font-normal text-[#111111] leading-snug">
                {product.title}
              </h1>

              <button
                type="button"
                onClick={() => reviewsSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 text-xs text-[#111111] hover:underline cursor-pointer"
              >
                <span className="font-semibold tabular-nums">{averageRating.toFixed(1)}</span>
                {renderStars(averageRating, 13)}
                <span className="text-[#C8C3BA]">|</span>
                <span className="tabular-nums text-[#4A4640]">{totalReviewCount}</span>
              </button>
            </div>

            {/* 3 Horizontal Material Feature Pills (Palmonas Style) */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF6EC] border border-[#E6DFC8] text-[11px] text-[#3B362E] whitespace-nowrap shrink-0">
                <ShieldCheck size={14} className="text-[#8A6518]" />
                <span>{product.category === 'crochet' ? '100% Combed Cotton' : 'UV-Stable Archival'}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF6EC] border border-[#E6DFC8] text-[11px] text-[#3B362E] whitespace-nowrap shrink-0">
                <Sparkles size={14} className="text-[#8A6518]" />
                <span>Handcrafted in Studio</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF6EC] border border-[#E6DFC8] text-[11px] text-[#3B362E] whitespace-nowrap shrink-0">
                <Gem size={14} className="text-[#8A6518]" />
                <span>Insured Dispatch</span>
              </span>
            </div>

            {/* Urgency Line */}
            <p className="text-xs text-[#5A554E]">
              <strong className="text-[#C62828] font-semibold tabular-nums">
                {118 + (product.reviewCount % 200)}
              </strong>{' '}
              sold in the last 7 days
            </p>

            {/* Limited Time Offers Card */}
            {!isGiftCard && (
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#111111]">
                  <span className="w-5 h-5 rounded-full bg-[#111111] text-white flex items-center justify-center">
                    <Percent size={11} />
                  </span>
                  <span>Limited Time Offers</span>
                </div>

                <div className="rounded-xl border border-[#E2DFFC] bg-[#F7F6FF] p-3.5 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded bg-white border border-[#E2DFFC] flex items-center justify-center shrink-0 text-[#1F7A4D]">
                      <Percent size={14} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#111111] tabular-nums">
                        Get it for ₹{Math.round(activeUnitPrice * 0.9).toLocaleString('en-IN')}
                      </p>
                      <p className="text-[11px] text-[#5A554E] mt-0.5">
                        Flat 10% Off across Resin, Crochet &amp; Portrait keepsakes.
                      </p>
                    </div>
                  </div>

                  <div className="border border-dashed border-[#B7B0F2] bg-white/80 rounded-md px-3 py-2 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-wider text-[#111111]">
                      MEMORY10
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setCouponCollected(true);
                        onApplyOfferCoupon?.('MEMORY10');
                      }}
                      className="text-xs font-semibold text-[#1F7A4D] hover:underline cursor-pointer"
                    >
                      {couponCollected ? 'Collected ✓' : 'Collect'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Bespoke Memory Marble Personalization Block */}
            {product.hasCustomization && isGiftCard && (
              <div className="p-4 bg-[#FAF8F4] border border-[#EBE7DF] rounded-lg space-y-3.5">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111111]">
                    Digital Gift Card Details
                  </h3>
                  {product.customizationPrompt && (
                    <p className="text-[11px] text-[#6E6860] mt-0.5">{product.customizationPrompt}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#111111] mb-1.5">
                    Select Gift Value
                  </label>
                  <div className="grid grid-cols-5 gap-1.5 text-xs">
                    {[1000, 1500, 2500, 5000, 7500].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setGiftCardAmount(amt)}
                        className={`py-2 px-1 border font-mono tabular-nums text-center transition-colors cursor-pointer rounded ${
                          giftCardAmount === amt
                            ? 'bg-[#111111] border-[#111111] text-white font-semibold'
                            : 'bg-white border-[#E2DDD5] text-[#111111] hover:border-[#111111]'
                        }`}
                      >
                        ₹{amt.toLocaleString('en-IN')}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    placeholder="Recipient Name"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    className="w-full bg-white border border-[#E2DDD5] rounded px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Recipient Email *"
                    value={recipientEmail}
                    onChange={(e) => {
                      setRecipientEmail(e.target.value);
                      if (giftCardError) setGiftCardError('');
                    }}
                    className="w-full bg-white border border-[#E2DDD5] rounded px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    placeholder="From (Your Name)"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full bg-white border border-[#E2DDD5] rounded px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    aria-label="Scheduled Delivery Date"
                    className="w-full bg-white border border-[#E2DDD5] rounded px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>

                <textarea
                  rows={2}
                  maxLength={250}
                  placeholder="Personal email message..."
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  className="w-full bg-white border border-[#E2DDD5] rounded px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                />

                {giftCardError && (
                  <p className="text-xs text-[#B30068] bg-white border border-[#F3D5E5] rounded px-3 py-2">
                    {giftCardError}
                  </p>
                )}
              </div>
            )}

            {product.hasCustomization && isCrochetCustom && (
              <div className="p-4 bg-[#FAF8F4] border border-[#EBE7DF] rounded-lg space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111111]">
                  Crochet Yarn &amp; Stitch Options
                </h3>
                <select
                  value={yarnPalette}
                  onChange={(e) => setYarnPalette(e.target.value)}
                  aria-label="Select Yarn Colorway"
                  className="w-full bg-white border border-[#E2DDD5] rounded px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111] cursor-pointer"
                >
                  <option value="Blush Rose & Sage">Blush Rose, Cream &amp; Sage Leaf</option>
                  <option value="Oatmeal & Warm Ivory">Oatmeal Beige &amp; Warm Ivory</option>
                  <option value="Sunburst & Terracotta">Sunburst Gold &amp; Terracotta</option>
                  <option value="Lavender & Dusty Plum">Lavender &amp; Dusty Plum</option>
                  <option value="Custom Shade Note">Custom Shade (Specify in Notes)</option>
                </select>
                <input
                  type="text"
                  placeholder="Optional ribbon name / monogram initials"
                  value={engravingText}
                  onChange={(e) => setEngravingText(e.target.value)}
                  className="w-full bg-white border border-[#E2DDD5] rounded px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                />
                <textarea
                  rows={2}
                  placeholder="Stem count, size preference, or gift tag note..."
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  className="w-full bg-white border border-[#E2DDD5] rounded px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                />
              </div>
            )}

            {product.hasCustomization && !isGiftCard && !isCrochetCustom && (
              <div className="p-4 bg-[#FAF8F4] border border-[#EBE7DF] rounded-lg space-y-3">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111111]">
                    Personalization Options
                  </h3>
                  {product.customizationPrompt && (
                    <p className="text-[11px] text-[#6E6860] mt-0.5">{product.customizationPrompt}</p>
                  )}
                </div>

                {(product.customizationType === 'floral_photo' ||
                  product.customizationType === 'portrait_sketch') && (
                  <div>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handlePhotoUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-3.5 py-2 bg-white hover:bg-[#111111] hover:text-white border border-[#111111] rounded text-xs font-medium text-[#111111] inline-flex items-center gap-2 cursor-pointer transition-colors"
                      >
                        <Upload size={13} />
                        <span>{uploadedPhoto ? 'Change Photo' : 'Upload Reference Photo'}</span>
                      </button>
                      {uploadedPhoto && (
                        <div className="flex items-center gap-2 min-w-0">
                          <img
                            src={uploadedPhoto}
                            alt="Uploaded preview"
                            className="w-8 h-8 object-cover rounded border border-[#E2DDD5]"
                          />
                          <span className="text-[11px] text-[#5A554E] truncate max-w-[130px]">
                            {photoName}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {(product.customizationType === 'name_monogram' ||
                  product.customizationType === 'wood_box' ||
                  product.customizationType === 'floral_photo') && (
                  <input
                    type="text"
                    placeholder="Engraving / Name / Date (e.g. Rahul & Priya · 14.02.2026)"
                    value={engravingText}
                    onChange={(e) => setEngravingText(e.target.value)}
                    className="w-full bg-white border border-[#E2DDD5] rounded px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                )}

                <div className="grid grid-cols-4 gap-1.5 text-[11px]">
                  {[
                    { id: '24k_gold', label: '24k Gold' },
                    { id: 'rose_gold', label: 'Rose Gold' },
                    { id: 'silver', label: 'Silver' },
                    { id: 'none', label: 'No Foil' },
                  ].map((foil) => (
                    <button
                      key={foil.id}
                      type="button"
                      onClick={() => setFoilType(foil.id as '24k_gold' | 'rose_gold' | 'silver' | 'none')}
                      className={`py-1.5 px-1 border rounded text-center cursor-pointer transition-colors ${
                        foilType === foil.id
                          ? 'bg-[#111111] border-[#111111] text-white font-medium'
                          : 'bg-white border-[#E2DDD5] text-[#4A4640] hover:border-[#111111]'
                      }`}
                    >
                      {foil.label}
                    </button>
                  ))}
                </div>

                <select
                  value={flowerColorTheme}
                  onChange={(e) => setFlowerColorTheme(e.target.value)}
                  aria-label="Floral Palette"
                  className="w-full bg-white border border-[#E2DDD5] rounded px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111] cursor-pointer"
                >
                  <option value="Blush Pink & Ivory">Blush Pink &amp; Ivory Roses</option>
                  <option value="Deep Crimson & Gold">Deep Crimson Bridal Varmala</option>
                  <option value="Lavender & Soft Daisy">Lavender, Daisies &amp; Baby&apos;s Breath</option>
                  <option value="Sunburst Marigold">Sunburst Marigold &amp; Warm Petals</option>
                  <option value="Mailing My Own Flowers">I will mail my own wedding flowers</option>
                </select>
              </div>
            )}

            {/* Quantity Selector & Inline Buy Now / Add to Cart */}
            <div className="flex items-center gap-2.5 pt-1">
              <div className="flex items-center border border-[#D4CFC6] rounded-md bg-white overflow-hidden shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2.5 text-[#111111] hover:bg-[#FAF8F4] text-xs font-medium cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="px-3 py-2 text-xs font-medium font-mono tabular-nums text-[#111111]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2.5 text-[#111111] hover:bg-[#FAF8F4] text-xs font-medium cursor-pointer"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNowAction}
                className="flex-1 py-2.5 px-4 border border-[#111111] bg-white hover:bg-[#FAF8F4] text-[#111111] rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                Buy Now
              </button>

              <button
                type="button"
                onClick={handleAddToCartAction}
                disabled={addedSuccess}
                className="flex-1 py-2.5 px-4 bg-[#111111] hover:bg-[#2B2B2B] text-white rounded-md text-xs sm:text-sm font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                {addedSuccess ? (
                  <>
                    <Check size={15} />
                    <span>Added!</span>
                  </>
                ) : (
                  <span>Add to Cart</span>
                )}
              </button>
            </div>

            {/* Check Delivery Box (Palmonas Style) */}
            <div className="pt-2 space-y-2">
              <label htmlFor="pdp-pincode" className="block text-xs font-medium text-[#111111]">
                Check delivery
              </label>
              <form
                onSubmit={handleCheckPincode}
                className="flex items-center border border-[#D4CFC6] rounded-md p-1 bg-white focus-within:border-[#111111]"
              >
                <input
                  id="pdp-pincode"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Enter pincode"
                  value={pincodeInput}
                  onChange={(e) => setPincodeInput(e.target.value)}
                  className="flex-1 min-w-0 px-2.5 py-1.5 text-xs text-[#111111] bg-transparent placeholder-[#8C877F] focus:outline-none tabular-nums"
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#111111] hover:bg-[#2B2B2B] text-white text-xs font-medium rounded cursor-pointer transition-colors shrink-0"
                >
                  Check
                </button>
              </form>
              {pincodeResult && (
                <p className="text-[11px] text-[#1F7A4D] flex items-center gap-1.5">
                  <Check size={12} />
                  <span>{pincodeResult}</span>
                </p>
              )}
            </div>

            {/* 4 Clean Accordion Sections (Palmonas Style) */}
            <div className="divide-y divide-[#EAE6DF] border-y border-[#EAE6DF] pt-1">
              {/* 1. Description */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === 'description' ? null : 'description')
                  }
                  className="w-full py-3.5 flex items-center justify-between text-xs sm:text-sm font-medium text-[#111111] cursor-pointer text-left"
                >
                  <span>Description</span>
                  <ChevronDown
                    size={15}
                    className={`text-[#5A554E] transition-transform duration-200 ${
                      openAccordion === 'description' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'description' && (
                  <div className="pb-4 text-xs text-[#5A554E] leading-relaxed">
                    {product.longDescription}
                  </div>
                )}
              </div>

              {/* 2. Specifications */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === 'specifications' ? null : 'specifications')
                  }
                  className="w-full py-3.5 flex items-center justify-between text-xs sm:text-sm font-medium text-[#111111] cursor-pointer text-left"
                >
                  <span>Specifications</span>
                  <ChevronDown
                    size={15}
                    className={`text-[#5A554E] transition-transform duration-200 ${
                      openAccordion === 'specifications' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'specifications' && (
                  <div className="pb-4 text-xs text-[#5A554E] space-y-2">
                    <p>
                      <strong className="text-[#111111]">Dimensions:</strong> {product.dimensions}
                    </p>
                    <div>
                      <strong className="text-[#111111]">Materials:</strong>
                      <ul className="list-disc list-inside mt-1 space-y-0.5">
                        {product.materials.map((m, i) => (
                          <li key={i}>{m}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Supplier & Studio Information */}
              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === 'care' ? null : 'care')}
                  className="w-full py-3.5 flex items-center justify-between text-xs sm:text-sm font-medium text-[#111111] cursor-pointer text-left"
                >
                  <span>Studio Care &amp; Origin</span>
                  <ChevronDown
                    size={15}
                    className={`text-[#5A554E] transition-transform duration-200 ${
                      openAccordion === 'care' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'care' && (
                  <div className="pb-4 text-xs text-[#5A554E] space-y-2">
                    <p>Handcrafted at Memory Marble Atelier, Shahjahanpur, Uttar Pradesh 242001.</p>
                    <ul className="list-disc list-inside space-y-1">
                      {product.careInstructions.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* 4. Return Policy */}
              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === 'returns' ? null : 'returns')}
                  className="w-full py-3.5 flex items-center justify-between text-xs sm:text-sm font-medium text-[#111111] cursor-pointer text-left"
                >
                  <span>Return &amp; Transit Policy</span>
                  <ChevronDown
                    size={15}
                    className={`text-[#5A554E] transition-transform duration-200 ${
                      openAccordion === 'returns' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'returns' && (
                  <div className="pb-4 text-xs text-[#5A554E] leading-relaxed">
                    Every shipment is 100% insured against courier damage. Ready-to-ship pieces include a 7-day exchange window; bespoke custom orders share progress photographs prior to dispatch.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Service Icons Strip (Matching Palmonas Screenshot 3) */}
      <section className="py-10 border-y border-[#EFECE6] bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-3 gap-4 text-center">
          <div className="flex flex-col items-center gap-2.5">
            <div className="w-11 h-11 rounded-full border border-[#E5E2DC] flex items-center justify-center text-[#5A554E]">
              <RotateCw size={20} strokeWidth={1.4} />
            </div>
            <span className="text-xs sm:text-sm text-[#4A4640]">2 Days Return</span>
          </div>
          <div className="flex flex-col items-center gap-2.5">
            <div className="w-11 h-11 rounded-full border border-[#E5E2DC] flex items-center justify-center text-[#5A554E]">
              <RefreshCw size={20} strokeWidth={1.4} />
            </div>
            <span className="text-xs sm:text-sm text-[#4A4640]">10 Days Exchange</span>
          </div>
          <div className="flex flex-col items-center gap-2.5">
            <div className="w-11 h-11 rounded-full border border-[#E5E2DC] flex items-center justify-center text-[#5A554E]">
              <IndianRupee size={20} strokeWidth={1.4} />
            </div>
            <span className="text-xs sm:text-sm text-[#4A4640]">Cash On Delivery</span>
          </div>
        </div>
      </section>

      {/* Shop By Offers Section (Matching Palmonas Screenshots 3 & 4) */}
      {offerProducts.length > 0 && (
        <section className="py-12 bg-white">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-sans text-xl sm:text-2xl font-medium text-[#111111] mb-6">
              Shop By Offers
            </h2>

            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              {[
                { id: 'bundle4' as const, label: 'Buy 4 At ₹2999' },
                { id: 'bundle3' as const, label: 'Get any 3 for ₹2699' },
                { id: 'under1999' as const, label: 'Under ₹1,999 Picks' },
              ].map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setActiveOfferTab(pill.id)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                    activeOfferTab === pill.id
                      ? 'bg-[#111111] border-[#111111] text-white'
                      : 'bg-white border-[#DCD7CF] text-[#4A4640] hover:border-[#111111]'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {offerProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  isWishlisted={wishlistIds ? wishlistIds.has(item.id) : false}
                  onToggleWishlist={onToggleWishlist}
                  onQuickView={(selected) => onSelectProduct?.(selected)}
                  onAddToCart={(p) => onAddToCart(p, 1)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recently Viewed Section (Matching Palmonas Screenshot 5) */}
      {recentlyViewedProducts.length > 0 && (
        <section className="py-10 bg-white border-t border-[#F2EFEA]">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-sans text-xl sm:text-2xl font-medium text-[#111111] mb-6">
              Recently Viewed
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {recentlyViewedProducts.map((item) => (
                <ProductCard
                  key={`recent-${item.id}`}
                  product={item}
                  isWishlisted={wishlistIds ? wishlistIds.has(item.id) : false}
                  onToggleWishlist={onToggleWishlist}
                  onQuickView={(selected) => onSelectProduct?.(selected)}
                  onAddToCart={(p) => onAddToCart(p, 1)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews Breakdown & Client Notes Section (Matching Palmonas Screenshot 6) */}
      <section
        ref={reviewsSectionRef}
        className="py-12 bg-white border-t border-[#F2EFEA]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 4 Columns: Rating Card & 5-Bar Distribution */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-[#F6F5F3] rounded-xl p-7 text-center space-y-2">
                <div className="text-4xl font-bold text-[#111111] tabular-nums">
                  {averageRating.toFixed(1)}
                </div>
                <div className="flex justify-center">{renderStars(averageRating, 18)}</div>
                <p className="text-xs text-[#5A554E] pt-1 tabular-nums">
                  Based on {totalReviewCount} reviews
                </p>
              </div>

              <div className="space-y-2.5 text-xs">
                {ratingBars.map((bar) => {
                  const pct =
                    totalReviewCount > 0 ? Math.min(100, Math.round((bar.count / totalReviewCount) * 100)) : 0;
                  return (
                    <div key={bar.stars} className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1 w-7 text-[#111111] font-medium tabular-nums shrink-0">
                        {bar.stars} <Star size={11} fill="currentColor" className="text-[#F5B400]" />
                      </span>
                      <div className="flex-1 h-2 bg-[#ECEAE6] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#111111] rounded-full"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-10 text-right text-[#6E6860] tabular-nums shrink-0">
                        {bar.count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right 8 Columns: Reviews Header, Filter Dropdown, Write a Review & Avatar List */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg sm:text-xl font-medium text-[#111111] tabular-nums">
                  {totalReviewCount} Reviews
                </h3>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setShowReviewForm((prev) => !prev);
                      setReviewSubmitted(false);
                    }}
                    className="px-3.5 py-1.5 border border-[#DCD7CF] hover:border-[#111111] rounded text-xs font-medium text-[#111111] cursor-pointer transition-colors"
                  >
                    {showReviewForm ? 'Cancel' : 'Write a Review'}
                  </button>

                  <select
                    value={reviewStarFilter}
                    onChange={(e) => setReviewStarFilter(e.target.value as 'all' | '5' | '4' | '3')}
                    aria-label="Filter reviews by rating"
                    className="border border-[#DCD7CF] rounded px-3 py-1.5 text-xs text-[#111111] bg-white cursor-pointer focus:outline-none focus:border-[#111111]"
                  >
                    <option value="all">All</option>
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                  </select>
                </div>
              </div>

              {reviewSubmitted && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded flex items-center gap-2">
                  <Check size={14} />
                  <span>Thank you! Your review has been published.</span>
                </div>
              )}

              {showReviewForm && (
                <form
                  onSubmit={handleReviewSubmit}
                  className="p-4 bg-[#FAF8F4] border border-[#EBE7DF] rounded-lg space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#111111]">Rate this piece</span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className="p-0.5 cursor-pointer"
                          aria-label={`Rate ${star} stars`}
                        >
                          <Star
                            size={16}
                            fill={star <= reviewRating ? 'currentColor' : 'none'}
                            className={star <= reviewRating ? 'text-[#F5B400]' : 'text-[#D6D2CA]'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      required
                      placeholder="Your Name *"
                      value={reviewAuthor}
                      onChange={(e) => setReviewAuthor(e.target.value)}
                      className="bg-white border border-[#E2DDD5] rounded px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                    />
                    <input
                      type="text"
                      placeholder="City (e.g. Mumbai)"
                      value={reviewLocation}
                      onChange={(e) => setReviewLocation(e.target.value)}
                      className="bg-white border border-[#E2DDD5] rounded px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Review headline *"
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    className="w-full bg-white border border-[#E2DDD5] rounded px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                  <textarea
                    rows={3}
                    required
                    placeholder="Share your feedback..."
                    value={reviewQuote}
                    onChange={(e) => setReviewQuote(e.target.value)}
                    className="w-full bg-white border border-[#E2DDD5] rounded px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#111111] text-white text-xs font-medium rounded cursor-pointer hover:bg-[#2B2B2B]"
                    >
                      Submit Review
                    </button>
                  </div>
                </form>
              )}

              {/* Avatar Reviews List (Matching Screenshot 6) */}
              <div className="space-y-6">
                {filteredReviews.map((rev) => (
                  <article key={rev.id} className="space-y-2 pb-5 border-b border-[#F2EFEA] last:border-b-0">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-[#ECE8E3] text-[#4A4640] text-xs font-semibold flex items-center justify-center shrink-0">
                        {getInitials(rev.author)}
                      </div>
                      <div className="space-y-1">
                        <div className="text-xs font-semibold text-[#111111]">{rev.author}</div>
                        <div className="flex items-center gap-2 text-[11px] text-[#6E6860]">
                          {renderStars(rev.rating, 12)}
                          <span>{rev.date}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs sm:text-[13px] text-[#333333] leading-relaxed pl-[54px]">
                      {rev.quote}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Bottom Buy Bar (Matching All 6 Palmonas PDP Screenshots) */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E5E2DC] shadow-[0_-4px_18px_rgba(0,0,0,0.06)] py-2.5 sm:py-3 px-4 sm:px-8">
        <div className="max-w-[1380px] mx-auto flex items-center justify-between sm:justify-end gap-3 sm:gap-4">
          <div className="flex items-baseline gap-2 mr-auto sm:mr-2">
            {!isGiftCard && product.originalPrice && (
              <span className="text-xs sm:text-sm text-[#8C877F] line-through tabular-nums">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
            <span className="text-base sm:text-lg font-bold text-[#111111] tabular-nums">
              ₹{(activeUnitPrice * quantity).toLocaleString('en-IN')}
            </span>
          </div>

          <button
            type="button"
            onClick={handleBuyNowAction}
            className="px-5 sm:px-8 py-2.5 border border-[#111111] bg-white hover:bg-[#FAF8F4] text-[#111111] rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            Buy Now
          </button>

          <button
            type="button"
            onClick={handleAddToCartAction}
            disabled={addedSuccess}
            className="px-5 sm:px-9 py-2.5 bg-[#111111] hover:bg-[#2B2B2B] text-white rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5"
          >
            {addedSuccess ? (
              <>
                <Check size={14} />
                <span>Added to Cart</span>
              </>
            ) : (
              <span>Add to Cart</span>
            )}
          </button>
        </div>
      </div>

      {/* Interactive Full-Screen Lightbox Zoom Viewer */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-[60] bg-[#111111]/95 backdrop-blur-md flex flex-col justify-between select-none"
          onClick={(e) => {
            e.stopPropagation();
            setIsLightboxOpen(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-label={`${product.title} full-screen image zoom`}
        >
          <div
            className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-white/10 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0 flex items-center gap-3">
              <span className="font-sans text-sm sm:text-base font-medium truncate">
                {product.title}
              </span>
              {product.images.length > 1 && (
                <span className="text-xs font-mono text-white/60 tabular-nums shrink-0">
                  {selectedImg + 1} / {product.images.length}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setLightboxZoom((z) => Math.max(1, Number((z - 0.5).toFixed(2))))}
                disabled={lightboxZoom <= 1}
                aria-label="Zoom out"
                className="p-2 rounded border border-white/15 bg-white/5 hover:bg-white/15 disabled:opacity-40 cursor-pointer"
              >
                <ZoomOut size={16} />
              </button>
              <span className="px-2 text-xs font-mono tabular-nums min-w-[50px] text-center">
                {Math.round(lightboxZoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setLightboxZoom((z) => Math.min(3, Number((z + 0.5).toFixed(2))))}
                disabled={lightboxZoom >= 3}
                aria-label="Zoom in"
                className="p-2 rounded border border-white/15 bg-white/5 hover:bg-white/15 disabled:opacity-40 cursor-pointer"
              >
                <ZoomIn size={16} />
              </button>
              {lightboxZoom > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setLightboxZoom(1);
                    setPanOffset({ x: 0, y: 0 });
                  }}
                  aria-label="Reset zoom"
                  className="p-2 rounded border border-white/15 bg-white/5 hover:bg-white/15 cursor-pointer"
                >
                  <RotateCcw size={15} />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close zoom viewer"
                className="ml-1 p-2 rounded border border-white/15 bg-white/10 hover:bg-white hover:text-[#111111] transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center overflow-hidden p-4 sm:p-8"
            onClick={(e) => e.stopPropagation()}
            onWheel={(e) => {
              e.preventDefault();
              const delta = e.deltaY < 0 ? 0.25 : -0.25;
              setLightboxZoom((z) => Math.min(3, Math.max(1, Number((z + delta).toFixed(2)))));
            }}
          >
            {product.images.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  setSelectedImg((prev) => (prev - 1 + product.images.length) % product.images.length);
                  setLightboxZoom(1);
                }}
                aria-label="Previous keepsake image"
                className="absolute left-3 sm:left-6 z-20 p-2.5 rounded bg-black/50 hover:bg-white hover:text-[#111111] text-white border border-white/15 transition-colors cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>
            )}

            <div
              className={`relative max-w-full max-h-full flex items-center justify-center ${
                lightboxZoom > 1
                  ? isDragging
                    ? 'cursor-grabbing'
                    : 'cursor-grab'
                  : 'cursor-zoom-in'
              }`}
              onPointerDown={(e) => {
                dragMovedRef.current = false;
                if (lightboxZoom <= 1) return;
                setIsDragging(true);
                dragStartRef.current = {
                  x: e.clientX,
                  y: e.clientY,
                  originX: panOffset.x,
                  originY: panOffset.y,
                };
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (!isDragging || lightboxZoom <= 1) return;
                const dx = e.clientX - dragStartRef.current.x;
                const dy = e.clientY - dragStartRef.current.y;
                if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
                  dragMovedRef.current = true;
                }
                const maxPan = 260 * (lightboxZoom - 1);
                setPanOffset({
                  x: Math.max(-maxPan, Math.min(maxPan, dragStartRef.current.originX + dx)),
                  y: Math.max(-maxPan, Math.min(maxPan, dragStartRef.current.originY + dy)),
                });
              }}
              onPointerUp={() => setIsDragging(false)}
              onClick={() => {
                if (dragMovedRef.current) return;
                if (lightboxZoom === 1) {
                  setLightboxZoom(2);
                } else {
                  setLightboxZoom(1);
                  setPanOffset({ x: 0, y: 0 });
                }
              }}
            >
              <img
                src={product.images[selectedImg] || product.images[0]}
                alt={`${product.title} detail`}
                draggable={false}
                style={{
                  transform: `translate3d(${panOffset.x}px, ${panOffset.y}px, 0) scale(${lightboxZoom})`,
                }}
                className="max-w-[90vw] max-h-[76vh] object-contain rounded shadow-2xl transition-transform duration-150 ease-out will-change-transform"
                referrerPolicy="no-referrer"
              />
            </div>

            {product.images.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  setSelectedImg((prev) => (prev + 1) % product.images.length);
                  setLightboxZoom(1);
                }}
                aria-label="Next keepsake image"
                className="absolute right-3 sm:right-6 z-20 p-2.5 rounded bg-black/50 hover:bg-white hover:text-[#111111] text-white border border-white/15 transition-colors cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
