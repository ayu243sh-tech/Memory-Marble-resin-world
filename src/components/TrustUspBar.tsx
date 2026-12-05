import React from 'react';
import { Sparkles, Feather, Gem, ShieldCheck } from 'lucide-react';

export const TrustUspBar: React.FC = () => {
  const pillars = [
    {
      icon: Sparkles,
      title: 'UV-Stable Optical Resin',
      subtitle: 'Museum-grade non-yellowing botanical casting cured in slow multi-day pours.',
    },
    {
      icon: Feather,
      title: '100% Combed Cotton',
      subtitle: 'Mercerized soft-touch crochet yarns stitched by hand with zero-wilt wire stems.',
    },
    {
      icon: Gem,
      title: '18k Gold Vermeil',
      subtitle: 'Tarnish-resistant botanical lockets, rings, and archival 24k gold leaf accents.',
    },
    {
      icon: ShieldCheck,
      title: 'Insured Worldwide Dispatch',
      subtitle: 'Complimentary insured courier shipping on orders over ₹1,999 from Shahjahanpur.',
    },
  ];

  return (
    <section
      aria-label="Material Standards and Craftsmanship"
      className="py-12 bg-[#FAF8F4] border-t border-[#EBE7DF]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-white border border-[#EBE7DF] flex items-center justify-center shrink-0 text-[#8A6518]">
                  <Icon size={18} strokeWidth={1.6} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#5A554E] leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
