import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { artistStudioImg, INITIAL_REVIEWS } from '../data/mockData';

interface AboutArtistProps {
  onExploreWork: () => void;
  onBookCommission: () => void;
}

export const AboutArtist: React.FC<AboutArtistProps> = ({
  onExploreWork,
  onBookCommission,
}) => {
  const [reviewIdx, setReviewIdx] = useState(0);
  const activeReview = INITIAL_REVIEWS[reviewIdx];

  const prevReview = () =>
    setReviewIdx((prev) => (prev - 1 + INITIAL_REVIEWS.length) % INITIAL_REVIEWS.length);
  const nextReview = () =>
    setReviewIdx((prev) => (prev + 1) % INITIAL_REVIEWS.length);

  return (
    <section id="about-section" className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left 5 Columns: Unobstructed Studio Portrait */}
          <div className="lg:col-span-5">
            <div className="h-full min-h-[320px] lg:min-h-[480px] overflow-hidden border border-[#EBE7DF] bg-[#FAF8F4]">
              <img
                src={artistStudioImg}
                alt="Ayush Maurya working in the Memory Marble studio in Shahjahanpur"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right 7 Columns: Atelier Philosophy + Client Note */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#8A6518] font-medium">
                <span>The Atelier</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#6E6860]">Founded by Ayush Maurya</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl text-[#111111] font-normal leading-tight">
                &ldquo;Every keepsake is poured and finished as if it belonged to our own family.&rdquo;
              </h2>

              <div className="space-y-3 text-sm text-[#5A554E] leading-relaxed max-w-2xl">
                <p>
                  Memory Marble began in Shahjahanpur with a quiet conviction: fragile, fleeting memories deserve the permanence of carved stone. Whether preserving a bridal varmala, encasing a pet&apos;s fur lock, or shading a graphite portrait, there is no assembly line here.
                </p>
                <p>
                  Every botanical specimen is dehydrated in fine silica, suspended in UV-stabilized optical resin across slow multi-day pours, and hand-buffed to a glass finish.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={onBookCommission}
                  className="px-6 py-2.5 bg-[#111111] hover:bg-[#2B2B2B] text-white text-[11px] uppercase tracking-[0.16em] font-semibold cursor-pointer transition-colors"
                >
                  Commission a Piece
                </button>
                <button
                  onClick={onExploreWork}
                  className="px-6 py-2.5 bg-white hover:bg-[#111111] hover:text-white border border-[#111111] text-[#111111] text-[11px] uppercase tracking-[0.16em] font-semibold cursor-pointer transition-colors"
                >
                  Browse Ready Works
                </button>
              </div>
            </div>

            {/* Integrated Client Note Switcher */}
            <div className="pt-8 border-t border-[#EBE7DF] space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#8A6518] font-medium">
                  Verified Client Note · 4.96 / 5.0 Average Rating
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={prevReview}
                    aria-label="Previous client note"
                    className="p-1.5 border border-[#EBE7DF] bg-white hover:border-[#111111] text-[#111111] cursor-pointer transition-colors"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <span className="text-xs font-mono text-[#6E6860] px-1.5 tabular-nums">
                    {reviewIdx + 1}/{INITIAL_REVIEWS.length}
                  </span>
                  <button
                    onClick={nextReview}
                    aria-label="Next client note"
                    className="p-1.5 border border-[#EBE7DF] bg-white hover:border-[#111111] text-[#111111] cursor-pointer transition-colors"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>

              <blockquote className="text-sm text-[#111111] leading-relaxed">
                &ldquo;{activeReview.quote}&rdquo;
              </blockquote>

              <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6860]">
                <span className="font-semibold text-[#111111]">{activeReview.author}</span>
                <span aria-hidden="true">·</span>
                <span>{activeReview.location}</span>
                <span aria-hidden="true">·</span>
                <span className="italic">{activeReview.productName}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
