import React from 'react';
import { Palette, PackageCheck, Gift, ArrowRight, FileText } from 'lucide-react';

interface HowItWorksProps {
  onStartCustomOrder: () => void;
  onOpenPackagingGuide: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({
  onStartCustomOrder,
  onOpenPackagingGuide,
}) => {
  const steps = [
    {
      num: '01',
      title: 'Choose & Customize',
      subtitle: 'Select style & share your vision',
      desc: 'Pick your keepsake silhouette (LED lamp, jewelry pendant, or portrait). Upload your photo reference, choose gold leaf and flower themes, or describe what elements you wish to embed.',
      icon: Palette,
      time: 'Instant Online'
    },
    {
      num: '02',
      title: 'Send Your Materials',
      subtitle: 'Safe mail instructions provided',
      desc: 'For resin preservation, safely mail us your wedding petals, hair locks, or sentimental items using our clear care guide. We provide continuous photo tracking once your package arrives.',
      icon: PackageCheck,
      time: '2–3 Day Delivery'
    },
    {
      num: '03',
      title: 'Handcrafted & Delivered',
      subtitle: 'Slow cured & lovingly packaged',
      desc: 'We dehydrate botanicals, pour archival resin in gradual bubble-free layers, hand-polish the piece, and ship your finished treasure in our signature gold-stamped keepsake box.',
      icon: Gift,
      time: '2–3 Weeks Creation'
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#F5EFE8] border-y border-[#E6DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8C5D23] block mb-2">
            Demystifying Custom Orders
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#221B16] font-normal tracking-tight">
            How Your Memories Become Art
          </h2>
          <p className="mt-3 text-sm text-stone-600">
            Trusting someone with irreplaceable sentimental items requires total transparency. Here is our simple 3-step journey from your hands to your home.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="relative bg-[#FAF8F5] rounded-2xl p-7 border border-[#E5DACD] shadow-sm flex flex-col justify-between"
              >
                <div>
                  {/* Step Editorial Number & Icon Header */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-serif text-3xl font-light text-[#C5A059] tabular-nums">
                      {step.num}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-[#FAF0E6] border border-[#DFC386]/40 flex items-center justify-center text-[#8C5D23]">
                      <Icon size={22} />
                    </div>
                  </div>

                  <span className="text-[11px] uppercase tracking-wider text-stone-500 font-medium block mb-1">
                    {step.subtitle}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#221B16] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EAE1D5] flex items-center justify-between text-[11px] text-stone-500">
                  <span className="font-medium text-[#7D323E]">Timeline</span>
                  <span className="font-mono text-stone-700">{step.time}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Callout bar */}
        <div className="mt-12 bg-white rounded-xl p-4 sm:p-6 border border-[#E3D7C8] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 text-left min-w-0 w-full sm:w-auto">
            <div className="p-2.5 rounded-lg bg-[#F5EBEB] text-[#7D323E] shrink-0 mt-0.5 sm:mt-0">
              <FileText size={20} />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-sm font-semibold text-stone-900 leading-snug">
                Sending sensitive wedding flowers or memorial relics?
              </h4>
              <p className="text-xs text-stone-500 mt-0.5">
                Read our step-by-step packing guide to ensure your botanicals arrive fresh and intact.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <button
              onClick={onOpenPackagingGuide}
              className="px-4 py-2.5 sm:py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-lg text-xs font-semibold cursor-pointer transition-colors text-center"
            >
              Packaging Guide
            </button>
            <button
              onClick={onStartCustomOrder}
              className="px-5 py-2.5 sm:py-2 bg-[#7D323E] hover:bg-[#682833] text-white rounded-lg text-xs font-semibold cursor-pointer transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Start Custom Order</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
