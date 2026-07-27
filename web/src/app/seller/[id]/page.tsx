'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useProducts } from '@/hooks/useProducts';
import { useMarketplace } from '@/context/MarketplaceContext';
import { ProductCard } from '@/components/ProductCard';
import { ProductCardSkeleton } from '@/components/LoadingSkeleton';
import { Navbar } from '@/components/Navbar';
import { ToastContainer } from '@/components/ToastContainer';
import { 
  Sparkles, 
  UserPlus, 
  Check, 
  ShieldCheck, 
  Clock, 
  MessageSquare, 
  ThumbsUp, 
  Share2, 
  Award,
  Search,
  Package
} from 'lucide-react';
import Link from 'next/link';

export default function SellerProfilePage() {
  const params = useParams();
  const router = useRouter();
  const sellerId = params.id as string;

  const { isWatchlisted, toggleWatchlist, addToast } = useMarketplace();

  // Follow simulator state
  const [isFollowing, setIsFollowing] = useState(false);
  const [followerCount, setFollowerCount] = useState(12482);
  const [searchInShop, setSearchInShop] = useState('');

  // Tab state: listings vs feedback
  const [tab, setTab] = useState<'listings' | 'feedback'>('listings');

  // Fetch product feed to simulate active listings
  const { data, isLoading } = useProducts('', '');
  const allListings = data?.pages.flatMap((p) => p.products) ?? [];

  // Filter listings by shop search input
  const filteredListings = allListings.filter((product) =>
    product.title.toLowerCase().includes(searchInShop.toLowerCase())
  );

  const handleFollow = () => {
    if (isFollowing) {
      setIsFollowing(false);
      setFollowerCount((prev) => prev - 1);
      addToast('Unfollowed seller.', 'info');
    } else {
      setIsFollowing(true);
      setFollowerCount((prev) => prev + 1);
      addToast('You are now following this seller!', 'success');
    }
  };

  const sellerName = sellerId === 'apex' ? 'Apex Electronics' : 'Apex Electronics';

  // Mock feedback reviews for this seller
  const feedbackLogs = [
    { user: 'm***8', text: 'Fast delivery, item arrived factory sealed. Recommended seller!', rating: 5, date: '2026-07-22' },
    { user: 'k***a', text: 'Great headphones, excellent condition, quick answers in chat.', rating: 5, date: '2026-07-18' },
    { user: 'j***d', text: 'Clean and functional. Refurbished description was fully accurate.', rating: 5, date: '2026-07-14' },
    { user: 's***p', text: 'Box had minor scuffs but product itself is brand new.', rating: 4, date: '2026-07-09' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 w-full flex-1 py-6 pb-24">
        {/* Breadcrumb path */}
        <nav className="flex items-center gap-2 mb-6 text-xs text-gray-500 font-bold">
          <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <span>/</span>
          <span className="text-gray-400">Seller Profile</span>
        </nav>

        {/* ── Seller Header Dashboard Banner ─────────────────────────────────── */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 fade-in">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl font-black shadow-md border border-blue-500 select-none">
              AE
            </div>
            <div className="space-y-1">
              <h1 className="text-lg font-black text-gray-900 flex items-center gap-2">
                {sellerName}
                <span className="bg-blue-100 text-blue-800 text-[10px] font-black px-2 py-0.5 rounded-lg flex items-center gap-0.5">
                  <Award size={11} /> Top Rated Plus
                </span>
              </h1>
              <div className="flex items-center gap-2 text-xs text-gray-500 font-semibold">
                <span className="text-emerald-600 font-extrabold">98.7% Positive Feedback</span>
                <span>•</span>
                <span>{followerCount.toLocaleString()} Followers</span>
                <span>•</span>
                <span>Member since 2014</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleFollow}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border ${
                isFollowing 
                  ? 'bg-blue-50 border-blue-200 text-blue-600 font-extrabold'
                  : 'bg-blue-600 border-blue-600 text-white shadow-sm shadow-blue-100 hover:bg-blue-700'
              }`}
            >
              {isFollowing ? <Check size={14} strokeWidth={2.5} /> : <UserPlus size={14} />}
              <span>{isFollowing ? 'Following' : 'Follow Seller'}</span>
            </button>

            <button
              onClick={() => {
                router.push('/dashboard?tab=messages');
                addToast('Opening conversation channel with seller...', 'info');
              }}
              className="bg-white border border-gray-300 hover:border-gray-400 text-gray-700 font-bold text-xs px-5 py-2.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <MessageSquare size={14} />
              <span>Contact Seller</span>
            </button>
          </div>
        </div>

        {/* ── Key Trust Performance Grid ────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Seller Reputation', value: 'Top Rated Plus', icon: Award, color: 'text-amber-500' },
            { label: 'Typical Response Speed', value: 'Within 2 hours', icon: Clock, color: 'text-blue-500' },
            { label: 'Standard Delivery Speed', value: '1-3 Business Days', icon: ShieldCheck, color: 'text-emerald-500' },
            { label: 'Listed Active Items', value: `${allListings.length} Active Items`, icon: Package, color: 'text-purple-500' },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center gap-3 animate-fade-in">
                <span className={`p-2.5 rounded-xl bg-gray-50 border border-gray-100 ${item.color}`}>
                  <Icon size={18} />
                </span>
                <div>
                  <p className="text-[10px] uppercase font-extrabold text-gray-400">{item.label}</p>
                  <p className="text-xs font-black text-gray-800 mt-0.5">{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Body listings and tabs ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Summary column (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            {/* Seller profile search bar */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm space-y-3">
              <p className="font-extrabold text-xs text-gray-800 uppercase tracking-wider">Search in Shop</p>
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Find items..."
                  value={searchInShop}
                  onChange={(e) => setSearchInShop(e.target.value)}
                  className="w-full text-xs pl-8 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Ratings distribution summaries */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm space-y-3.5 text-xs text-gray-600">
              <h3 className="font-extrabold text-xs text-gray-800 uppercase tracking-wider">Feedback Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between font-bold">
                  <span>👍 Positive Feedback:</span>
                  <span className="text-emerald-600 font-extrabold">98.7%</span>
                </div>
                <div className="flex justify-between">
                  <span> Neutral Reviews:</span>
                  <span className="font-semibold text-gray-700">1.1%</span>
                </div>
                <div className="flex justify-between">
                  <span>👎 Negative Reviews:</span>
                  <span className="font-semibold text-gray-700">0.2%</span>
                </div>
              </div>
              <hr className="border-gray-100" />
              <div className="flex gap-2 items-start text-[10px] leading-relaxed text-gray-500">
                <ShieldCheck size={16} className="text-blue-600 flex-shrink-0 mt-0.5" />
                <span>Top Rated Plus sellers deliver outstanding service and maintain positive feedback scores.</span>
              </div>
            </div>
          </div>

          {/* Right listings grid (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Tab toggles */}
            <div className="flex border-b border-gray-200 mb-2.5">
              {[
                { id: 'listings', label: `Active Listings (${filteredListings.length})` },
                { id: 'feedback', label: 'Recent Feedback Reports' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id as any)}
                  className={`px-4 py-2.5 text-xs font-bold transition-all border-b-2 cursor-pointer ${
                    tab === t.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-400 hover:text-gray-700'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* ── Listings Tab ── */}
            {tab === 'listings' && (
              <>
                {isLoading ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <ProductCardSkeleton key={i} />
                    ))}
                  </div>
                ) : filteredListings.length === 0 ? (
                  <div className="bg-white border border-gray-200 rounded-xl py-16 text-center shadow-sm">
                    <p className="text-gray-400 text-sm">No active listings match your shop search.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {filteredListings.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        isWishlisted={isWatchlisted(product.id)}
                        onWishlistToggle={() => toggleWatchlist(product)}
                      />
                    ))}
                  </div>
                )}
              </>
            )}

            {/* ── Feedback Tab ── */}
            {tab === 'feedback' && (
              <div className="flex flex-col gap-3">
                {feedbackLogs.map((log, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm text-xs space-y-2 fade-in">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 font-bold text-gray-800">
                        <ThumbsUp size={13} className="text-emerald-600 fill-emerald-50" />
                        <span>User: {log.user}</span>
                      </div>
                      <span className="text-[10px] text-gray-400 font-semibold">{log.date}</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed font-semibold">"{log.text}"</p>
                    <div className="flex items-center gap-2">
                      <div className="flex text-amber-400 font-bold text-[10px]">
                        {Array.from({ length: log.rating }).map((_, i) => '★').join('')}
                      </div>
                      <span className="text-[10px] text-gray-400 font-bold">Verified Buyer</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>
      </main>

      <ToastContainer />
    </div>
  );
}
