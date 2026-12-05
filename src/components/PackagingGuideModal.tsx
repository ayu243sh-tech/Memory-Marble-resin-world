import React from 'react';
import { X, PackageCheck, AlertCircle, ShieldCheck, Thermometer, Flower2, Heart } from 'lucide-react';

interface PackagingGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookCommission: () => void;
  onOpenDropOffLocator?: () => void;
}

export const PackagingGuideModal: React.FC<PackagingGuideModalProps> = ({
  isOpen,
  onClose,
  onBookCommission,
  onOpenDropOffLocator,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto">
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#DACFBF] overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-[#EAE3DA] bg-[#FAF8F5]">
          <div className="flex items-center gap-2">
            <PackageCheck size={20} className="text-[#8C5D23]" />
            <h3 className="font-serif text-lg sm:text-xl font-semibold text-stone-900">
              Flower & Material Packaging Care Guide
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-500 hover:text-stone-900 rounded-full hover:bg-stone-200/50 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-5 sm:space-y-6 text-xs text-stone-700 leading-relaxed flex-1">
          
          {/* Rule 1: Fresh Flowers */}
          <div className="p-4 bg-[#FAF5EE] rounded-xl border border-[#DFC386]/60 space-y-2">
            <div className="flex items-center gap-2 font-serif text-base font-semibold text-[#8C5D23]">
              <Flower2 size={18} />
              <span>For Fresh Wedding Flowers (Varmalas, Bouquets)</span>
            </div>
            <ul className="list-disc list-inside space-y-1.5 text-stone-600 pl-1">
              <li>
                <strong>Wrap in dry paper towels:</strong> Never wrap fresh stems in plastic wrap or ziplock bags; moisture causes rot and mold during transit.
              </li>
              <li>
                <strong>Keep stems lightly hydrated:</strong> Wrap stem ends in a damp (not dripping) paper napkin and seal only the stem tips with a small foil wrapper.
              </li>
              <li>
                <strong>Dispatch within 48 hours:</strong> Use SpeedPost, BlueDart, or Express Air Courier so flowers reach our Shahjahanpur studio within 2–3 days of the event.
              </li>
              <li>
                <strong>Include extra blooms:</strong> Send 5–10 surplus petals and buds so we can select the healthiest specimens for crystal resin casting.
              </li>
            </ul>
          </div>

          {/* Rule 2: Pet Hair, Ashes, Textiles */}
          <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#DACFBF] space-y-2">
            <div className="flex items-center gap-2 font-serif text-base font-semibold text-[#7D323E]">
              <Heart size={18} />
              <span>For Pet Fur, Memorial Ashes, or Sentimental Fabrics</span>
            </div>
            <ul className="list-disc list-inside space-y-1.5 text-stone-600 pl-1">
              <li>
                <strong>Double-bag in clean ziplocks:</strong> Place fur tufts or 1–2 teaspoons of ash into a secure sealed pouch labeled with your Name and Order ID.
              </li>
              <li>
                <strong>Unused remnants returned safely:</strong> Any extra ash or fur locks not used in the casting are reverently returned inside your gift box.
              </li>
            </ul>
          </div>

          {/* Google Maps Drop-off Finder */}
          {onOpenDropOffLocator && (
            <div className="p-4 bg-[#FAF5EE] rounded-xl border border-[#DFC386] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <span className="font-semibold text-stone-900 block">
                  Need to find a courier drop point?
                </span>
                <p className="text-[11px] text-stone-600">
                  Search nearby BlueDart, DTDC, Speed Post, or FedEx centers powered by live Google Maps.
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onOpenDropOffLocator();
                }}
                className="px-3.5 py-2 bg-[#8C5D23] hover:bg-[#724a1c] text-white rounded-lg text-xs font-semibold shrink-0 cursor-pointer transition-colors shadow-xs"
              >
                Open Google Maps Locator &rarr;
              </button>
            </div>
          )}

          {/* Studio Guarantee */}
          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 space-y-1.5 text-emerald-800">
            <div className="flex items-center gap-2 font-semibold">
              <ShieldCheck size={16} className="text-emerald-700" />
              <span>Our Safe-Arrival Promise</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              The moment your package reaches our studio, our team photographs the received botanicals and sends a WhatsApp confirmation so you can breathe easily.
            </p>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#FAF8F5] border-t border-[#EAE3DA] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-center sm:text-left">
          <span className="text-[11px] text-stone-500">
            Studio Address provided upon commission confirmation
          </span>
          <button
            onClick={() => {
              onClose();
              onBookCommission();
            }}
            className="w-full sm:w-auto px-5 py-2.5 bg-[#7D323E] hover:bg-[#682833] text-white rounded-lg text-xs font-semibold cursor-pointer transition-colors"
          >
            Book Custom Slot Now &rarr;
          </button>
        </div>

      </div>
    </div>
  );
};
