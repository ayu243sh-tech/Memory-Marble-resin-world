import React from 'react';
import { Category, StorePage } from '../types';
import {
  resinCategoryImg,
  crochetRoseBouquetImg,
  jewelryCategoryImg,
  sketchesCategoryImg,
  crochetBunnyPlushImg,
  digitalGiftCardImg,
} from '../data/mockData';

interface CategoryGridProps {
  onSelectCategory: (category: Category) => void;
  onNavigatePage?: (page: StorePage) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  onSelectCategory,
  onNavigatePage,
}) => {
  const categories: {
    id: Category;
    label: string;
    image: string;
    targetPage?: Exclude<StorePage, 'home'>;
  }[] = [
    {
      id: 'resin',
      label: 'RESIN KEEPSAKES',
      image: resinCategoryImg,
      targetPage: 'resin',
    },
    {
      id: 'crochet',
      label: 'CROCHET STUDIO',
      image: crochetRoseBouquetImg,
      targetPage: 'crochet',
    },
    {
      id: 'jewelry',
      label: 'JEWELRY',
      image: jewelryCategoryImg,
    },
    {
      id: 'sketches',
      label: 'SKETCHES',
      image: sketchesCategoryImg,
      targetPage: 'sketches',
    },
    {
      id: 'crochet',
      label: 'PLUSH & HOME',
      image: crochetBunnyPlushImg,
      targetPage: 'crochet',
    },
    {
      id: 'giftcards',
      label: 'GIFT CARDS',
      image: digitalGiftCardImg,
    },
  ];

  const handleCategoryClick = (cat: (typeof categories)[number]) => {
    if (cat.targetPage && onNavigatePage) {
      onNavigatePage(cat.targetPage);
      return;
    }
    onSelectCategory(cat.id);
    document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      aria-label="Shop by Category"
      className="py-10 sm:py-12 bg-white"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3.5 sm:gap-5">
          {categories.map((cat) => (
            <button
              key={cat.label}
              type="button"
              onClick={() => handleCategoryClick(cat)}
              className="group flex flex-col items-center text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              <div className="w-full aspect-square bg-[#F5F2EC] overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="mt-2.5 text-[10px] sm:text-[11px] font-medium tracking-[0.1em] uppercase text-[#222222] group-hover:text-[#B30068] transition-colors">
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
