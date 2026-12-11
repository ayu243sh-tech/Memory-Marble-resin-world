/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryGrid } from './components/CategoryGrid';
import { OffersAndDiscounts } from './components/OffersAndDiscounts';
import { CrochetSection } from './components/CrochetSection';
import { CollectionPage } from './components/CollectionPage';
import { ProductCatalog } from './components/ProductCatalog';
import { TrustUspBar } from './components/TrustUspBar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CustomOrdersPortal } from './components/CustomOrdersPortal';
import { AboutArtist } from './components/AboutArtist';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { UserAccountModal } from './components/UserAccountModal';
import { AdminDashboard } from './components/AdminDashboard';
import { PackagingGuideModal } from './components/PackagingGuideModal';
import { DropOffLocatorModal } from './components/DropOffLocatorModal';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { LoginPage } from './components/LoginPage';

import {
  Product,
  Category,
  StorePage,
  CartItem,
  CustomCommission,
  Order,
  OrderStatus,
  CommissionStatus,
  CustomOptions,
  IssuedGiftCard,
} from './types';
import { INITIAL_PRODUCTS } from './data/mockData';

// Firebase & Firestore Integrations
import {
  auth,
  signInWithGoogle,
  logOut,
  testFirestoreConnection,
} from './lib/firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import {
  saveOrderToFirestore,
  subscribeToUserOrders,
  subscribeToAllOrders,
  updateOrderStatusInFirestore,
  saveCommissionToFirestore,
  subscribeToUserCommissions,
  subscribeToAllCommissions,
  seedProductsIfEmpty,
  updateCommissionStatusInFirestore,
  updateProductStockInFirestore,
  updateProductPriceInFirestore,
  addProductToFirestore,
  checkIsAdmin,
  fetchAdminStaff,
  fetchRegisteredUsers,
  addAdminStaff,
  removeAdminStaff,
  AdminStaffMember,
  RegisteredUserSummary,
} from './lib/firestoreService';

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('mm_products');
      if (!saved) return INITIAL_PRODUCTS;
      const parsed: Product[] = JSON.parse(saved);
      const initialById = new Map(INITIAL_PRODUCTS.map((p) => [p.id, p]));
      const synced = parsed.map((p) => {
        const canonical = initialById.get(p.id);
        return canonical ? { ...p, title: canonical.title, images: canonical.images } : p;
      });
      const existingIds = new Set(parsed.map((p) => p.id));
      const missing = INITIAL_PRODUCTS.filter((p) => !existingIds.has(p.id));
      return [...synced, ...missing];
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [activePage, setActivePage] = useState<StorePage>(() => {
    try {
      const param = new URLSearchParams(window.location.search).get('page');
      if (param === 'resin' || param === 'crochet' || param === 'sketches') {
        return param;
      }
    } catch {
      // ignore URL errors
    }
    return 'home';
  });

  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('mm_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlistIds, setWishlistIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('mm_wishlist');
      if (!saved || saved === '["prod-heart-lamp","prod-teardrop-necklace"]') {
        return new Set<string>();
      }
      return new Set(JSON.parse(saved));
    } catch {
      return new Set<string>();
    }
  });

  const LEGACY_DEMO_COMMISSION_IDS = new Set(['comm-1048', 'comm-1049', 'comm-1050']);
  const LEGACY_DEMO_ORDER_IDS = new Set(['ord-8831']);

  const loadGuestCommissions = (): CustomCommission[] => {
    try {
      const saved = localStorage.getItem('mm_commissions_guest');
      if (!saved) return [];
      const parsed: CustomCommission[] = JSON.parse(saved);
      return parsed.filter((c) => !LEGACY_DEMO_COMMISSION_IDS.has(c.id));
    } catch {
      return [];
    }
  };

  const loadGuestOrders = (): Order[] => {
    try {
      const saved = localStorage.getItem('mm_orders_guest');
      if (!saved) return [];
      const parsed: Order[] = JSON.parse(saved);
      return parsed.filter((o) => !LEGACY_DEMO_ORDER_IDS.has(o.id));
    } catch {
      return [];
    }
  };

  const [commissions, setCommissions] = useState<CustomCommission[]>(() => loadGuestCommissions());

  const [orders, setOrders] = useState<Order[]>(() => loadGuestOrders());
  const [adminOrders, setAdminOrders] = useState<Order[]>([]);
  const [adminCommissions, setAdminCommissions] = useState<CustomCommission[]>([]);
  const [staffList, setStaffList] = useState<AdminStaffMember[]>([]);
  const [registeredUsers, setRegisteredUsers] = useState<RegisteredUserSummary[]>([]);

  const [giftCards, setGiftCards] = useState<IssuedGiftCard[]>(() => {
    try {
      const saved = localStorage.getItem('mm_gift_cards');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Views & Modals
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [accountInitialTab, setAccountInitialTab] = useState<'commissions' | 'orders' | 'wishlist' | 'profile'>('commissions');
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isPackagingGuideOpen, setIsPackagingGuideOpen] = useState(false);
  const [isDropOffLocatorOpen, setIsDropOffLocatorOpen] = useState(false);

  const [checkoutCoupon, setCheckoutCoupon] = useState<string | null>(null);
  const [checkoutDiscount, setCheckoutDiscount] = useState<number>(0);

  // Firebase Initialization & Real-time Auth/Firestore Listeners
  useEffect(() => {
    // Purge legacy demo storage keys from earlier builds
    try {
      localStorage.removeItem('mm_orders');
      localStorage.removeItem('mm_commissions');
    } catch {
      // ignore storage errors
    }

    testFirestoreConnection();

    seedProductsIfEmpty(false).then((firestoreProducts) => {
      if (firestoreProducts && firestoreProducts.length > 0) {
        setProducts(firestoreProducts);
      }
    });

    let unsubOrders: (() => void) | null = null;
    let unsubCommissions: (() => void) | null = null;
    let unsubAdminOrders: (() => void) | null = null;
    let unsubAdminCommissions: (() => void) | null = null;
    let cancelled = false;

    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (unsubOrders) {
        unsubOrders();
        unsubOrders = null;
      }
      if (unsubCommissions) {
        unsubCommissions();
        unsubCommissions = null;
      }
      if (unsubAdminOrders) {
        unsubAdminOrders();
        unsubAdminOrders = null;
      }
      if (unsubAdminCommissions) {
        unsubAdminCommissions();
        unsubAdminCommissions = null;
      }

      if (currentUser) {
        // Strictly clear guest/previous state and load only this user's real Firestore records
        setOrders([]);
        setCommissions([]);

        unsubOrders = subscribeToUserOrders(currentUser.uid, (liveOrders) => {
          setOrders(liveOrders.filter((o) => !LEGACY_DEMO_ORDER_IDS.has(o.id)));
        });

        unsubCommissions = subscribeToUserCommissions(
          currentUser.uid,
          (liveCommissions) => {
            setCommissions(
              liveCommissions.filter((c) => !LEGACY_DEMO_COMMISSION_IDS.has(c.id))
            );
          }
        );

        const adminAuthorized = await checkIsAdmin(currentUser);
        if (cancelled) return;
        setIsAdmin(adminAuthorized);

        if (adminAuthorized) {
          seedProductsIfEmpty(true).then((syncedProducts) => {
            if (!cancelled && syncedProducts && syncedProducts.length > 0) {
              setProducts(syncedProducts);
            }
          });
          unsubAdminOrders = subscribeToAllOrders((allOrders) => {
            setAdminOrders(allOrders.filter((o) => !LEGACY_DEMO_ORDER_IDS.has(o.id)));
          });
          unsubAdminCommissions = subscribeToAllCommissions((allCommissions) => {
            setAdminCommissions(
              allCommissions.filter((c) => !LEGACY_DEMO_COMMISSION_IDS.has(c.id))
            );
          });
          fetchAdminStaff().then((list) => {
            if (!cancelled) setStaffList(list);
          });
          fetchRegisteredUsers().then((users) => {
            if (!cancelled) setRegisteredUsers(users);
          });
        } else {
          setAdminOrders([]);
          setAdminCommissions([]);
          setStaffList([]);
          setRegisteredUsers([]);
        }
      } else {
        setIsAdmin(false);
        setAdminOrders([]);
        setAdminCommissions([]);
        setStaffList([]);
        setRegisteredUsers([]);
        setOrders(loadGuestOrders());
        setCommissions(loadGuestCommissions());
      }
    });

    return () => {
      cancelled = true;
      unsubscribeAuth();
      if (unsubOrders) unsubOrders();
      if (unsubCommissions) unsubCommissions();
      if (unsubAdminOrders) unsubAdminOrders();
      if (unsubAdminCommissions) unsubAdminCommissions();
    };
  }, []);

  // Sync activePage with browser Back / Forward history
  useEffect(() => {
    const handlePopState = () => {
      const param = new URLSearchParams(window.location.search).get('page');
      if (param === 'resin' || param === 'crochet' || param === 'sketches') {
        setActivePage(param);
      } else {
        setActivePage('home');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Open shared keepsake if ?keepsake= query param is present
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const keepsakeParam = params.get('keepsake');
    if (keepsakeParam) {
      const match = products.find((p) => p.id === keepsakeParam);
      if (match) {
        setQuickViewProduct(match);
      }
    }
  }, [products]);

  // Offline persistence
  useEffect(() => {
    localStorage.setItem('mm_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('mm_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('mm_wishlist', JSON.stringify(Array.from(wishlistIds)));
  }, [wishlistIds]);

  useEffect(() => {
    if (!user) {
      localStorage.setItem('mm_commissions_guest', JSON.stringify(commissions));
    }
  }, [commissions, user]);

  useEffect(() => {
    if (!user) {
      localStorage.setItem('mm_orders_guest', JSON.stringify(orders));
    }
    setGiftCards((prev) => {
      const existingCodes = new Set(prev.map((c) => c.code));
      const discovered = orders
        .flatMap((o) => o.issuedGiftCards || [])
        .filter((card) => !existingCodes.has(card.code));
      return discovered.length > 0 ? [...discovered, ...prev] : prev;
    });
  }, [orders, user]);

  useEffect(() => {
    localStorage.setItem('mm_gift_cards', JSON.stringify(giftCards));
  }, [giftCards]);

  // Auth Handlers
  const handleSignInWithGoogle = async () => {
    await signInWithGoogle();
  };

  const handleSignOut = async () => {
    await logOut();
  };

  // Cart operations
  const handleAddToCart = (
    product: Product,
    quantity = 1,
    customOptions?: CustomOptions,
    openDrawer = true
  ) => {
    const effectiveProduct =
      customOptions?.giftCardAmount && customOptions.giftCardAmount > 0
        ? { ...product, price: customOptions.giftCardAmount }
        : product;

    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) =>
          item.product.id === effectiveProduct.id &&
          item.product.price === effectiveProduct.price &&
          JSON.stringify(item.customOptions) === JSON.stringify(customOptions)
      );

      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      const newItem: CartItem = {
        id: `${effectiveProduct.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        productId: effectiveProduct.id,
        product: effectiveProduct,
        quantity,
        customOptions,
        addedAt: Date.now(),
      };
      return [...prevItems, newItem];
    });
    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const handleBuyNow = (product: Product, quantity = 1, customOptions?: CustomOptions) => {
    const effectivePrice =
      customOptions?.giftCardAmount && customOptions.giftCardAmount > 0
        ? customOptions.giftCardAmount
        : product.price;
    handleAddToCart(product, quantity, customOptions, false);
    if (checkoutCoupon === 'MEMORY10') {
      const existingSubtotal = cartItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      setCheckoutDiscount(Math.round((existingSubtotal + effectivePrice * quantity) * 0.1));
    }
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleApplyOfferCoupon = (code: string) => {
    setCheckoutCoupon(code);
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      const next = new Set(prev);
      if (next.has(product.id)) {
        next.delete(product.id);
      } else {
        next.add(product.id);
      }
      return next;
    });
  };

  const handleProceedToCheckout = (coupon: string | null, discount: number) => {
    setCheckoutCoupon(coupon);
    setCheckoutDiscount(discount);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderCompleted = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);

    setGiftCards((prev) => {
      const updated = prev.map((card) => {
        if (
          checkoutCoupon &&
          card.code.toUpperCase() === checkoutCoupon.toUpperCase() &&
          checkoutDiscount > 0
        ) {
          return {
            ...card,
            remainingBalance: Math.max(0, card.remainingBalance - checkoutDiscount),
          };
        }
        return card;
      });
      if (newOrder.issuedGiftCards && newOrder.issuedGiftCards.length > 0) {
        return [...newOrder.issuedGiftCards, ...updated];
      }
      return updated;
    });

    setCartItems([]);
    setCheckoutCoupon(null);
    setCheckoutDiscount(0);
    saveOrderToFirestore(newOrder, user?.uid);
  };

  const handleCommissionCreated = (newCommission: CustomCommission) => {
    setCommissions((prev) => [newCommission, ...prev]);
    saveCommissionToFirestore(newCommission, user?.uid);
  };

  const handleUpdateCommissionStatus = (commissionId: string, newStatus: CommissionStatus) => {
    const applyUpdate = (list: CustomCommission[]) =>
      list.map((c) => {
        if (c.id === commissionId) {
          return {
            ...c,
            status: newStatus,
            statusHistory: [
              ...c.statusHistory,
              {
                status: newStatus,
                date: new Date().toISOString().split('T')[0],
                note: `Status updated to ${newStatus} by atelier artisan.`,
              },
            ],
          };
        }
        return c;
      });
    setCommissions(applyUpdate);
    setAdminCommissions(applyUpdate);
    updateCommissionStatusInFirestore(commissionId, newStatus);
  };

  const handleUpdateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    const nowIso = new Date().toISOString();
    const applyUpdate = (list: Order[]) =>
      list.map((o) => (o.id === orderId ? { ...o, status: newStatus, updatedAt: nowIso } : o));
    setOrders(applyUpdate);
    setAdminOrders(applyUpdate);
    updateOrderStatusInFirestore(orderId, newStatus);
  };

  const handleAddStaff = async (uid: string, email: string, name: string) => {
    await addAdminStaff(uid, email, name);
    const updated = await fetchAdminStaff();
    setStaffList(updated);
  };

  const handleRemoveStaff = async (uid: string) => {
    await removeAdminStaff(uid);
    const updated = await fetchAdminStaff();
    setStaffList(updated);
  };

  const handleUpdateProductStock = (productId: string, stock: number) => {
    setProducts((prev) => prev.map((p) => (p.id === productId ? { ...p, stock } : p)));
    updateProductStockInFirestore(productId, stock);
  };

  const handleUpdateProductPrice = (productId: string, price: number) => {
    setProducts((prev) => prev.map((p) => (p.id === productId ? { ...p, price } : p)));
    updateProductPriceInFirestore(productId, price);
  };

  const handleAddNewProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    addProductToFirestore(newProduct);
  };

  const wishlistProducts = products.filter((p) => wishlistIds.has(p.id));

  const handleCloseProductPage = () => {
    setQuickViewProduct(null);
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('keepsake')) {
        url.searchParams.delete('keepsake');
        window.history.replaceState({}, '', url.pathname + url.search + url.hash);
      }
    } catch {
      // ignore URL errors
    }
  };

  const navigateToPage = (page: StorePage, scrollTargetId?: string) => {
    handleCloseProductPage();
    setActivePage(page);
    try {
      const url = new URL(window.location.href);
      if (page === 'home') {
        url.searchParams.delete('page');
      } else {
        url.searchParams.set('page', page);
      }
      window.history.pushState({}, '', url.pathname + url.search + url.hash);
    } catch {
      // ignore history errors
    }

    if (scrollTargetId) {
      setTimeout(() => {
        document.getElementById(scrollTargetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToShop = (category?: Category | 'all') => {
    handleCloseProductPage();
    if (category) {
      setSelectedCategory(category);
    }
    if (activePage !== 'home') {
      navigateToPage('home', 'shop-section');
      return;
    }
    setTimeout(() => {
      document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const scrollToCustomPortal = () => {
    handleCloseProductPage();
    if (activePage !== 'home') {
      navigateToPage('home', 'custom-portal-section');
      return;
    }
    setTimeout(() => {
      document.getElementById('custom-portal-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const scrollToAbout = () => {
    handleCloseProductPage();
    if (activePage !== 'home') {
      navigateToPage('home', 'about-section');
      return;
    }
    setTimeout(() => {
      document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  if (isLoginOpen) {
    return (
      <LoginPage
        user={user}
        onClose={() => setIsLoginOpen(false)}
        onOpenAccountPortal={() => {
          setIsLoginOpen(false);
          setIsAccountOpen(true);
        }}
        orders={orders}
        commissions={commissions}
      />
    );
  }

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-[#111111] font-sans flex flex-col pb-14 md:pb-0">
      {/* 1. Luxury 3-Zone Top Header & Collection Switcher */}
      <Header
        activePage={activePage}
        onNavigatePage={(page) => navigateToPage(page)}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlistIds.size}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={() => {
          handleCloseProductPage();
          if (activePage === 'home') {
            scrollToShop('all');
          } else {
            setTimeout(() => {
              document.querySelector('main section:last-of-type')?.scrollIntoView({ behavior: 'smooth' });
            }, 50);
          }
        }}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => {
          setAccountInitialTab('wishlist');
          setIsAccountOpen(true);
        }}
        onOpenAccount={() => {
          setAccountInitialTab('commissions');
          setIsAccountOpen(true);
        }}
        onOpenLogin={() => setIsLoginOpen(true)}
        onNavigateHome={() => navigateToPage('home')}
        onNavigateShop={(cat) => scrollToShop(cat || 'all')}
        onNavigateCustomPortal={scrollToCustomPortal}
        onNavigateAbout={scrollToAbout}
        onOpenDropOffLocator={() => setIsDropOffLocatorOpen(true)}
        onOpenPackagingGuide={() => setIsPackagingGuideOpen(true)}
        user={user}
      />

      <main className="flex-1 w-full">
        {quickViewProduct ? (
          <ProductDetailModal
            product={quickViewProduct}
            products={products}
            wishlistIds={wishlistIds}
            onClose={handleCloseProductPage}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            isWishlisted={wishlistIds.has(quickViewProduct.id)}
            onToggleWishlist={handleToggleWishlist}
            onSelectProduct={(selected) => setQuickViewProduct(selected)}
            onApplyOfferCoupon={handleApplyOfferCoupon}
          />
        ) : activePage === 'home' ? (
          <>
            {/* 2. Full-Bleed Editorial Hero Carousel */}
            <Hero
              onExploreClick={() => scrollToShop('all')}
              onCustomOrderClick={scrollToCustomPortal}
              onNavigatePage={(page) => navigateToPage(page)}
            />

            {/* 3. 6-Column Category Square Strip */}
            <CategoryGrid
              onSelectCategory={(cat) => scrollToShop(cat)}
              onNavigatePage={(page) => navigateToPage(page)}
            />

            {/* 4. Offers And Discounts Dual Editorial Banners */}
            <OffersAndDiscounts
              onSelectCategory={(cat) => scrollToShop(cat)}
              onNavigatePage={(page) => navigateToPage(page)}
            />

            {/* 5. Palmonas-Style Mixed Collections Gallery */}
            <ProductCatalog
              products={products}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onQuickView={(p) => setQuickViewProduct(p)}
              onAddToCart={(p) => handleAddToCart(p, 1)}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onOpenCollectionPage={(page) => navigateToPage(page)}
            />

            {/* 6. Dedicated Crochet Studio Showcase Section */}
            <CrochetSection
              products={products}
              onQuickView={(p) => setQuickViewProduct(p)}
              onAddToCart={(p) => handleAddToCart(p, 1)}
              onOpenCrochetPage={() => navigateToPage('crochet')}
            />

            {/* 7. Material Standards & Studio Trust Bar */}
            <TrustUspBar />

            {/* 8. Custom Preservation Studio & Booking */}
            <CustomOrdersPortal
              onCommissionCreated={handleCommissionCreated}
              onOpenPackagingGuide={() => setIsPackagingGuideOpen(true)}
              onViewAccountOrders={() => setIsAccountOpen(true)}
              onOpenDropOffLocator={() => setIsDropOffLocatorOpen(true)}
              user={user}
            />

            {/* 9. The Atelier Story & Verified Client Notes */}
            <AboutArtist
              onExploreWork={() => scrollToShop('all')}
              onBookCommission={scrollToCustomPortal}
            />
          </>
        ) : (
          <CollectionPage
            page={activePage}
            products={products}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onQuickView={(p) => setQuickViewProduct(p)}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onNavigatePage={(page) => navigateToPage(page)}
            onNavigateAllMixed={() => {
              setSelectedCategory('all');
              navigateToPage('home', 'shop-section');
            }}
            onBookCommission={scrollToCustomPortal}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        )}
      </main>

      {/* Minimalist Footer */}
      <Footer
        onOpenPackagingGuide={() => setIsPackagingGuideOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenLogin={() => setIsLoginOpen(true)}
        onNavigateCustomPortal={scrollToCustomPortal}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          scrollToShop();
        }}
        onNavigatePage={(page) => navigateToPage(page)}
        onOpenDropOffLocator={() => setIsDropOffLocatorOpen(true)}
      />

      {/* Mobile Bottom Navigation (Hidden on Full-Page Product Detail to keep Buy Bar clear) */}
      {!quickViewProduct && (
        <MobileBottomNav
          cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          onNavigateHome={() => navigateToPage('home')}
          onNavigateShop={() => {
            setSelectedCategory('all');
            scrollToShop();
          }}
          onNavigateCustomPortal={scrollToCustomPortal}
          onOpenCart={() => setIsCartOpen(true)}
        />
      )}

      {/* Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        giftCards={giftCards}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        appliedCoupon={checkoutCoupon}
        discountAmount={checkoutDiscount}
        onOrderCompleted={handleOrderCompleted}
        user={user}
      />

      {/* User Account / Order Tracking Modal */}
      <UserAccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        orders={orders}
        commissions={commissions}
        wishlistProducts={wishlistProducts}
        onRemoveWishlist={handleToggleWishlist}
        onAddToCart={(p) => handleAddToCart(p, 1)}
        user={user}
        onSignInWithGoogle={handleSignInWithGoogle}
        onSignOut={handleSignOut}
        initialTab={accountInitialTab}
        onOpenDropOffLocator={() => {
          setIsAccountOpen(false);
          setIsDropOffLocatorOpen(true);
        }}
      />

      {/* Admin Dashboard */}
      <AdminDashboard
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        user={user}
        isAdmin={isAdmin}
        onSignInWithGoogle={handleSignInWithGoogle}
        products={products}
        commissions={adminCommissions}
        orders={adminOrders}
        staffList={staffList}
        registeredUsers={registeredUsers}
        onAddStaff={handleAddStaff}
        onRemoveStaff={handleRemoveStaff}
        onUpdateCommissionStatus={handleUpdateCommissionStatus}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onUpdateProductStock={handleUpdateProductStock}
        onUpdateProductPrice={handleUpdateProductPrice}
        onAddNewProduct={handleAddNewProduct}
      />

      {/* Packaging Guide Modal */}
      <PackagingGuideModal
        isOpen={isPackagingGuideOpen}
        onClose={() => setIsPackagingGuideOpen(false)}
        onBookCommission={scrollToCustomPortal}
        onOpenDropOffLocator={() => {
          setIsPackagingGuideOpen(false);
          setIsDropOffLocatorOpen(true);
        }}
      />

      {/* Google Maps Grounding Courier & Studio Drop-off Locator */}
      <DropOffLocatorModal
        isOpen={isDropOffLocatorOpen}
        onClose={() => setIsDropOffLocatorOpen(false)}
      />
    </div>
  );
}
