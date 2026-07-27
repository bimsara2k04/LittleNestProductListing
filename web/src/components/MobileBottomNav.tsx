'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Home, Grid, Search, Heart, User, ShoppingBag } from 'lucide-react';
import { useMarketplace } from '@/context/MarketplaceContext';

export function MobileBottomNav() {
  const router = useRouter();
  const { cart, watchlist } = useMarketplace();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearchFocus = () => {
    router.push('/');
    setTimeout(() => {
      const searchInput = document.getElementById('product-search') || document.querySelector('input[type="text"]');
      if (searchInput) {
        (searchInput as HTMLInputElement).focus();
        (searchInput as HTMLInputElement).scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  const handleCategoriesScroll = () => {
    router.push('/');
    setTimeout(() => {
      const catHeading = document.querySelector('h2');
      if (catHeading) {
        catHeading.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  return (
    <>
      {/* ── Floating Cart Button ───────────────────────────────────────────── */}
      {cartCount > 0 && (
        <Link
          href="/dashboard?tab=cart"
          className="fixed bottom-18 right-4 z-40 bg-blue-600 text-white rounded-full p-3.5 shadow-2xl md:hidden flex items-center justify-center hover:scale-110 active:scale-95 transition-all cursor-pointer border border-blue-500 animate-bounce"
        >
          <ShoppingBag size={20} />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-[9px] w-4 h-4 flex items-center justify-center font-black border border-white">
            {cartCount}
          </span>
        </Link>
      )}

      {/* ── Bottom Mobile Sticky Navigation ─────────────────────────────── */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 md:hidden h-14 flex items-center justify-around text-gray-500 px-2 shadow-inner">
        
        {/* Home */}
        <Link
          href="/"
          className="flex flex-col items-center justify-center flex-1 h-full gap-0.5 hover:text-blue-600 transition-colors"
        >
          <Home size={18} />
          <span className="text-[9px] font-bold">Home</span>
        </Link>

        {/* Categories */}
        <button
          onClick={handleCategoriesScroll}
          className="flex flex-col items-center justify-center flex-1 h-full gap-0.5 hover:text-blue-600 transition-colors cursor-pointer"
        >
          <Grid size={18} />
          <span className="text-[9px] font-bold">Categories</span>
        </button>

        {/* Search */}
        <button
          onClick={handleSearchFocus}
          className="flex flex-col items-center justify-center flex-1 h-full gap-0.5 hover:text-blue-600 transition-colors cursor-pointer"
        >
          <Search size={18} />
          <span className="text-[9px] font-bold">Search</span>
        </button>

        {/* Watchlist */}
        <Link
          href="/dashboard?tab=watchlist"
          className="flex flex-col items-center justify-center flex-1 h-full gap-0.5 hover:text-blue-600 transition-colors relative"
        >
          <Heart size={18} />
          {watchlist.length > 0 && (
            <span className="absolute top-2.5 right-6 w-1.5 h-1.5 rounded-full bg-red-500" />
          )}
          <span className="text-[9px] font-bold">Watchlist</span>
        </Link>

        {/* Profile */}
        <Link
          href="/dashboard"
          className="flex flex-col items-center justify-center flex-1 h-full gap-0.5 hover:text-blue-600 transition-colors"
        >
          <User size={18} />
          <span className="text-[9px] font-bold">Profile</span>
        </Link>

      </nav>
    </>
  );
}
