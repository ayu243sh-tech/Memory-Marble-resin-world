import React, { useState, useRef, useEffect } from 'react';
import { Upload, Check, ArrowRight, MapPin, FileText, ChevronDown } from 'lucide-react';
import { CustomCommission } from '../types';
import { FAQS } from '../data/mockData';
import confetti from 'canvas-confetti';
import { User as FirebaseUser } from 'firebase/auth';

interface CustomOrdersPortalProps {
  onCommissionCreated: (commission: CustomCommission) => void;
  onOpenPackagingGuide: () => void;
  onViewAccountOrders: () => void;
  onOpenDropOffLocator: () => void;
  user?: FirebaseUser | null;
}

export const CustomOrdersPortal: React.FC<CustomOrdersPortalProps> = ({
  onCommissionCreated,
  onOpenPackagingGuide,
  onViewAccountOrders,
  onOpenDropOffLocator,
  user,
}) => {
  const [submittedCommission, setSubmittedCommission] = useState<CustomCommission | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const [clientName, setClientName] = useState(user?.displayName || '');
  const [clientEmail, setClientEmail] = useState(user?.email || '');
  const [clientPhone, setClientPhone] = useState('');

  useEffect(() => {
    if (user) {
      if (!clientName && user.displayName) setClientName(user.displayName);
      if (!clientEmail && user.email) setClientEmail(user.email);
    }
  }, [user]);

  const [serviceType, setServiceType] = useState('Wedding Varmala & Bouquet LED Heart Lamp');
  const [materialType, setMaterialType] = useState<
    'Wedding Flowers' | 'Pet Hair / Fur' | 'Cremation Keepsake' | 'Photo Portrait' | 'Special Memento'
  >('Wedding Flowers');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string | null>(null);
  const [uploadedPhotoName, setUploadedPhotoName] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedPhotoName(file.name);
      setUploadedPhotoUrl(URL.createObjectURL(file));
    }
  };

  const calculateAmount = () => {
    switch (serviceType) {
      case 'Wedding Varmala & Bouquet LED Heart Lamp':
        return 4999;
      case 'Preservation Hexagonal Walnut Ring Box':
        return 3299;
      case 'Botanical Heirloom Pendant Necklace':
        return 2299;
      case 'Fine Art Hand-Drawn Couple Portrait (A4)':
        return 3999;
      case 'Fine Art Hand-Drawn Family Portrait (A3)':
        return 5999;
      case 'Pet Memorial Resin Orb & Fur Keepsake':
        return 2899;
      default:
        return 3499;
    }
  };

  const calculateTimeline = () => {
    if (materialType === 'Wedding Flowers') return 3;
    return 2;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!clientName.trim() || !clientEmail.trim() || !clientPhone.trim()) {
      setFormError('Please enter your full name, email address, and phone number.');
      return;
    }

    const orderNumber = `MM-CUST-${Math.floor(1000 + Math.random() * 9000)}`;
    const newCommission: CustomCommission = {
      id: `comm-${Date.now()}`,
      orderNumber,
      clientName: clientName.trim(),
      clientEmail: clientEmail.trim(),
      clientPhone: clientPhone.trim(),
      serviceType,
      materialType,
      referencePhotoUrl: uploadedPhotoUrl || undefined,
      specialInstructions: specialInstructions.trim(),
      timelineWeeks: calculateTimeline(),
      status: 'Order Placed',
      statusHistory: [
        {
          status: 'Order Placed',
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          notes: 'Commission slot reserved. Preparing care envelope instructions.',
        },
      ],
      estimatedDelivery: new Date(Date.now() + calculateTimeline() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(
        'en-US',
        { month: 'short', day: 'numeric', year: 'numeric' }
      ),
      createdAt: new Date().toISOString().split('T')[0],
      amount: calculateAmount(),
      depositPaid: true,
    };

    onCommissionCreated(newCommission);
    setSubmittedCommission(newCommission);

    try {
      confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
    } catch {
      // ignore
    }
  };

  const processSteps = [
    {
      num: '01',
      title: 'Reserve Your Commission',
      desc: 'Select your keepsake silhouette, upload a photo reference, and reserve your studio slot.',
    },
    {
      num: '02',
      title: 'Mail Sentimental Materials',
      desc: 'Follow our dry-wrap packaging guide to courier wedding petals or keepsakes to Shahjahanpur.',
    },
    {
      num: '03',
      title: 'Slow Cure & White-Glove Delivery',
      desc: 'Botanicals are dehydrated in silica, poured in gradual optical resin layers, and shipped insured.',
    },
  ];

  const mediums = [
    { id: 'Wedding Varmala & Bouquet LED Heart Lamp', label: 'Wedding Floral LED Heart Lamp', price: 4999 },
    { id: 'Preservation Hexagonal Walnut Ring Box', label: 'Walnut Floral Ring Box', price: 3299 },
    { id: 'Botanical Heirloom Pendant Necklace', label: '18k Vermeil Botanical Pendant', price: 2299 },
    { id: 'Fine Art Hand-Drawn Couple Portrait (A4)', label: 'Graphite Portrait (A4)', price: 3999 },
    { id: 'Fine Art Hand-Drawn Family Portrait (A3)', label: 'Graphite Portrait (A3)', price: 5999 },
    { id: 'Pet Memorial Resin Orb & Fur Keepsake', label: 'Pet Memorial Resin Orb', price: 2899 },
  ];

  return (
    <section id="custom-portal-section" className="py-16 lg:py-24 bg-[#FAF8F4] border-y border-[#EBE7DF]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 5 Columns: Process & Guidelines */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#8A6518] font-medium block">
                Custom Preservation Studio
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#111111] font-normal tracking-tight">
                How Your Keepsake Is Made
              </h2>
              <p className="text-sm text-[#5A554E] leading-relaxed">
                Every sentimental material entrusted to us is logged on arrival, photographed at each milestone, and crafted by hand without shortcuts.
              </p>
            </div>

            {/* Clean Hairline-Separated Steps (No Heavy Cards) */}
            <div className="divide-y divide-[#EBE7DF] border-y border-[#EBE7DF]">
              {processSteps.map((s) => (
                <div key={s.num} className="py-5 flex gap-4">
                  <span className="font-mono text-xs text-[#8A6518] font-medium pt-0.5 tabular-nums shrink-0">
                    {s.num}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-medium text-[#111111] mb-1">
                      {s.title}
                    </h3>
                    <p className="text-xs text-[#5A554E] leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Utility Links */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenPackagingGuide}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-[#111111] hover:text-white border border-[#EBE7DF] hover:border-[#111111] text-xs font-medium text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
              >
                <FileText size={14} className="text-[#8A6518]" />
                <span>Flower Packing Guide</span>
              </button>

              <button
                type="button"
                onClick={onOpenDropOffLocator}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-[#111111] hover:text-white border border-[#EBE7DF] hover:border-[#111111] text-xs font-medium text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
              >
                <MapPin size={14} className="text-[#8A6518]" />
                <span>Find Courier Drop-Off</span>
              </button>
            </div>
          </div>

          {/* Right 7 Columns: Precision Commission Booking Form */}
          <div className="lg:col-span-7 bg-white border border-[#EBE7DF] p-6 sm:p-8">
            {!submittedCommission ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-[#EBE7DF]">
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-[#111111]">
                      Book a Custom Commission
                    </h3>
                    <p className="text-xs text-[#6E6860] mt-0.5">
                      Slot confirmation and packing instructions sent within 24 hours.
                    </p>
                  </div>
                  <span className="text-xs font-mono text-[#6E6860] tabular-nums shrink-0">
                    Est. {calculateTimeline()} weeks
                  </span>
                </div>

                {formError && (
                  <div className="p-3 bg-rose-50 border border-rose-200 text-xs text-rose-800">
                    {formError}
                  </div>
                )}

                {/* Medium Selector */}
                <div>
                  <label className="block text-xs font-medium text-[#111111] mb-2">
                    1. Keepsake Medium
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    {mediums.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setServiceType(opt.id)}
                        className={`p-3 border text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                          serviceType === opt.id
                            ? 'bg-[#FAF6EB] border-[#C59B38] text-[#111111] font-medium'
                            : 'bg-white border-[#EBE7DF] text-[#5A554E] hover:border-[#111111]'
                        }`}
                      >
                        <span className="truncate">{opt.label}</span>
                        <span className="font-mono tabular-nums text-[#6E6860] shrink-0">
                          ₹{opt.price.toLocaleString('en-IN')}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sentimental Material */}
                <div>
                  <label className="block text-xs font-medium text-[#111111] mb-2">
                    2. Material Provided
                  </label>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {(
                      ['Wedding Flowers', 'Pet Hair / Fur', 'Cremation Keepsake', 'Photo Portrait', 'Special Memento'] as const
                    ).map((mat) => (
                      <button
                        key={mat}
                        type="button"
                        onClick={() => setMaterialType(mat)}
                        className={`px-3.5 py-2 border transition-colors cursor-pointer whitespace-nowrap ${
                          materialType === mat
                            ? 'bg-[#111111] text-white border-[#111111] font-medium'
                            : 'bg-white border-[#EBE7DF] text-[#5A554E] hover:border-[#111111]'
                        }`}
                      >
                        {mat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Reference Upload */}
                <div>
                  <label className="block text-xs font-medium text-[#111111] mb-2">
                    3. Reference Photograph (Optional)
                  </label>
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
                      className="px-4 py-2 bg-[#FAF8F4] hover:bg-[#EBE7DF] border border-[#DCD6CA] text-xs font-medium text-[#111111] inline-flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <Upload size={14} />
                      <span>{uploadedPhotoUrl ? 'Change Photo' : 'Upload Photo'}</span>
                    </button>
                    {uploadedPhotoUrl ? (
                      <div className="flex items-center gap-2 min-w-0">
                        <img
                          src={uploadedPhotoUrl}
                          alt="Reference preview"
                          className="w-9 h-9 object-cover border border-[#EBE7DF] shrink-0"
                        />
                        <span className="text-xs text-[#5A554E] truncate max-w-[180px]">
                          {uploadedPhotoName}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-[#8C847A]">JPG or PNG reference</span>
                    )}
                  </div>
                </div>

                {/* Client Details */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#111111] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Radhika Sharma"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full bg-[#FAF8F4] border border-[#E2DDD5] px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#111111] mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="radhika@example.com"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      className="w-full bg-[#FAF8F4] border border-[#E2DDD5] px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#111111] mb-1">
                      WhatsApp / Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="w-full bg-[#FAF8F4] border border-[#E2DDD5] px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                </div>

                {/* Special Notes */}
                <div>
                  <label className="block text-xs font-medium text-[#111111] mb-1">
                    Inscription & Notes
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Wedding date, engraving text, foil preference, or floral placement notes..."
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    className="w-full bg-[#FAF8F4] border border-[#E2DDD5] px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>

                {/* Price & Submit */}
                <div className="pt-5 border-t border-[#EBE7DF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs text-[#6E6860] block">Commission Estimate</span>
                    <span className="font-mono text-2xl font-medium text-[#111111] tabular-nums">
                      ₹{calculateAmount().toLocaleString('en-IN')}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#111111] hover:bg-[#2B2B2B] text-white text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Reserve Commission Slot</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-8 text-center space-y-5">
                <div className="w-12 h-12 bg-[#FAF8F4] border border-[#EBE7DF] text-[#8A6518] rounded-full mx-auto flex items-center justify-center">
                  <Check size={22} />
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-mono text-[#8A6518] uppercase tracking-wider">
                    Slot Reserved
                  </span>
                  <h3 className="font-serif text-3xl text-[#111111]">
                    Commission #{submittedCommission.orderNumber}
                  </h3>
                  <p className="text-xs text-[#5A554E] max-w-md mx-auto leading-relaxed">
                    Thank you, {submittedCommission.clientName}. Your commission slot is confirmed in our Shahjahanpur atelier.
                  </p>
                </div>

                <div className="max-w-sm mx-auto bg-[#FAF8F4] p-4 border border-[#EBE7DF] text-xs text-left space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#6E6860]">Medium</span>
                    <span className="font-medium text-[#111111] text-right">{submittedCommission.serviceType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6E6860]">Material</span>
                    <span className="font-medium text-[#111111]">{submittedCommission.materialType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6E6860]">Est. Completion</span>
                    <span className="font-mono text-[#111111]">{submittedCommission.estimatedDelivery}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#EBE7DF]">
                    <span className="text-[#6E6860]">Total</span>
                    <span className="font-mono font-semibold text-[#111111] tabular-nums">
                      ₹{submittedCommission.amount.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={onViewAccountOrders}
                    className="px-6 py-2.5 bg-[#111111] hover:bg-[#2B2B2B] text-white text-[11px] uppercase tracking-[0.14em] font-semibold cursor-pointer"
                  >
                    Track in Account
                  </button>
                  <button
                    onClick={() => setSubmittedCommission(null)}
                    className="px-6 py-2.5 bg-white hover:bg-[#FAF8F4] border border-[#111111] text-[#111111] text-[11px] uppercase tracking-[0.14em] font-semibold cursor-pointer"
                  >
                    Book Another Piece
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Minimal Collapsible FAQ Strip */}
        <div className="mt-16 pt-12 border-t border-[#EBE7DF]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <h3 className="font-serif text-2xl text-[#111111] font-normal">
                Common Questions
              </h3>
              <p className="text-xs text-[#5A554E] mt-1.5 leading-relaxed">
                Essential details on mailing delicate flowers, UV stability, and studio timelines.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#EBE7DF] border-y border-[#EBE7DF]">
              {FAQS.map((faq, i) => (
                <details key={i} className="group py-4">
                  <summary className="flex items-center justify-between gap-4 text-sm font-medium text-[#111111] cursor-pointer list-none">
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={16}
                      className="text-[#6E6860] shrink-0 transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <p className="mt-2.5 text-xs text-[#5A554E] leading-relaxed pr-6">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
