'use client';

import React, { useState } from 'react';
import { useProducts } from '@/hooks/useProducts';
import { useWishlist } from '@/hooks/useWishlist';
import { useDebounce, useIntersection } from '@/hooks/useUtils';
import { useMarketplace } from '@/context/MarketplaceContext';
import { ProductCard } from '@/components/ProductCard';
import { ProductCardSkeleton } from '@/components/LoadingSkeleton';
import { FiltersSidebar, FilterState } from '@/components/FiltersSidebar';
import { EmptyState, ErrorState } from '@/components/States';
import { Navbar } from '@/components/Navbar';
import { FeaturedHero } from '@/components/FeaturedHero';
import { CategoryGrid } from '@/components/CategoryGrid';
import { ToastContainer } from '@/components/ToastContainer';
import { Loader2, ArrowUpDown, ChevronDown, Check } from 'lucide-react';

export default function HomePage() {
  const { searchQuery, selectedCategory, addToast } = useMarketplace();
  const debouncedSearch = useDebounce(searchQuery, 400);

  const { toggleWatchlist, isWatchlisted } = useMarketplace();

  // Active filters state
  const [filters, setFilters] = useState<FilterState>({
    minPrice: '',
    maxPrice: '',
    condition: '',
    format: 'all',
    shipping: 'all',
    rating: '',
    speed: 'all',
  });

  // Sort state
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  // Products hook query (Next.js infinite page query)
  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useProducts(debouncedSearch, selectedCategory);

  // Intersection sentinel
  const sentinelRef = useIntersection(
    () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    { rootMargin: '250px' }
  );

  const allProducts = data?.pages.flatMap((p) => p.products) ?? [];
  const total = data?.pages[0]?.total ?? 0;

  // Apply filters client-side for immediate high-fidelity responses
  let filteredProducts = allProducts.filter((product) => {
    // 1. Price filters
    if (filters.minPrice && product.price < parseFloat(filters.minPrice)) return false;
    if (filters.maxPrice && product.price > parseFloat(filters.maxPrice)) return false;

    // 2. Condition filter
    if (filters.condition) {
      const cond = 
        product.id % 3 === 0 
          ? 'Refurbished' 
          : product.id % 2 === 0 
            ? 'Used' 
            : 'New';
      if (filters.condition === 'Refurbished' && cond !== 'Refurbished') return false;
      if (filters.condition === 'Used' && cond !== 'Used') return false;
      if (filters.condition === 'New' && cond !== 'New') return false;
    }

    // 3. Buying Format filter
    if (filters.format !== 'all') {
      const isAuction = product.id % 4 === 0;
      if (filters.format === 'auction' && !isAuction) return false;
      if (filters.format === 'buy-now' && isAuction) return false;
    }

    // 4. Shipping filter (simulated free shipping on items > $50)
    if (filters.shipping === 'free') {
      const isFree = product.price > 50;
      if (!isFree) return false;
    }

    // 5. Rating filter
    if (filters.rating) {
      if (filters.rating === '4.5' && product.rating < 4.5) return false;
      if (filters.rating === 'top') {
        const feedback = 95 + ((product.id * 7) % 5) + (product.id % 10) / 10;
        if (feedback < 98) return false;
      }
    }

    // 6. Delivery Speed filter (simulated fast delivery on even IDs)
    if (filters.speed === 'fast') {
      const isFast = product.id % 2 === 0;
      if (!isFast) return false;
    }

    return true;
  });

  // Apply sorting client-side
  if (sortBy === 'price-asc') {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
  }

  const sortLabelMap = {
    featured: 'Featured Deals',
    'price-asc': 'Lowest Price + Shipping',
    'price-desc': 'Highest Price',
    rating: 'Best Seller Reviews',
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <Navbar />

      {/* Hero promo area, hidden when actively searching/filtering */}
      {!searchQuery && !selectedCategory && <FeaturedHero />}

      {/* Categories chips icon grid */}
      <CategoryGrid />

      {/* Main product catalog container */}
      <main className="max-w-7xl mx-auto px-4 w-full flex-1 pb-24">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          
          {/* Filters Sidebar */}
          <FiltersSidebar 
            onFiltersChange={setFilters} 
            activeCategory={selectedCategory} 
          />

          {/* Right Product Grid Area */}
          <div className="flex-1 w-full space-y-4">
            
            {/* Feed Control Bar: format tabs & sorting selector */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-gray-200 rounded-xl p-3.5 shadow-sm">
              <div className="flex items-center gap-1">
                {[
                  { label: 'All Items', value: 'all' },
                  { label: 'Buy It Now', value: 'buy-now' },
                  { label: 'Auctions', value: 'auction' },
                ].map((tab) => (
                  <button
                    key={tab.value}
                    onClick={() => {
                      setFilters((prev) => ({ ...prev, format: tab.value as any }));
                      addToast(`Viewing buying format: ${tab.label}`, 'info');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      filters.format === tab.value
                        ? 'bg-blue-50 text-blue-600 border border-blue-200'
                        : 'text-gray-600 hover:bg-gray-50 border border-transparent'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Sorting selector */}
              <div className="relative">
                <button
                  onClick={() => setShowSortDropdown(!showSortDropdown)}
                  className="flex items-center gap-1.5 text-xs font-bold text-gray-700 hover:text-blue-600 transition-colors border border-gray-200 rounded-lg px-3 py-1.5 bg-gray-50/50"
                >
                  <ArrowUpDown size={13} />
                  <span>Sort: {sortLabelMap[sortBy]}</span>
                  <ChevronDown size={12} />
                </button>

                {showSortDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-xl z-30 p-1 fade-in">
                    {(Object.keys(sortLabelMap) as Array<keyof typeof sortLabelMap>).map((opt) => (
                      <button
                        key={opt}
                        onClick={() => {
                          setSortBy(opt);
                          setShowSortDropdown(false);
                        }}
                        className="w-full flex items-center justify-between text-left text-xs px-3 py-2 rounded-lg hover:bg-gray-50 font-semibold text-gray-700"
                      >
                        <span>{sortLabelMap[opt]}</span>
                        {sortBy === opt && <Check size={12} className="text-blue-600" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Results meta text */}
            {!isLoading && !isError && filteredProducts.length > 0 && (
              <p className="text-xs text-gray-400 font-bold">
                Showing <span className="text-gray-600 font-extrabold">{filteredProducts.length}</span> of{' '}
                <span className="text-gray-600 font-extrabold">{total}</span> total results
                {selectedCategory && (
                  <> in <span className="text-blue-600 capitalize">{selectedCategory.replace('-', ' ')}</span></>
                )}
                {searchQuery && (
                  <> for &ldquo;<span className="text-blue-600">{searchQuery}</span>&rdquo;</>
                )}
              </p>
            )}

            {/* Error handling */}
            {isError && (
              <ErrorState
                message={(error as Error)?.message}
                onRetry={() => refetch()}
              />
            )}

            {/* Product card grid */}
            {!isError && (
              <div
                id="products-grid"
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4"
              >
                {/* Skeletons */}
                {isLoading &&
                  Array.from({ length: 12 }).map((_, i) => (
                    <ProductCardSkeleton key={i} />
                  ))}

                {/* Live mapped product cards */}
                {!isLoading &&
                  filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={isWatchlisted(product.id)}
                      onWishlistToggle={() => toggleWatchlist(product)}
                    />
                  ))}
              </div>
            )}

            {/* Empty results view */}
            {!isLoading && !isError && filteredProducts.length === 0 && (
              <EmptyState
                title="No matching listings found"
                description={
                  searchQuery
                    ? `No listings matched "${searchQuery}" with active filters. Try adjusting price sliders or condition formats.`
                    : 'No listings match these filter selections in this category.'
                }
              />
            )}

            {/* Load more page scroll trigger */}
            <div ref={sentinelRef} className="h-1.5 w-full" />

            {/* Lazy load spinner */}
            {isFetchingNextPage && (
              <div className="flex justify-center py-6">
                <Loader2 size={24} className="animate-spin text-blue-600" />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Toast notifications portal */}
      <ToastContainer />
    </div>
  );
}
