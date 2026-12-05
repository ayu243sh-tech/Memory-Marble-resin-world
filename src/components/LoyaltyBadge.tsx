import React, { useMemo } from 'react';
import { Award } from 'lucide-react';
import { Order, CustomCommission } from '../types';

interface LoyaltyBadgeProps {
  orders: Order[];
  commissions: CustomCommission[];
  variant?: 'compact' | 'full';
}

interface LoyaltyTier {
  name: string;
  minPoints: number;
  nextPoints: number | null;
  nextTierName: string | null;
  perk: string;
}

const TIERS: LoyaltyTier[] = [
  {
    name: 'Keepsake Collector',
    minPoints: 0,
    nextPoints: 100,
    nextTierName: 'Atelier Patron',
    perk: 'Complimentary archival gift card & care kit on every order',
  },
  {
    name: 'Atelier Patron',
    minPoints: 100,
    nextPoints: 250,
    nextTierName: 'Heirloom Circle',
    perk: '5% repeat patron privilege & priority resin curing slot',
  },
  {
    name: 'Heirloom Circle',
    minPoints: 250,
    nextPoints: null,
    nextTierName: null,
    perk: '10% lifetime repeat discount & complimentary 24k gold leaf accent',
  },
];

export const LoyaltyBadge: React.FC<LoyaltyBadgeProps> = ({
  orders,
  commissions,
  variant = 'full',
}) => {
  const { totalSpent, purchaseCount, points, currentTier, progressPercent, pointsRemaining } =
    useMemo(() => {
      const orderSpent = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
      const commissionSpent = commissions.reduce((sum, c) => sum + (Number(c.amount) || 0), 0);
      const spent = orderSpent + commissionSpent;
      const count = orders.length + commissions.length;
      // 1 point per ₹100 invested in keepsakes
      const pts = Math.floor(spent / 100);

      let tier = TIERS[0];
      for (const candidate of TIERS) {
        if (pts >= candidate.minPoints) {
          tier = candidate;
        }
      }

      let pct = 100;
      let remaining = 0;
      if (tier.nextPoints !== null) {
        const span = tier.nextPoints - tier.minPoints;
        const gained = pts - tier.minPoints;
        pct = Math.min(100, Math.max(4, Math.round((gained / span) * 100)));
        remaining = Math.max(0, tier.nextPoints - pts);
      }

      return {
        totalSpent: spent,
        purchaseCount: count,
        points: pts,
        currentTier: tier,
        progressPercent: pts === 0 ? 0 : pct,
        pointsRemaining: remaining,
      };
    }, [orders, commissions]);

  if (variant === 'compact') {
    return (
      <div className="mb-5 p-3.5 sm:p-4 rounded-xl bg-[#FDF2F4] border border-[#EBD6DA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-white border border-[#E4C3CA] flex items-center justify-center text-[#6E2A35] shrink-0">
            <Award size={18} />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-serif text-sm sm:text-base font-semibold text-[#1C1917]">
                {currentTier.name}
              </span>
              <span className="text-[#D8B0B8]" aria-hidden="true">·</span>
              <span className="font-mono text-xs font-semibold text-[#6E2A35] tabular-nums">
                {points} pts
              </span>
            </div>
            <p className="text-[11px] text-[#575049] truncate">
              {currentTier.nextTierName
                ? `${pointsRemaining} pts to ${currentTier.nextTierName}`
                : currentTier.perk}
            </p>
          </div>
        </div>

        <div className="w-full sm:w-48 shrink-0 space-y-1">
          <div className="flex items-center justify-between text-[10px] text-[#6B6259] font-mono tabular-nums">
            <span>{purchaseCount} {purchaseCount === 1 ? 'order' : 'orders'}</span>
            <span>
              {currentTier.nextPoints !== null
                ? `${points} / ${currentTier.nextPoints} pts`
                : 'Max Tier'}
            </span>
          </div>
          <div
            className="w-full h-1.5 bg-[#EBD6DA] rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Loyalty progress: ${points} points`}
          >
            <div
              className="h-full bg-[#6E2A35] rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-label="Collector Loyalty Status"
      className="p-5 rounded-xl bg-[#FDF2F4] border border-[#EBD6DA] space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-white border border-[#E4C3CA] flex items-center justify-center text-[#6E2A35] shrink-0">
            <Award size={20} />
          </div>
          <div>
            <span className="text-[11px] font-medium text-[#8C6D3F] block">
              Atelier Loyalty Status
            </span>
            <h4 className="font-serif text-xl font-semibold text-[#1C1917] leading-tight">
              {currentTier.name}
            </h4>
          </div>
        </div>

        <div className="sm:text-right">
          <span className="font-mono text-lg font-semibold text-[#6E2A35] tabular-nums block">
            {points} Keepsake Points
          </span>
          <span className="text-[11px] text-[#6B6259] font-mono tabular-nums">
            ₹{totalSpent.toLocaleString('en-IN')} across {purchaseCount}{' '}
            {purchaseCount === 1 ? 'keepsake order' : 'keepsake orders'}
          </span>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#575049]">
            {currentTier.nextTierName
              ? `${pointsRemaining} more points to unlock ${currentTier.nextTierName}`
              : 'Highest patron tier unlocked'}
          </span>
          <span className="font-mono text-[11px] font-medium text-[#1C1917] tabular-nums">
            {currentTier.nextPoints !== null
              ? `${points} / ${currentTier.nextPoints} pts`
              : '250+ pts'}
          </span>
        </div>
        <div
          className="w-full h-2 bg-[#EBD6DA] rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Loyalty progress: ${progressPercent}%`}
        >
          <div
            className="h-full bg-[#6E2A35] rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Current Tier Benefit + Earning Rate */}
      <div className="pt-3 border-t border-[#EBD6DA] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#575049]">
        <span>
          <strong className="text-[#1C1917] font-medium">Current Privilege:</strong>{' '}
          {currentTier.perk}
        </span>
        <span className="font-mono text-[#6B6259] whitespace-nowrap shrink-0">
          Earn 1 pt per ₹100 spent
        </span>
      </div>
    </section>
  );
};
