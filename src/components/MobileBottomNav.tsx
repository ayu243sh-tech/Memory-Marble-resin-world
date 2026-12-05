import React from 'react';
import { Home, Grid, PenTool, ShoppingBag } from 'lucide-react';

interface MobileBottomNavProps {
  cartCount: number;
  onNavigateHome: () => void;
  onNavigateShop: () => void;
  onNavigateCustomPortal: () => void;
  onOpenCart: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  cartCount,
  onNavigateHome,
  onNavigateShop,
  onNavigateCustomPortal,
  onOpenCart,
}) => {
  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white/95 backdrop-blur-md border-t border-[#EBE7DF] px-4"
    >
      <div className="h-full flex items-center justify-around max-w-md mx-auto">
        <button
          onClick={onNavigateHome}
          className="flex flex-col items-center justify-center gap-0.5 text-[#5A554E] hover:text-[#111111] cursor-pointer"
        >
          <Home size={18} />
          <span className="text-[10px] font-medium">Home</span>
        </button>

        <button
          onClick={onNavigateShop}
          className="flex flex-col items-center justify-center gap-0.5 text-[#5A554E] hover:text-[#111111] cursor-pointer"
        >
          <Grid size={18} />
          <span className="text-[10px] font-medium">Shop</span>
        </button>

        <button
          onClick={onNavigateCustomPortal}
          className="flex flex-col items-center justify-center gap-0.5 text-[#8A6518] hover:text-[#111111] cursor-pointer"
        >
          <PenTool size={18} />
          <span className="text-[10px] font-medium">Custom</span>
        </button>

        <button
          onClick={onOpenCart}
          className="relative flex flex-col items-center justify-center gap-0.5 text-[#5A554E] hover:text-[#111111] cursor-pointer"
        >
          <ShoppingBag size={18} />
          <span className="text-[10px] font-medium tabular-nums">
            Bag{cartCount > 0 ? ` (${cartCount})` : ''}
          </span>
        </button>
      </div>
    </nav>
  );
};
