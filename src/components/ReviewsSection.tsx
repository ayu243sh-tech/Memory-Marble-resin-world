import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { INITIAL_REVIEWS } from '../data/mockData';

export const ReviewsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const reviews = INITIAL_REVIEWS;

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="py-16 sm:py-20 bg-[#FAF8F5] border-b border-[#EAE3DA]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="flex items-center justify-center gap-1.5 text-xs uppercase tracking-[0.2em] font-semibold text-[#8C5D23] mb-2">
            <ShieldCheck size={14} className="text-[#C5A059]" />
            <span>Trusted with Irreplaceable Sentiments</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#221B16] font-normal tracking-tight">
            Loved by Couples & Families
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-stone-600">
            Real stories from clients who entrusted us with their most sentimental memories.
          </p>
        </div>

        {/* Testimonials Carousel Card */}
        <div className="relative bg-white rounded-2xl border border-[#DACFBF] shadow-md p-7 sm:p-12 overflow-hidden">
          <Quote size={60} className="absolute top-6 right-8 text-[#FAF0E6] -z-0 pointer-events-none" />

          <div className="relative z-10 flex flex-col justify-between min-h-[220px]">
            <div>
              {/* Star Rating & Verified Marker */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                  <span className="ml-1.5 font-mono text-xs font-semibold text-stone-800">
                    5.0 / 5.0
                  </span>
                </div>

                <div className="flex items-center gap-1 text-xs text-stone-500">
                  <CheckCircle2 size={13} className="text-emerald-700" />
                  <span>Verified Commission</span>
                </div>
              </div>

              {/* Title & Quote */}
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#221B16] mb-3">
                &ldquo;{reviews[activeIndex].title}&rdquo;
              </h3>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-normal">
                {reviews[activeIndex].quote}
              </p>
            </div>

            {/* Author Attribution & Product Info */}
            <div className="mt-8 pt-6 border-t border-[#F2ECE4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="font-serif font-bold text-base text-[#221B16] block">
                  {reviews[activeIndex].author}
                </span>
                <div className="flex items-center gap-2 text-xs text-stone-500 mt-0.5">
                  <span>{reviews[activeIndex].location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="italic text-[#8C5D23] font-medium">
                    {reviews[activeIndex].productName}
                  </span>
                </div>
              </div>

              {/* Carousel Navigation Buttons */}
              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  onClick={prevReview}
                  className="w-10 h-10 rounded-full border border-stone-200 bg-white hover:bg-stone-100 text-stone-700 flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                  aria-label="Previous review"
                >
                  <ChevronLeft size={18} />
                </button>
                <div className="text-xs font-mono text-stone-400 px-2">
                  {activeIndex + 1} / {reviews.length}
                </div>
                <button
                  onClick={nextReview}
                  className="w-10 h-10 rounded-full border border-stone-200 bg-white hover:bg-stone-100 text-stone-700 flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                  aria-label="Next review"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Trust metrics bar */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-xs">
          <div className="bg-white p-3.5 rounded-xl border border-[#EAE3DA]">
            <span className="font-serif text-xl font-bold text-[#221B16] block tabular-nums">4.96 ★</span>
            <span className="text-stone-500 text-[11px]">Average Client Rating</span>
          </div>
          <div className="bg-white p-3.5 rounded-xl border border-[#EAE3DA]">
            <span className="font-serif text-xl font-bold text-[#221B16] block tabular-nums">100%</span>
            <span className="text-stone-500 text-[11px]">Secure Bubblewrap Shipping</span>
          </div>
          <div className="bg-white p-3.5 rounded-xl border border-[#EAE3DA]">
            <span className="font-serif text-xl font-bold text-[#221B16] block tabular-nums">3,200+</span>
            <span className="text-stone-500 text-[11px]">Wedding Blooms Preserved</span>
          </div>
          <div className="bg-white p-3.5 rounded-xl border border-[#EAE3DA]">
            <span className="font-serif text-xl font-bold text-[#221B16] block tabular-nums">Zero</span>
            <span className="text-stone-500 text-[11px]">UV Yellowing Guarantee</span>
          </div>
        </div>

      </div>
    </section>
  );
};
