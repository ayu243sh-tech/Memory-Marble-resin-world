import React, { useState, useMemo } from 'react';
import {
  X,
  Check,
  Edit2,
  Plus,
  ShieldCheck,
  Lock,
  Copy,
  Users,
  Trash2,
  ExternalLink,
  Package,
  MapPin,
  Phone,
  Mail,
  ShoppingBag,
} from 'lucide-react';
import type { User as FirebaseUser } from 'firebase/auth';
import {
  Product,
  Category,
  CustomCommission,
  CommissionStatus,
  Order,
  OrderStatus,
} from '../types';
import type { AdminStaffMember, RegisteredUserSummary } from '../lib/firestoreService';
import { OWNER_ADMIN_EMAILS } from '../lib/firestoreService';
import firebaseConfig from '../../firebase-applet-config.json';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  user: FirebaseUser | null;
  isAdmin: boolean;
  onSignInWithGoogle: () => Promise<void>;
  products: Product[];
  commissions: CustomCommission[];
  orders: Order[];
  staffList: AdminStaffMember[];
  registeredUsers: RegisteredUserSummary[];
  onAddStaff: (uid: string, email: string, name: string) => Promise<void>;
  onRemoveStaff: (uid: string) => Promise<void>;
  onUpdateCommissionStatus: (commissionId: string, newStatus: CommissionStatus) => void;
  onUpdateOrderStatus?: (orderId: string, newStatus: OrderStatus) => void;
  onUpdateProductStock: (productId: string, stock: number) => void;
  onUpdateProductPrice: (productId: string, price: number) => void;
  onAddNewProduct: (newProduct: Product) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  isOpen,
  onClose,
  user,
  isAdmin,
  onSignInWithGoogle,
  products,
  commissions,
  orders,
  staffList,
  registeredUsers,
  onAddStaff,
  onRemoveStaff,
  onUpdateCommissionStatus,
  onUpdateOrderStatus,
  onUpdateProductStock,
  onUpdateProductPrice,
  onAddNewProduct,
}) => {
  const [activeTab, setActiveTab] = useState<
    'orders' | 'commissions' | 'inventory' | 'analytics' | 'staff'
  >('orders');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [commissionSearch, setCommissionSearch] = useState('');
  const [inventorySearch, setInventorySearch] = useState('');
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [newPriceValue, setNewPriceValue] = useState<number>(0);

  // Add New Product Form State
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProdTitle, setNewProdTitle] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<Category>('resin');
  const [newProdPrice, setNewProdPrice] = useState('1499');
  const [newProdStock, setNewProdStock] = useState('15');
  const [newProdImage, setNewProdImage] = useState('');
  const [newProdDescription, setNewProdDescription] = useState('');

  // Staff Add Form State
  const [staffUid, setStaffUid] = useState('');
  const [staffEmail, setStaffEmail] = useState('');
  const [staffName, setStaffName] = useState('');
  const [staffBusy, setStaffBusy] = useState(false);
  const [staffMessage, setStaffMessage] = useState<string | null>(null);
  const [copiedUid, setCopiedUid] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);

  const statusOptions: CommissionStatus[] = [
    'Order Placed',
    'Materials Shipped by Client',
    'Materials Received',
    'In Production',
    'Curing & Polishing',
    'Quality Check',
    'Shipped',
    'Delivered',
  ];

  const orderStatusOptions: OrderStatus[] = [
    'Processing',
    'Casting',
    'Curing',
    'Shipped',
    'Delivered',
  ];

  const filteredOrders = useMemo(() => {
    return orders.filter((ord) => {
      if (orderStatusFilter !== 'all' && ord.status !== orderStatusFilter) {
        return false;
      }
      if (!orderSearch.trim()) return true;
      const q = orderSearch.toLowerCase();
      return (
        ord.orderNumber.toLowerCase().includes(q) ||
        ord.shippingAddress.fullName.toLowerCase().includes(q) ||
        ord.shippingAddress.phone.toLowerCase().includes(q) ||
        ord.shippingAddress.email.toLowerCase().includes(q) ||
        ord.shippingAddress.city.toLowerCase().includes(q) ||
        ord.status.toLowerCase().includes(q)
      );
    });
  }, [orders, orderSearch, orderStatusFilter]);

  const filteredCommissions = useMemo(() => {
    return commissions.filter((c) => {
      if (!commissionSearch.trim()) return true;
      const q = commissionSearch.toLowerCase();
      return (
        c.clientName.toLowerCase().includes(q) ||
        c.orderNumber.toLowerCase().includes(q) ||
        c.serviceType.toLowerCase().includes(q) ||
        c.clientPhone.toLowerCase().includes(q) ||
        c.status.toLowerCase().includes(q)
      );
    });
  }, [commissions, commissionSearch]);

  const filteredProducts = useMemo(() => {
    if (!inventorySearch.trim()) return products;
    const q = inventorySearch.toLowerCase();
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q)
    );
  }, [products, inventorySearch]);

  if (!isOpen) return null;

  // Analytics calculations
  const totalStoreSales = orders.reduce((sum, ord) => sum + (Number(ord.total) || 0), 0);
  const totalCommissionSales = commissions.reduce((sum, comm) => sum + (Number(comm.amount) || 0), 0);
  const totalRevenue = totalStoreSales + totalCommissionSales;
  const activeCommissionsCount = commissions.filter((c) => c.status !== 'Delivered').length;
  const pendingOrdersCount = orders.filter((o) => o.status !== 'Delivered').length;

  const firestoreConsoleUrl = `https://console.firebase.google.com/project/${firebaseConfig.projectId}/firestore/databases/${firebaseConfig.firestoreDatabaseId || '(default)'}/data`;

  const categoryLabels: Record<Category, string> = {
    resin: 'Floral Resin Keepsakes',
    crochet: 'Crochet Forever Blooms',
    jewelry: 'Resin Keepsake Jewelry',
    sketches: 'Handmade Pencil Sketches',
    giftcards: 'Archival Gift Cards',
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdTitle.trim()) return;
    const priceNum = Math.max(1, Number(newProdPrice) || 999);
    const stockNum = Math.max(0, Number(newProdStock) || 10);
    const newProduct: Product = {
      id: `prod-custom-${Date.now()}`,
      title: newProdTitle.trim(),
      category: newProdCategory,
      categoryLabel: categoryLabels[newProdCategory],
      price: priceNum,
      description:
        newProdDescription.trim() ||
        'Handcrafted made-to-order piece created at the Memory Marble studio.',
      longDescription:
        newProdDescription.trim() ||
        'Handcrafted made-to-order keepsake prepared individually by Memory Marble studio artisans.',
      dimensions: 'Standard Studio Size',
      materials: ['Archival Grade Materials'],
      careInstructions: ['Keep away from harsh chemicals and direct moisture'],
      images: [
        newProdImage.trim() ||
          'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80',
      ],
      hasCustomization: newProdCategory !== 'giftcards',
      rating: 5.0,
      reviewCount: 0,
      stock: stockNum,
    };
    onAddNewProduct(newProduct);
    setNewProdTitle('');
    setNewProdPrice('1499');
    setNewProdStock('15');
    setNewProdImage('');
    setNewProdDescription('');
    setShowAddProduct(false);
  };

  const handleAddStaffSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!staffUid.trim()) return;
    setStaffBusy(true);
    setStaffMessage(null);
    try {
      await onAddStaff(staffUid, staffEmail, staffName);
      setStaffUid('');
      setStaffEmail('');
      setStaffName('');
      setStaffMessage('Staff member added. They can now sign in and manage orders.');
    } catch (err) {
      setStaffMessage(err instanceof Error ? err.message : 'Failed to add staff member.');
    } finally {
      setStaffBusy(false);
    }
  };

  const handleCopyUid = async () => {
    if (!user?.uid) return;
    try {
      await navigator.clipboard.writeText(user.uid);
      setCopiedUid(true);
      setTimeout(() => setCopiedUid(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleStaffGoogleSignIn = async () => {
    setIsSigningIn(true);
    try {
      await onSignInWithGoogle();
    } finally {
      setIsSigningIn(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl border border-[#DACFBF] overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-[#EAE3DA] bg-[#221B16] text-white">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#FAF0E6]/10 rounded-lg text-[#DFC386]">
              <ShieldCheck size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-xl font-bold tracking-wide">
                  Memory Marble Studio Admin
                </h3>
                <span className="bg-[#DFC386] text-stone-900 text-[10px] font-bold px-1.5 py-0.5 rounded font-mono uppercase">
                  Staff Console
                </span>
              </div>
              <p className="text-xs text-stone-300">
                All customer orders, custom bookings, inventory &amp; staff management
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-stone-300 hover:text-white rounded-full hover:bg-white/10 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Auth Gate: Not Signed In */}
        {!user && (
          <div className="p-8 sm:p-12 text-center space-y-5 overflow-y-auto">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#FAF5EE] border border-[#DACFBF] flex items-center justify-center text-[#7D323E]">
              <Lock size={24} />
            </div>
            <div className="max-w-md mx-auto space-y-2">
              <h4 className="font-serif text-xl font-semibold text-stone-900">
                Studio Staff Sign-In Required
              </h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Sign in with your authorized Memory Marble owner or employee Google account to view
                all customer orders, shipping details, and update fulfillment stages.
              </p>
            </div>
            <button
              onClick={handleStaffGoogleSignIn}
              disabled={isSigningIn}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#221B16] hover:bg-[#3A2E25] text-white rounded-xl text-xs font-semibold shadow-sm transition-colors cursor-pointer disabled:opacity-50"
            >
              <span>{isSigningIn ? 'Connecting to Google...' : 'Sign in with Google'}</span>
            </button>
          </div>
        )}

        {/* Auth Gate: Signed In, Not Authorized */}
        {user && !isAdmin && (
          <div className="p-8 sm:p-12 text-center space-y-5 overflow-y-auto">
            <div className="w-14 h-14 mx-auto rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
              <Lock size={24} />
            </div>
            <div className="max-w-md mx-auto space-y-2">
              <h4 className="font-serif text-xl font-semibold text-stone-900">
                Staff Authorization Needed
              </h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                You are currently signed in as <strong>{user.email}</strong>, which does not have
                Studio Admin access yet. Ask the store owner to add your Staff UID in the{' '}
                <strong>Staff &amp; Backend</strong> tab.
              </p>
            </div>
            <div className="max-w-md mx-auto p-3.5 bg-[#FAF8F5] border border-[#DACFBF] rounded-xl flex items-center justify-between gap-3 text-left">
              <div className="min-w-0">
                <span className="text-[10px] uppercase tracking-wider text-stone-500 block">
                  Your Firebase Staff UID
                </span>
                <span className="font-mono text-xs text-stone-900 break-all">{user.uid}</span>
              </div>
              <button
                onClick={handleCopyUid}
                className="shrink-0 px-3 py-1.5 bg-white border border-[#DACFBF] hover:bg-stone-50 rounded-lg text-xs font-medium text-stone-700 flex items-center gap-1.5 cursor-pointer"
              >
                <Copy size={13} />
                <span>{copiedUid ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        )}

        {/* Authorized Admin Workspace */}
        {user && isAdmin && (
          <>
            {/* Tab Controls */}
            <div className="shrink-0 flex border-b border-stone-200 bg-[#FAF8F5] px-4 sm:px-6 gap-4 sm:gap-6 text-xs font-semibold overflow-x-auto min-w-0 max-w-full whitespace-nowrap">
              <button
                onClick={() => setActiveTab('orders')}
                className={`py-3.5 border-b-2 transition-all cursor-pointer shrink-0 ${
                  activeTab === 'orders'
                    ? 'border-[#7D323E] text-[#7D323E]'
                    : 'border-transparent text-stone-500 hover:text-stone-900'
                }`}
              >
                Shop Orders ({orders.length})
              </button>
              <button
                onClick={() => setActiveTab('commissions')}
                className={`py-3.5 border-b-2 transition-all cursor-pointer shrink-0 ${
                  activeTab === 'commissions'
                    ? 'border-[#7D323E] text-[#7D323E]'
                    : 'border-transparent text-stone-500 hover:text-stone-900'
                }`}
              >
                Custom Bookings ({commissions.length})
              </button>
              <button
                onClick={() => setActiveTab('inventory')}
                className={`py-3.5 border-b-2 transition-all cursor-pointer shrink-0 ${
                  activeTab === 'inventory'
                    ? 'border-[#7D323E] text-[#7D323E]'
                    : 'border-transparent text-stone-500 hover:text-stone-900'
                }`}
              >
                Inventory ({products.length})
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`py-3.5 border-b-2 transition-all cursor-pointer shrink-0 ${
                  activeTab === 'analytics'
                    ? 'border-[#7D323E] text-[#7D323E]'
                    : 'border-transparent text-stone-500 hover:text-stone-900'
                }`}
              >
                Analytics
              </button>
              <button
                onClick={() => setActiveTab('staff')}
                className={`py-3.5 border-b-2 transition-all cursor-pointer shrink-0 ${
                  activeTab === 'staff'
                    ? 'border-[#7D323E] text-[#7D323E]'
                    : 'border-transparent text-stone-500 hover:text-stone-900'
                }`}
              >
                Staff &amp; Backend
              </button>
            </div>

            {/* Main Content Area */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-5 sm:space-y-6">
              {/* TAB 1: All Customer Shop Orders */}
              {activeTab === 'orders' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
                    <div>
                      <h4 className="font-serif text-lg font-bold text-stone-900">
                        Customer Store Orders ({pendingOrdersCount} Active)
                      </h4>
                      <p className="text-xs text-stone-500">
                        Every checkout order placed by any customer appears here live from Firebase.
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <select
                        value={orderStatusFilter}
                        onChange={(e) => setOrderStatusFilter(e.target.value)}
                        className="bg-white border border-[#DACFBF] rounded-lg px-2.5 py-1.5 text-xs text-stone-800 cursor-pointer"
                      >
                        <option value="all">All Statuses</option>
                        {orderStatusOptions.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        placeholder="Search order#, name, phone, city..."
                        value={orderSearch}
                        onChange={(e) => setOrderSearch(e.target.value)}
                        className="bg-white border border-[#DACFBF] rounded-lg px-3 py-1.5 text-xs text-stone-800 w-full sm:w-60"
                      />
                    </div>
                  </div>

                  {filteredOrders.length === 0 ? (
                    <div className="text-center py-12 bg-[#FAF8F5] rounded-xl border border-dashed border-[#DACFBF] space-y-2">
                      <ShoppingBag size={28} className="mx-auto text-stone-300" />
                      <p className="text-sm font-medium text-stone-700">No matching shop orders yet</p>
                      <p className="text-xs text-stone-500">
                        New customer orders placed through checkout will appear here automatically.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredOrders.map((ord) => (
                        <div
                          key={ord.id}
                          className="p-4 bg-[#FAF8F5] rounded-xl border border-[#DACFBF] space-y-3"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 pb-2.5">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="font-mono text-xs font-bold text-[#7D323E] bg-white px-2 py-0.5 rounded border border-[#EBD6DA]">
                                #{ord.orderNumber}
                              </span>
                              <span className="font-semibold text-stone-900 text-sm">
                                {ord.shippingAddress.fullName}
                              </span>
                              <span className="text-[11px] font-mono text-stone-500">
                                {ord.date}
                              </span>
                              <span className="text-[10px] font-mono uppercase bg-stone-200/70 text-stone-700 px-2 py-0.5 rounded">
                                {ord.paymentMethod}
                              </span>
                            </div>
                            <span className="font-mono text-sm font-bold text-stone-900">
                              ₹{ord.total.toLocaleString('en-IN')}
                            </span>
                          </div>

                          {/* Customer Contact & Shipping Address */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-white p-3 rounded-lg border border-stone-200">
                            <div className="space-y-1">
                              <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-400 block">
                                Customer Contact
                              </span>
                              <div className="flex items-center gap-1.5 text-stone-700">
                                <Phone size={12} className="text-[#8C5D23]" />
                                <span className="font-mono">{ord.shippingAddress.phone || 'Not provided'}</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-stone-700">
                                <Mail size={12} className="text-[#8C5D23]" />
                                <span>{ord.shippingAddress.email || 'Not provided'}</span>
                              </div>
                            </div>
                            <div className="space-y-1">
                              <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-400 block">
                                Shipping Address
                              </span>
                              <div className="flex items-start gap-1.5 text-stone-700">
                                <MapPin size={12} className="text-[#8C5D23] shrink-0 mt-0.5" />
                                <span>
                                  {ord.shippingAddress.street}
                                  {ord.shippingAddress.apartment ? `, ${ord.shippingAddress.apartment}` : ''}
                                  , {ord.shippingAddress.city}, {ord.shippingAddress.state} -{' '}
                                  {ord.shippingAddress.postalCode}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Items Ordered */}
                          <div className="space-y-1.5">
                            {ord.items.map((item, idx) => (
                              <div
                                key={`${ord.id}-item-${idx}`}
                                className="flex items-start justify-between gap-2 text-xs bg-white/80 px-3 py-2 rounded border border-stone-200/80"
                              >
                                <div className="space-y-0.5 min-w-0">
                                  <div className="font-medium text-stone-900">
                                    {item.product.title}{' '}
                                    <span className="font-mono text-stone-500">× {item.quantity}</span>
                                  </div>
                                  {item.customOptions && (
                                    <div className="text-[11px] text-[#6E2A35] flex flex-wrap gap-x-3 gap-y-0.5">
                                      {item.customOptions.engravingText && (
                                        <span>Text: "{item.customOptions.engravingText}"</span>
                                      )}
                                      {item.customOptions.foilType && item.customOptions.foilType !== 'none' && (
                                        <span>Foil: {item.customOptions.foilType.replace('_', ' ')}</span>
                                      )}
                                      {item.customOptions.flowerColorTheme && (
                                        <span>Theme: {item.customOptions.flowerColorTheme}</span>
                                      )}
                                      {item.customOptions.yarnPalette && (
                                        <span>Yarn: {item.customOptions.yarnPalette}</span>
                                      )}
                                      {item.customOptions.photoName && (
                                        <span>Photo: {item.customOptions.photoName}</span>
                                      )}
                                      {item.customOptions.notes && (
                                        <span>Note: {item.customOptions.notes}</span>
                                      )}
                                    </div>
                                  )}
                                </div>
                                <span className="font-mono text-stone-700 shrink-0">
                                  ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                                </span>
                              </div>
                            ))}
                          </div>

                          {(ord.giftMessage || ord.orderNote || ord.premiumGiftWrapping) && (
                            <div className="text-xs text-stone-700 bg-[#FAF5EE] p-2.5 rounded border border-[#EBD6DA] space-y-1">
                              {ord.premiumGiftWrapping && (
                                <p className="font-medium text-[#7D323E]">
                                  Premium Gift Wrapping requested (+₹{ord.giftWrappingFee || 149})
                                </p>
                              )}
                              {ord.giftMessage && (
                                <p>
                                  <strong>Gift Card Message:</strong> {ord.giftMessage}
                                </p>
                              )}
                              {ord.orderNote && (
                                <p>
                                  <strong>Order Note:</strong> {ord.orderNote}
                                </p>
                              )}
                            </div>
                          )}

                          {/* Status Control */}
                          <div className="pt-2 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                            <div className="flex items-center gap-2">
                              <span className="text-stone-600 font-semibold">Fulfillment Status:</span>
                              {onUpdateOrderStatus && (
                                <select
                                  value={ord.status}
                                  onChange={(e) =>
                                    onUpdateOrderStatus(ord.id, e.target.value as OrderStatus)
                                  }
                                  className="bg-white border border-[#C5A059] rounded-lg px-2.5 py-1 text-xs font-semibold text-[#7D323E] cursor-pointer focus:outline-none"
                                >
                                  {orderStatusOptions.map((st) => (
                                    <option key={st} value={st}>
                                      {st}
                                    </option>
                                  ))}
                                </select>
                              )}
                            </div>
                            <span className="text-stone-500 font-mono text-[11px]">
                              Tracking: {ord.trackingNumber || 'Pending dispatch'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: Custom Commissions Workflow */}
              {activeTab === 'commissions' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
                    <div>
                      <h4 className="font-serif text-lg font-bold text-stone-900">
                        Bespoke Keepsakes &amp; Flower Preservation Queue
                      </h4>
                      <p className="text-xs text-stone-500">
                        Update pipeline status to notify customers live in their Account portal.
                      </p>
                    </div>
                    <input
                      type="text"
                      placeholder="Filter client, order#, phone, or status..."
                      value={commissionSearch}
                      onChange={(e) => setCommissionSearch(e.target.value)}
                      className="bg-white border border-[#DACFBF] rounded-lg px-3 py-1.5 text-xs text-stone-800 w-full sm:w-64"
                    />
                  </div>

                  {filteredCommissions.length === 0 ? (
                    <div className="text-center py-12 bg-[#FAF8F5] rounded-xl border border-dashed border-[#DACFBF] space-y-2">
                      <Package size={28} className="mx-auto text-stone-300" />
                      <p className="text-sm font-medium text-stone-700">No custom bookings yet</p>
                      <p className="text-xs text-stone-500">
                        Bookings submitted through the Custom Order Form will appear here.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredCommissions.map((comm) => (
                        <div
                          key={comm.id}
                          className="p-4 bg-[#FAF8F5] rounded-xl border border-[#DACFBF] space-y-3"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 pb-2">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="font-mono text-xs font-bold text-[#8C5D23]">
                                {comm.orderNumber}
                              </span>
                              <span className="font-semibold text-stone-900 text-sm">
                                {comm.clientName}
                              </span>
                              <span className="text-xs text-stone-500 font-mono">
                                ({comm.clientPhone})
                              </span>
                              {comm.clientEmail && (
                                <span className="text-xs text-stone-500">· {comm.clientEmail}</span>
                              )}
                            </div>
                            <span className="font-serif text-sm font-semibold text-stone-900 font-mono">
                              ₹{comm.amount.toLocaleString('en-IN')}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                            <div>
                              <span className="text-stone-500 block">Commission Piece:</span>
                              <span className="font-medium text-stone-800">{comm.serviceType}</span>
                            </div>
                            <div>
                              <span className="text-stone-500 block">Sentimental Material:</span>
                              <span className="font-medium text-stone-800">{comm.materialType}</span>
                            </div>
                            <div>
                              <span className="text-stone-500 block">Est. Completion:</span>
                              <span className="font-medium text-stone-800">
                                {comm.estimatedDelivery}
                              </span>
                            </div>
                          </div>

                          {comm.specialInstructions && (
                            <p className="text-xs text-stone-600 bg-white p-2.5 rounded border border-stone-200">
                              <strong>Client Note:</strong> {comm.specialInstructions}
                            </p>
                          )}

                          <div className="pt-2 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                            <div className="flex items-center gap-2">
                              <span className="text-stone-600 font-semibold">Current Status:</span>
                              <select
                                value={comm.status}
                                onChange={(e) =>
                                  onUpdateCommissionStatus(
                                    comm.id,
                                    e.target.value as CommissionStatus
                                  )
                                }
                                className="bg-white border border-[#C5A059] rounded-lg px-2.5 py-1 text-xs font-semibold text-[#7D323E] cursor-pointer focus:outline-none"
                              >
                                {statusOptions.map((st) => (
                                  <option key={st} value={st}>
                                    {st}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div className="flex items-center gap-2 text-stone-500 font-mono text-[11px]">
                              <span>Tracking: {comm.trackingNumber || 'None'}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: Catalog Inventory */}
              {activeTab === 'inventory' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
                    <div>
                      <h4 className="font-serif text-lg font-bold text-stone-900">
                        Product Stock &amp; Pricing Management
                      </h4>
                      <p className="text-xs text-stone-500">
                        Edit stock counts, update prices, or add new products directly to Firestore.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Search products..."
                        value={inventorySearch}
                        onChange={(e) => setInventorySearch(e.target.value)}
                        className="bg-white border border-[#DACFBF] rounded-lg px-3 py-1.5 text-xs text-stone-800 w-44 sm:w-56"
                      />
                      <button
                        onClick={() => setShowAddProduct((v) => !v)}
                        className="px-3 py-1.5 bg-[#7D323E] hover:bg-[#5E252E] text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0"
                      >
                        <Plus size={14} />
                        <span>Add Product</span>
                      </button>
                    </div>
                  </div>

                  {showAddProduct && (
                    <form
                      onSubmit={handleCreateProduct}
                      className="p-4 bg-[#FAF8F5] rounded-xl border border-[#DACFBF] space-y-3 text-xs"
                    >
                      <h5 className="font-serif text-sm font-bold text-stone-900">
                        Add New Store Product
                      </h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        <input
                          type="text"
                          required
                          placeholder="Simple Product Name"
                          value={newProdTitle}
                          onChange={(e) => setNewProdTitle(e.target.value)}
                          className="bg-white border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800"
                        />
                        <select
                          value={newProdCategory}
                          onChange={(e) => setNewProdCategory(e.target.value as Category)}
                          className="bg-white border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800"
                        >
                          <option value="resin">Resin Keepsakes</option>
                          <option value="crochet">Crochet Flowers</option>
                          <option value="jewelry">Resin Jewelry</option>
                          <option value="sketches">Pencil Sketches</option>
                          <option value="giftcards">Gift Cards</option>
                        </select>
                        <input
                          type="number"
                          required
                          min={1}
                          placeholder="Price (₹)"
                          value={newProdPrice}
                          onChange={(e) => setNewProdPrice(e.target.value)}
                          className="bg-white border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800"
                        />
                        <input
                          type="number"
                          required
                          min={0}
                          placeholder="Initial Stock"
                          value={newProdStock}
                          onChange={(e) => setNewProdStock(e.target.value)}
                          className="bg-white border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="url"
                          placeholder="Image URL (optional)"
                          value={newProdImage}
                          onChange={(e) => setNewProdImage(e.target.value)}
                          className="bg-white border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800"
                        />
                        <input
                          type="text"
                          placeholder="Short description"
                          value={newProdDescription}
                          onChange={(e) => setNewProdDescription(e.target.value)}
                          className="bg-white border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800"
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setShowAddProduct(false)}
                          className="px-3 py-1.5 border border-[#DACFBF] bg-white rounded-lg text-stone-700 cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-1.5 bg-[#221B16] text-white rounded-lg font-semibold cursor-pointer"
                        >
                          Save to Catalog
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="overflow-x-auto border border-[#DACFBF] rounded-xl bg-white">
                    <table className="w-full text-left text-xs text-stone-700">
                      <thead className="bg-[#FAF8F5] border-b border-[#DACFBF] text-[11px] uppercase tracking-wider text-stone-500">
                        <tr>
                          <th className="p-3">Product Name</th>
                          <th className="p-3">Category</th>
                          <th className="p-3">Price (₹)</th>
                          <th className="p-3">Inventory Stock</th>
                          <th className="p-3 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {filteredProducts.map((p) => (
                          <tr key={p.id} className="hover:bg-stone-50/60">
                            <td className="p-3 font-semibold text-stone-900 flex items-center gap-2">
                              <img
                                src={p.images[0]}
                                alt={p.title}
                                className="w-8 h-8 rounded object-cover shrink-0"
                                referrerPolicy="no-referrer"
                              />
                              <span className="truncate max-w-[200px]">{p.title}</span>
                            </td>
                            <td className="p-3 text-stone-500">{p.categoryLabel}</td>
                            <td className="p-3 font-mono font-bold">
                              {editingPriceId === p.id ? (
                                <div className="flex items-center gap-1">
                                  <input
                                    type="number"
                                    value={newPriceValue}
                                    onChange={(e) => setNewPriceValue(Number(e.target.value))}
                                    className="w-20 px-1 py-0.5 border rounded"
                                  />
                                  <button
                                    onClick={() => {
                                      onUpdateProductPrice(p.id, newPriceValue);
                                      setEditingPriceId(null);
                                    }}
                                    className="p-1 bg-emerald-600 text-white rounded cursor-pointer"
                                  >
                                    <Check size={12} />
                                  </button>
                                </div>
                              ) : (
                                <div className="flex items-center gap-1.5">
                                  <span>₹{p.price.toLocaleString('en-IN')}</span>
                                  <button
                                    onClick={() => {
                                      setEditingPriceId(p.id);
                                      setNewPriceValue(p.price);
                                    }}
                                    className="text-stone-400 hover:text-stone-700 p-0.5 cursor-pointer"
                                  >
                                    <Edit2 size={12} />
                                  </button>
                                </div>
                              )}
                            </td>
                            <td className="p-3">
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() =>
                                    onUpdateProductStock(p.id, Math.max(0, p.stock - 1))
                                  }
                                  className="px-1.5 py-0.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded text-[10px] cursor-pointer"
                                >
                                  -1
                                </button>
                                <span
                                  className={`font-mono tabular-nums font-semibold min-w-[54px] text-center ${
                                    p.stock < 10 ? 'text-amber-600' : 'text-stone-800'
                                  }`}
                                >
                                  {p.stock} units
                                </span>
                                <button
                                  onClick={() => onUpdateProductStock(p.id, p.stock + 5)}
                                  className="px-1.5 py-0.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded text-[10px] cursor-pointer"
                                >
                                  +5
                                </button>
                              </div>
                            </td>
                            <td className="p-3 text-right">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                                  p.stock > 0
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-rose-50 text-rose-700'
                                }`}
                              >
                                {p.stock > 0 ? 'In Stock' : 'Sold Out'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 4: Sales Analytics */}
              {activeTab === 'analytics' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#DACFBF] space-y-1">
                      <span className="text-xs text-stone-500 font-medium">
                        Total Atelier Revenue
                      </span>
                      <div className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 font-mono tabular-nums">
                        ₹{totalRevenue.toLocaleString('en-IN')}
                      </div>
                      <span className="text-[11px] text-emerald-700 font-medium">
                        {orders.length + commissions.length} total transactions
                      </span>
                    </div>

                    <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#DACFBF] space-y-1">
                      <span className="text-xs text-stone-500 font-medium">Shop Orders Sales</span>
                      <div className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 font-mono tabular-nums">
                        ₹{totalStoreSales.toLocaleString('en-IN')}
                      </div>
                      <span className="text-[11px] text-stone-500 font-medium">
                        {orders.length} store orders ({pendingOrdersCount} active)
                      </span>
                    </div>

                    <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#DACFBF] space-y-1">
                      <span className="text-xs text-stone-500 font-medium">
                        Custom Commissions
                      </span>
                      <div className="font-serif text-2xl sm:text-3xl font-bold text-[#7D323E] font-mono tabular-nums">
                        ₹{totalCommissionSales.toLocaleString('en-IN')}
                      </div>
                      <span className="text-[11px] text-stone-500 font-medium">
                        {commissions.length} custom bookings
                      </span>
                    </div>

                    <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#DACFBF] space-y-1">
                      <span className="text-xs text-stone-500 font-medium">
                        Active Studio Queue
                      </span>
                      <div className="font-serif text-2xl sm:text-3xl font-bold text-[#8C5D23] font-mono tabular-nums">
                        {activeCommissionsCount + pendingOrdersCount}
                      </div>
                      <span className="text-[11px] text-stone-500 font-medium">
                        Orders &amp; bookings not yet delivered
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: Staff & Backend Database */}
              {activeTab === 'staff' && (
                <div className="space-y-6">
                  {/* Direct Firebase Database Link */}
                  <div className="p-4 sm:p-5 bg-[#FAF8F5] rounded-xl border border-[#DACFBF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h4 className="font-serif text-base font-bold text-stone-900">
                        Firebase Cloud Firestore Database
                      </h4>
                      <p className="text-xs text-stone-600">
                        Project <span className="font-mono font-semibold">{firebaseConfig.projectId}</span> ·
                        Collections: <span className="font-mono">orders</span>,{' '}
                        <span className="font-mono">commissions</span>,{' '}
                        <span className="font-mono">products</span>,{' '}
                        <span className="font-mono">users</span>,{' '}
                        <span className="font-mono">admins</span>
                      </p>
                    </div>
                    <a
                      href={firestoreConsoleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#221B16] hover:bg-[#3A2E25] text-white rounded-lg text-xs font-semibold shrink-0 self-start sm:self-center"
                    >
                      <span>Open Firebase Console</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>

                  {/* Authorized Staff List */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Users size={16} className="text-[#7D323E]" />
                      <h4 className="font-serif text-base font-bold text-stone-900">
                        Authorized Studio Owners &amp; Employees
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {OWNER_ADMIN_EMAILS.map((ownerEmail) => (
                        <div
                          key={ownerEmail}
                          className="p-3 bg-white rounded-xl border border-[#DACFBF] flex items-center justify-between text-xs"
                        >
                          <div>
                            <span className="font-semibold text-stone-900 block">
                              {ownerEmail}
                            </span>
                            <span className="text-[11px] text-stone-500">
                              Primary Studio Owner
                            </span>
                          </div>
                          <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-mono text-[10px] font-semibold">
                            Owner
                          </span>
                        </div>
                      ))}

                      {staffList.map((st) => (
                        <div
                          key={st.uid}
                          className="p-3 bg-white rounded-xl border border-[#DACFBF] flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="min-w-0">
                            <span className="font-semibold text-stone-900 block truncate">
                              {st.name} ({st.email || 'No email'})
                            </span>
                            <span className="font-mono text-[10px] text-stone-400 block truncate">
                              UID: {st.uid}
                            </span>
                          </div>
                          <button
                            onClick={() => onRemoveStaff(st.uid)}
                            className="p-1.5 text-stone-400 hover:text-rose-600 rounded hover:bg-rose-50 cursor-pointer shrink-0"
                            title="Remove staff access"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Add Employee by Selecting Signed-in User or Entering UID */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <form
                      onSubmit={handleAddStaffSubmit}
                      className="p-4 bg-[#FAF8F5] rounded-xl border border-[#DACFBF] space-y-3 text-xs"
                    >
                      <h5 className="font-serif text-sm font-bold text-stone-900">
                        Grant Employee Access by UID
                      </h5>
                      <p className="text-stone-500">
                        Ask your employee to sign in once, click Footer &rarr; Atelier Admin Console,
                        and send you their Firebase UID.
                      </p>
                      <input
                        type="text"
                        required
                        placeholder="Employee Firebase UID"
                        value={staffUid}
                        onChange={(e) => setStaffUid(e.target.value)}
                        className="w-full bg-white border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800 font-mono"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="Employee Name"
                          value={staffName}
                          onChange={(e) => setStaffName(e.target.value)}
                          className="bg-white border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800"
                        />
                        <input
                          type="email"
                          placeholder="Employee Email"
                          value={staffEmail}
                          onChange={(e) => setStaffEmail(e.target.value)}
                          className="bg-white border border-[#DACFBF] rounded-lg px-3 py-2 text-stone-800"
                        />
                      </div>
                      {staffMessage && (
                        <p className="text-[11px] font-medium text-[#7D323E]">{staffMessage}</p>
                      )}
                      <button
                        type="submit"
                        disabled={staffBusy}
                        className="px-4 py-2 bg-[#7D323E] hover:bg-[#5E252E] text-white rounded-lg font-semibold cursor-pointer disabled:opacity-50"
                      >
                        {staffBusy ? 'Adding...' : 'Add Studio Employee'}
                      </button>
                    </form>

                    {/* Quick Promote from Registered Accounts */}
                    <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#DACFBF] space-y-3 text-xs">
                      <h5 className="font-serif text-sm font-bold text-stone-900">
                        Quick Promote Signed-In Accounts
                      </h5>
                      <p className="text-stone-500">
                        Recent Google accounts that signed into the store:
                      </p>
                      <div className="max-h-44 overflow-y-auto space-y-2 pr-1">
                        {registeredUsers.length === 0 ? (
                          <p className="text-stone-400 italic">No signed-in accounts found yet.</p>
                        ) : (
                          registeredUsers.map((ru) => {
                            const alreadyAdmin =
                              OWNER_ADMIN_EMAILS.includes(ru.email.toLowerCase()) ||
                              staffList.some((s) => s.uid === ru.userId);
                            return (
                              <div
                                key={ru.userId}
                                className="p-2.5 bg-white rounded-lg border border-stone-200 flex items-center justify-between gap-2"
                              >
                                <div className="min-w-0">
                                  <span className="font-medium text-stone-900 block truncate">
                                    {ru.displayName}
                                  </span>
                                  <span className="text-[11px] text-stone-500 block truncate">
                                    {ru.email}
                                  </span>
                                </div>
                                {alreadyAdmin ? (
                                  <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded shrink-0">
                                    Authorized
                                  </span>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onAddStaff(ru.userId, ru.email, ru.displayName)
                                    }
                                    className="px-2.5 py-1 bg-[#221B16] hover:bg-[#3A2E25] text-white rounded text-[11px] font-medium cursor-pointer shrink-0"
                                  >
                                    Make Staff
                                  </button>
                                )}
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
