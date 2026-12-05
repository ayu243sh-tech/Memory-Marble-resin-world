import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  heroImg,
  crochetRoseBouquetImg,
  sketchesCategoryImg,
} from '../data/mockData';
import { StorePage } from '../types';

interface HeroProps {
  onExploreClick: () => void;
  onCustomOrderClick: () => void;
  onNavigatePage?: (page: StorePage) => void;
}

interface HeroSlide {
  id: string;
  brandKicker: string;
  serifTitle: string;
  spacedSubline: string;
  campaignHeadline: string;
  codeLabel: string;
  codeValue: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  targetPage?: Exclude<StorePage, 'home'>;
}

const SLIDES: HeroSlide[] = [
  {
    id: 'wedding-edit',
    brandKicker: 'Memory Marble',
    serifTitle: 'Wedding',
    spacedSubline: 'Keepsake Edit',
    campaignHeadline: 'FLAT 10% OFF FIRST KEEPSAKE',
    codeLabel: 'Code:',
    codeValue: 'MEMORY10',
    ctaLabel: 'SHOP NOW',
    image: heroImg,
    imageAlt: 'Memory Marble Bridal Floral Resin Keepsake Collection',
  },
  {
    id: 'crochet-studio',
    brandKicker: 'Memory Marble',
    serifTitle: 'Crochet',
    spacedSubline: 'Forever Blooms',
    campaignHeadline: '30 HAND-STITCHED DESIGNS',
    codeLabel: '100% Cotton ·',
    codeValue: 'ZERO WILT',
    ctaLabel: 'EXPLORE CROCHET',
    image: crochetRoseBouquetImg,
    imageAlt: 'Memory Marble Handcrafted Crochet Rose Bouquet',
    targetPage: 'crochet',
  },
  {
    id: 'fine-sketches',
    brandKicker: 'Memory Marble',
    serifTitle: 'Portraits',
    spacedSubline: 'Archival Sketch',
    campaignHeadline: 'HAND-DRAWN HEIRLOOM ART',
    codeLabel: 'Paper:',
    codeValue: '300GSM COTTON',
    ctaLabel: 'VIEW SKETCHES',
    image: sketchesCategoryImg,
    imageAlt: 'Memory Marble Custom Charcoal and Graphite Portrait',
    targetPage: 'sketches',
  },
];

export const Hero: React.FC<HeroProps> = ({
  onExploreClick,
  onNavigatePage,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = SLIDES[activeSlide];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const handleSlideAction = () => {
    if (current.targetPage && onNavigatePage) {
      onNavigatePage(current.targetPage);
    } else {
      onExploreClick();
    }
  };

  return (
    <section
      aria-label="Featured Storefront Campaigns"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-[430px] sm:h-[490px] lg:h-[550px] overflow-hidden bg-[#8E796D]"
    >
      {/* Full-Bleed Slide Photography */}
      <img
        key={current.id}
        src={current.image}
        alt={current.imageAlt}
        className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500"
        referrerPolicy="no-referrer"
      />

      {/* Measured Warm Editorial Scrim for Crisp Left Text Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#5A493F]/90 via-[#6B574B]/60 to-[#4A3C34]/15"
      />

      {/* Centered Editorial Lockup */}
      <div className="relative z-10 max-w-[1380px] mx-auto h-full px-14 sm:px-20 lg:px-24 flex items-center">
        <div className="max-w-lg text-left">
          <p className="text-[11px] sm:text-xs font-light tracking-[0.38em] text-white/90 uppercase mb-2">
            {current.brandKicker}
          </p>

          <h1 className="font-serif font-light text-5xl sm:text-6xl lg:text-[4.75rem] text-white leading-[0.95] tracking-tight">
            {current.serifTitle}
          </h1>

          <p className="text-[11px] sm:text-xs font-light tracking-[0.44em] text-white/95 uppercase mt-1.5">
            {current.spacedSubline}
          </p>

          <p className="mt-6 text-xl sm:text-2xl lg:text-[2rem] font-bold tracking-[0.04em] text-white uppercase leading-tight">
            {current.campaignHeadline}
          </p>

          <p className="mt-2 text-base sm:text-lg text-white/95 font-light">
            {current.codeLabel}{' '}
            <strong className="font-semibold tracking-wide">{current.codeValue}</strong>
          </p>

          <div className="mt-6">
            <button
              type="button"
              onClick={handleSlideAction}
              className="inline-flex items-center justify-center border border-white/85 bg-transparent hover:bg-white text-white hover:text-[#1C1917] px-7 py-2.5 text-xs font-medium tracking-[0.22em] uppercase transition-colors cursor-pointer whitespace-nowrap"
            >
              {current.ctaLabel}
            </button>
          </div>
        </div>
      </div>

      {/* Left Carousel Arrow */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous campaign slide"
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-white text-[#1C1917] shadow-md flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
      >
        <ChevronLeft size={18} strokeWidth={1.75} />
      </button>

      {/* Right Carousel Arrow */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next campaign slide"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-white text-[#1C1917] shadow-md flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
      >
        <ChevronRight size={18} strokeWidth={1.75} />
      </button>

      {/* Bottom Slide Progress Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActiveSlide(idx)}
            aria-label={`View slide ${idx + 1}: ${slide.serifTitle}`}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              activeSlide === idx
                ? 'w-7 bg-white'
                : 'w-2 bg-white/45 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
