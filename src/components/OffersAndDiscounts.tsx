import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Category, StorePage } from '../types';
import { heroImg, crochetSunflowerPotImg } from '../data/mockData';

interface OffersAndDiscountsProps {
  onSelectCategory: (category: Category | 'all') => void;
  onNavigatePage: (page: StorePage) => void;
}

export const OffersAndDiscounts: React.FC<OffersAndDiscountsProps> = ({
  onSelectCategory,
  onNavigatePage,
}) => {
  return (
    <section
      aria-labelledby="offers-discounts-heading"
      className="pt-2 pb-12 sm:pb-14 bg-white"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="offers-discounts-heading"
          className="text-center font-sans text-xl sm:text-2xl font-semibold text-[#111111] tracking-tight mb-6"
        >
          Offers And Discounts
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Left Banner: FLAT 10% OFF */}
          <div className="flex flex-col items-center">
            <h3 className="font-sans text-lg sm:text-[22px] font-bold text-[#B30068] tracking-tight mb-2.5 text-center">
              FLAT 10% OFF
            </h3>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#F5EFE9] shadow-sm cursor-pointer text-left"
            >
              <img
                src={heroImg}
                alt="Flat 10% Off Memory Marble Bridal & Resin Keepsakes"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                referrerPolicy="no-referrer"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
              />
              <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 bg-[#111111] group-hover:bg-[#2B2B2B] text-white text-xs font-medium px-4 py-1.5 rounded-full shadow-md transition-colors">
                <span>Explore</span>
                <ArrowRight size={13} />
              </span>
            </button>
          </div>

          {/* Right Banner: From ₹349 & Crochet Bundles */}
          <div className="flex flex-col items-center">
            <h3 className="font-sans text-lg sm:text-[22px] font-bold text-[#B30068] tracking-tight mb-2.5 text-center">
              From ₹349 &amp; Bundle Offers
            </h3>
            <button
              type="button"
              onClick={() => onNavigatePage('crochet')}
              className="group relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#F5EFE9] shadow-sm cursor-pointer text-left"
            >
              <img
                src={crochetSunflowerPotImg}
                alt="Handcrafted Crochet Blooms & Bundle Offers from ₹349"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                referrerPolicy="no-referrer"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
              />
              <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 bg-[#111111] group-hover:bg-[#2B2B2B] text-white text-xs font-medium px-4 py-1.5 rounded-full shadow-md transition-colors">
                <span>Explore</span>
                <ArrowRight size={13} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
