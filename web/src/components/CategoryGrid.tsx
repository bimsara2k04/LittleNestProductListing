'use client';

import React from 'react';
import { 
  Laptop, 
  Car, 
  Shirt, 
  Home, 
  Trophy, 
  Sparkles, 
  Coins, 
  Gamepad2, 
  Tv, 
  Smartphone 
} from 'lucide-react';
import { useMarketplace } from '@/context/MarketplaceContext';

interface CategoryItem {
  name: string;
  slug: string;
  color: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

export function CategoryGrid() {
  const { selectedCategory, setSelectedCategory } = useMarketplace();

  const categoriesList: CategoryItem[] = [
    { name: 'Motors', slug: 'vehicle', color: 'bg-red-50 text-red-600 border-red-100 hover:bg-red-100/50', icon: Car },
    { name: 'Fashion', slug: 'mens-shirts', color: 'bg-pink-50 text-pink-600 border-pink-100 hover:bg-pink-100/50', icon: Shirt },
    { name: 'Electronics', slug: 'smartphones', color: 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100/50', icon: Tv },
    { name: 'Home & Garden', slug: 'home-decoration', color: 'bg-green-50 text-green-600 border-green-100 hover:bg-green-100/50', icon: Home },
    { name: 'Sports', slug: 'sports-accessories', color: 'bg-orange-50 text-orange-600 border-orange-100 hover:bg-orange-100/50', icon: Trophy },
    { name: 'Collectibles', slug: 'womens-jewellery', color: 'bg-yellow-50 text-yellow-700 border-yellow-100 hover:bg-yellow-100/50', icon: Coins },
    { name: 'Toys & Hobbies', slug: 'toys', color: 'bg-indigo-50 text-indigo-600 border-indigo-100 hover:bg-indigo-100/50', icon: Gamepad2 },
    { name: 'Beauty', slug: 'beauty', color: 'bg-purple-50 text-purple-600 border-purple-100 hover:bg-purple-100/50', icon: Sparkles },
    { name: 'Computers', slug: 'laptops', color: 'bg-cyan-50 text-cyan-600 border-cyan-100 hover:bg-cyan-100/50', icon: Laptop },
    { name: 'Mobile Phones', slug: 'smartphones', color: 'bg-teal-50 text-teal-600 border-teal-100 hover:bg-teal-100/50', icon: Smartphone }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-4 mb-4">
      <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">
        Explore Categories
      </h2>
      <div className="flex gap-3 overflow-x-auto pb-3 -mx-4 px-4 scrollbar-none">
        {categoriesList.map((cat, idx) => {
          const Icon = cat.icon;
          const isActive = selectedCategory === cat.slug;

          return (
            <button
              key={`${cat.slug}-${idx}`}
              onClick={() => setSelectedCategory(isActive ? '' : cat.slug)}
              className={`flex-shrink-0 flex items-center gap-3 px-4 py-3 rounded-xl border text-xs font-bold transition-all duration-300 transform hover:-translate-y-0.5 shadow-sm hover:shadow-md cursor-pointer ${
                isActive 
                  ? 'bg-blue-600 border-blue-600 text-white shadow-blue-100'
                  : `${cat.color} border-gray-200 text-gray-800`
              }`}
            >
              <span className={`p-1.5 rounded-lg flex items-center justify-center ${isActive ? 'bg-white/20' : 'bg-white shadow-sm'}`}>
                <Icon size={16} />
              </span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
