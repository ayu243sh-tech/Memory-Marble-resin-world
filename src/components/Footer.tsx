import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { MemoryMarbleLogo } from './MemoryMarbleLogo';
import { Category, StorePage } from '../types';

interface FooterProps {
  onOpenPackagingGuide: () => void;
  onOpenAdmin: () => void;
  onOpenLogin: () => void;
  onNavigateCustomPortal: () => void;
  onSelectCategory: (category: Category | 'all') => void;
  onNavigatePage?: (page: StorePage) => void;
  onOpenDropOffLocator: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenPackagingGuide,
  onOpenAdmin,
  onOpenLogin,
  onNavigateCustomPortal,
  onSelectCategory,
  onNavigatePage,
  onOpenDropOffLocator,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSelectCat = (cat: Category | 'all') => {
    if (onNavigatePage && (cat === 'resin' || cat === 'crochet' || cat === 'sketches')) {
      onNavigatePage(cat);
      return;
    }
    if (onNavigatePage && cat === 'all') {
      onNavigatePage('home');
    }
    onSelectCategory(cat);
    setTimeout(() => {
      document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[#111111] text-[#D8D3CA] border-t border-[#262626]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Newsletter & Brand Column (Palmonas Style) */}
          <div className="lg:col-span-4 space-y-5">
            <MemoryMarbleLogo variant="gold" size="md" />
            <p className="text-xs text-[#A39D93] leading-relaxed max-w-sm">
              Bespoke floral preservation, hand-stitched crochet heirlooms, botanical jewelry, and fine-art graphite portraits handcrafted in Shahjahanpur, Uttar Pradesh.
            </p>

            <div className="pt-1 space-y-2.5 max-w-sm">
              <h4 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#F8E7BA]">
                Subscribe for Studio Drops &amp; Offers
              </h4>
              {subscribed ? (
                <div className="flex items-center gap-2 py-2.5 px-3 bg-[#1B1B1B] border border-[#323232] text-xs text-[#F8E7BA]">
                  <Check size={14} />
                  <span>Thank you for joining the Memory Marble studio list.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-stretch">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    aria-label="Email address for studio updates"
                    className="flex-1 min-w-0 bg-[#1B1B1B] border border-[#323232] px-3 py-2 text-xs text-white placeholder-[#7A756D] focus:outline-none focus:border-[#C59B38]"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="px-4 bg-[#F8E7BA] hover:bg-[#E7D095] text-[#111111] text-[11px] font-semibold uppercase tracking-[0.14em] flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                  >
                    <span>Join</span>
                    <ArrowRight size={13} />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2 lg:col-start-6 space-y-3.5 text-xs">
            <h4 className="text-[11px] uppercase tracking-[0.16em] font-semibold text-white">
              Collections
            </h4>
            <ul className="space-y-2.5 text-[#A39D93]">
              <li>
                <button
                  onClick={() => handleSelectCat('all')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  All Keepsakes
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleSelectCat('resin')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Resin Keepsakes
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleSelectCat('crochet')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Crochet Studio
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleSelectCat('jewelry')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Botanical Jewelry
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleSelectCat('sketches')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Sketches &amp; Art
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleSelectCat('giftcards')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Digital Gift Cards
                </button>
              </li>
            </ul>
          </div>

          {/* Studio & Client Care */}
          <div className="lg:col-span-3 space-y-3.5 text-xs">
            <h4 className="text-[11px] uppercase tracking-[0.16em] font-semibold text-white">
              Studio &amp; Client Care
            </h4>
            <ul className="space-y-2.5 text-[#A39D93]">
              <li>
                <button
                  onClick={onNavigateCustomPortal}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Custom Preservation Studio
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenPackagingGuide}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Flower Packing &amp; Mail Guide
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenDropOffLocator}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Courier Drop-Off Locator
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenLogin}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Client Sign In &amp; Order Tracking
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2 space-y-3.5 text-xs">
            <h4 className="text-[11px] uppercase tracking-[0.16em] font-semibold text-white">
              Atelier
            </h4>
            <div className="space-y-2.5 text-[#A39D93]">
              <p>B-14, Heritage Artisan Lane, Shahjahanpur, UP 242001</p>
              <p>
                <a href="mailto:hello@memorymarble.in" className="hover:text-white transition-colors">
                  hello@memorymarble.in
                </a>
              </p>
              <p className="font-mono tabular-nums">+91 98765 43210</p>
              <div className="pt-2">
                <button
                  onClick={onOpenAdmin}
                  className="text-[11px] font-mono text-[#888278] hover:text-[#F8E7BA] transition-colors cursor-pointer"
                >
                  Atelier Admin Console
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Accepted Payments Strip */}
        <div className="mt-12 pt-6 border-t border-[#262626] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#888278]">
          <p>© 2026 Memory Marble. All rights reserved.</p>
          <p className="tracking-[0.08em] uppercase text-[10px] text-[#A39D93]">
            UPI · VISA · MASTERCARD · RUPAY · INSURED DISPATCH
          </p>
          <p>Code <span className="text-[#F8E7BA] font-medium">MEMORY10</span> for 10% off</p>
        </div>
      </div>
    </footer>
  );
};
