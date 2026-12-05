import React, { useState } from 'react';
import { X, TrendingUp, Package, Sparkles, Check, Edit2, Plus, AlertCircle, ShieldCheck, Filter } from 'lucide-react';
import { Product, CustomCommission, CommissionStatus, Order, OrderStatus } from '../types';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  commissions: CustomCommission[];
  orders: Order[];
  onUpdateCommissionStatus: (commissionId: string, newStatus: CommissionStatus) => void;
  onUpdateOrderStatus?: (orderId: string, newStatus: OrderStatus) => void;
  onUpdateProductStock: (productId: string, stock: number) => void;
  onUpdateProductPrice: (productId: string, price: number) => void;
  onAddNewProduct: (newProduct: Product) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  isOpen,
  onClose,
  products,
  commissions,
  orders,
  onUpdateCommissionStatus,
  onUpdateOrderStatus,
  onUpdateProductStock,
  onUpdateProductPrice,
  onAddNewProduct,
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'analytics' | 'commissions' | 'inventory'>('commissions');
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [newPriceValue, setNewPriceValue] = useState<number>(0);
  const [commissionSearch, setCommissionSearch] = useState('');

  // Status options for commissions
  const statusOptions: CommissionStatus[] = [
    'Order Placed',
    'Materials Shipped by Client',
    'Materials Received',
    'In Production',
    'Curing & Polishing',
    'Quality Check',
    'Shipped',
    'Delivered'
  ];

  // Analytics calculations
  const totalStoreSales = orders.reduce((sum, ord) => sum + ord.total, 0);
  const totalCommissionSales = commissions.reduce((sum, comm) => sum + comm.amount, 0);
  const totalRevenue = totalStoreSales + totalCommissionSales;
  const activeCommissionsCount = commissions.filter(c => c.status !== 'Delivered').length;

  const filteredCommissions = commissions.filter(c => {
    if (!commissionSearch.trim()) return true;
    const q = commissionSearch.toLowerCase();
    return (
      c.clientName.toLowerCase().includes(q) ||
      c.orderNumber.toLowerCase().includes(q) ||
      c.serviceType.toLowerCase().includes(q) ||
      c.status.toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto">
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
                <h3 className="font-serif text-xl font-bold tracking-wide">Memory Marble Studio Admin</h3>
                <span className="bg-[#DFC386] text-stone-900 text-[10px] font-bold px-1.5 py-0.2 rounded font-mono uppercase">
                  Staff Console
                </span>
              </div>
              <p className="text-xs text-stone-300">Inventory control, bespoke commissions workflow & sales analytics</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-stone-300 hover:text-white rounded-full hover:bg-white/10 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="shrink-0 flex border-b border-stone-200 bg-[#FAF8F5] px-4 sm:px-6 gap-4 sm:gap-6 text-xs font-semibold overflow-x-auto min-w-0 max-w-full whitespace-nowrap">
          <button
            onClick={() => setActiveTab('commissions')}
            className={`py-3.5 border-b-2 transition-all cursor-pointer shrink-0 ${
              activeTab === 'commissions'
                ? 'border-[#7D323E] text-[#7D323E]'
                : 'border-transparent text-stone-500 hover:text-stone-900'
            }`}
          >
            Custom Orders Pipeline ({commissions.length})
          </button>
          <button
            onClick={() => setActiveTab('inventory')}
            className={`py-3.5 border-b-2 transition-all cursor-pointer shrink-0 ${
              activeTab === 'inventory'
                ? 'border-[#7D323E] text-[#7D323E]'
                : 'border-transparent text-stone-500 hover:text-stone-900'
            }`}
          >
            Catalog Inventory ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`py-3.5 border-b-2 transition-all cursor-pointer shrink-0 ${
              activeTab === 'analytics'
                ? 'border-[#7D323E] text-[#7D323E]'
                : 'border-transparent text-stone-500 hover:text-stone-900'
            }`}
          >
            Sales Analytics
          </button>
        </div>

        {/* Main Content Area */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-5 sm:space-y-6">
          
          {/* TAB 1: Custom Commissions Workflow */}
          {activeTab === 'commissions' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
                <div>
                  <h4 className="font-serif text-lg font-bold text-stone-900">
                    Bespoke Keepsakes & Flower Preservation Queue
                  </h4>
                  <p className="text-xs text-stone-500">
                    Update pipeline status to keep clients notified in their portal.
                  </p>
                </div>
                <input
                  type="text"
                  placeholder="Filter client, order#, or status..."
                  value={commissionSearch}
                  onChange={(e) => setCommissionSearch(e.target.value)}
                  className="bg-white border border-[#DACFBF] rounded-lg px-3 py-1.5 text-xs text-stone-800 w-full sm:w-64"
                />
              </div>

              <div className="space-y-3">
                {filteredCommissions.map((comm) => (
                  <div
                    key={comm.id}
                    className="p-4 bg-[#FAF8F5] rounded-xl border border-[#DACFBF] space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 pb-2">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-[#8C5D23]">
                          {comm.orderNumber}
                        </span>
                        <span className="font-semibold text-stone-900 text-sm">
                          {comm.clientName}
                        </span>
                        <span className="text-xs text-stone-500">({comm.clientPhone})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-serif text-sm font-semibold text-stone-900 font-mono">
                          ₹{comm.amount.toLocaleString('en-IN')}
                        </span>
                      </div>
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
                        <span className="font-medium text-stone-800">{comm.estimatedDelivery}</span>
                      </div>
                    </div>

                    {comm.specialInstructions && (
                      <p className="text-xs text-stone-600 bg-white p-2.5 rounded border border-stone-200">
                        <strong>Client Note:</strong> {comm.specialInstructions}
                      </p>
                    )}

                    {/* Status Update Control */}
                    <div className="pt-2 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="text-stone-600 font-semibold">Current Status:</span>
                        <select
                          value={comm.status}
                          onChange={(e) => onUpdateCommissionStatus(comm.id, e.target.value as CommissionStatus)}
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
            </div>
          )}

          {/* TAB 2: Catalog Inventory */}
          {activeTab === 'inventory' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2">
                <div>
                  <h4 className="font-serif text-lg font-bold text-stone-900">
                    Product Stock & Pricing Management
                  </h4>
                  <p className="text-xs text-stone-500">
                    Directly modify product availability and prices.
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto border border-[#DACFBF] rounded-xl bg-white">
                <table className="w-full text-left text-xs text-stone-700">
                  <thead className="bg-[#FAF8F5] border-b border-[#DACFBF] text-[11px] uppercase tracking-wider text-stone-500">
                    <tr>
                      <th className="p-3">Product Name</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Price (₹)</th>
                      <th className="p-3">Inventory Stock</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-stone-50/60">
                        <td className="p-3 font-semibold text-stone-900 flex items-center gap-2">
                          <img
                            src={p.images[0]}
                            alt={p.title}
                            className="w-8 h-8 rounded object-cover"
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
                          <div className="flex items-center gap-2">
                            <span className={`font-mono tabular-nums font-semibold ${p.stock < 10 ? 'text-amber-600' : 'text-stone-800'}`}>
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
                          <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                            p.stock > 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                          }`}>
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

          {/* TAB 3: Sales Analytics */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#DACFBF] space-y-1">
                  <span className="text-xs text-stone-500 font-medium">Total Atelier Revenue</span>
                  <div className="font-serif text-3xl font-bold text-stone-900 font-mono tabular-nums">
                    ₹{totalRevenue.toLocaleString('en-IN')}
                  </div>
                  <span className="text-[11px] text-emerald-700 font-medium">Combined commissions & shop sales</span>
                </div>

                <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#DACFBF] space-y-1">
                  <span className="text-xs text-stone-500 font-medium">Bespoke Commissions</span>
                  <div className="font-serif text-3xl font-bold text-[#7D323E] font-mono tabular-nums">
                    ₹{totalCommissionSales.toLocaleString('en-IN')}
                  </div>
                  <span className="text-[11px] text-stone-500 font-medium">
                    {commissions.length} Custom Keepsakes Commissioned
                  </span>
                </div>

                <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#DACFBF] space-y-1">
                  <span className="text-xs text-stone-500 font-medium">Active Production Slots</span>
                  <div className="font-serif text-3xl font-bold text-[#8C5D23] font-mono tabular-nums">
                    {activeCommissionsCount}
                  </div>
                  <span className="text-[11px] text-stone-500 font-medium">Currently in curing or framing</span>
                </div>
              </div>

              {/* Recent Orders List */}
              <div className="bg-white p-5 rounded-xl border border-[#DACFBF] space-y-4">
                <h4 className="font-serif text-base font-semibold text-stone-900">
                  Recent Direct Store Orders
                </h4>
                {orders.length === 0 ? (
                  <p className="text-xs text-stone-400">No store orders placed yet in this session.</p>
                ) : (
                  <div className="space-y-2 text-xs">
                    {orders.map((ord) => (
                      <div key={ord.id} className="p-3 bg-[#FAF8F5] rounded-lg border border-stone-200 flex flex-wrap justify-between items-center gap-2">
                        <div className="space-y-0.5">
                          <div>
                            <span className="font-mono font-bold text-stone-900">#{ord.orderNumber}</span>
                            <span className="text-stone-500 ml-2">by {ord.shippingAddress.fullName}</span>
                          </div>
                          {ord.orderNote && (
                            <p className="text-[11px] text-[#6E2A35]">{ord.orderNote}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-stone-600 font-mono">₹{ord.total.toLocaleString('en-IN')}</span>
                          {onUpdateOrderStatus ? (
                            <select
                              value={ord.status}
                              onChange={(e) => onUpdateOrderStatus(ord.id, e.target.value as OrderStatus)}
                              aria-label={`Update status for order ${ord.orderNumber}`}
                              className="bg-white border border-[#C5A059] rounded px-2 py-1 text-[11px] font-semibold text-[#7D323E] cursor-pointer focus:outline-none"
                            >
                              {(['Processing', 'Casting', 'Curing', 'Shipped', 'Delivered'] as OrderStatus[]).map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-semibold text-[10px]">
                              {ord.status}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
