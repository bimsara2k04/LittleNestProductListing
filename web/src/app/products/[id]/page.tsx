'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useProduct, useRelatedProducts } from '@/hooks/useProducts';
import { useMarketplace } from '@/context/MarketplaceContext';
import { ProductImage } from '@/components/ProductImage';
import { PriceTag } from '@/components/PriceTag';
import { RatingBadge } from '@/components/RatingBadge';
import { ProductCard } from '@/components/ProductCard';
import { ProductDetailsTabs } from '@/components/ProductDetailsTabs';
import { ProductDetailSkeleton } from '@/components/LoadingSkeleton';
import { ErrorState } from '@/components/States';
import { Navbar } from '@/components/Navbar';
import { ToastContainer } from '@/components/ToastContainer';
import {
  ArrowLeft,
  Heart,
  Package,
  Shield,
  Truck,
  RotateCcw,
  Sparkles,
  ShoppingBag,
  Clock,
  ChevronRight,
  Info,
  DollarSign
} from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = parseInt(params.id as string);

  const { data: product, isLoading, isError, error, refetch } = useProduct(id);
  const { 
    addToCart, 
    toggleWatchlist, 
    isWatchlisted, 
    placeBidOrOffer, 
    addToast 
  } = useMarketplace();

  const [activeImage, setActiveImage] = useState(0);
  const [zoomStyle, setZoomStyle] = useState({ display: 'none', backgroundPosition: '0% 0%' });
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [offerAmount, setOfferAmount] = useState('');
  const [offerMessage, setOfferMessage] = useState('');

  const { data: related } = useRelatedProducts(
    product?.category ?? '',
    id
  );

  if (isLoading) return <><Navbar /><ProductDetailSkeleton /><ToastContainer /></>;
  if (isError || !product)
    return (
      <>
        <Navbar />
        <ErrorState
          message={(error as Error)?.message}
          onRetry={() => refetch()}
        />
        <ToastContainer />
      </>
    );

  const watchlisted = isWatchlisted(product.id);
  const inStock = product.stock > 0;
  const allImages = product.images?.length ? product.images : [product.thumbnail];

  // Mock enrichment parameters
  const condition = 
    product.id % 3 === 0 
      ? 'Certified Refurbished' 
      : product.id % 2 === 0 
        ? 'Used - Excellent' 
        : 'New';

  const sellerName = 'Apex Electronics';
  const sellerFeedback = 98.7;
  const sellerSales = '248,918';
  const shippingText = product.price > 50 ? 'Free Expedited Delivery' : '+$4.99 Standard Shipping';
  const deliveryEstimate = 'Est. Delivery: 3 business days';

  // Mouse move handler for magnifying glass zoom effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      display: 'block',
      backgroundPosition: `${x}% ${y}%`,
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none', backgroundPosition: '0% 0%' });
  };

  // Buy It Now quick action
  const handleBuyNow = () => {
    if (inStock) {
      addToCart(product, 1);
      router.push('/checkout');
    }
  };

  const handleOfferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(offerAmount);
    if (isNaN(amount) || amount <= 0) {
      addToast('Please enter a valid offer amount.', 'error');
      return;
    }
    
    placeBidOrOffer(product, 'Offer', amount);
    setIsOfferModalOpen(false);
    setOfferAmount('');
    setOfferMessage('');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 w-full flex-1 py-6 pb-24">
        {/* Breadcrumb row */}
        <nav className="flex items-center gap-2 mb-6 text-xs text-gray-500 font-bold" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <ChevronRight size={12} className="text-gray-300" />
          <span className="capitalize">{product.category.replace('-', ' ')}</span>
          <ChevronRight size={12} className="text-gray-300" />
          <span className="text-gray-400 truncate max-w-[200px]">{product.title}</span>
        </nav>

        {/* Product Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white border border-gray-200 rounded-2xl p-4 md:p-6 shadow-sm fade-in">
          
          {/* ── Image Gallery (5 cols) ────────────────────────────────────── */}
          <div className="lg:col-span-5 space-y-4">
            {/* Main zoomable preview container */}
            <div
              className="relative aspect-square w-full rounded-xl overflow-hidden bg-gray-50 border border-gray-100 flex items-center justify-center p-4 cursor-zoom-in group"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <img
                src={allImages[activeImage]}
                alt={product.title}
                className="object-contain max-h-full max-w-full group-hover:opacity-0 transition-opacity duration-200"
              />

              {/* Dynamic magnified image overlay */}
              <div
                className="absolute inset-0 pointer-events-none hidden md:block bg-no-repeat"
                style={{
                  ...zoomStyle,
                  backgroundImage: `url(${allImages[activeImage]})`,
                  backgroundSize: '200%',
                }}
              />
            </div>

            {/* Thumbnail selector row */}
            {allImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1 justify-center">
                {allImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-14 h-14 bg-white rounded-lg border p-1 transition-all flex-shrink-0 flex items-center justify-center cursor-pointer ${
                      i === activeImage ? 'border-blue-600 shadow-sm ring-1 ring-blue-500' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img src={img} alt="" className="object-contain max-h-full max-w-full" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Details & Core Buy Block (7 cols) ─────────────────────────── */}
          <div className="lg:col-span-7 flex flex-col md:flex-row gap-6">
            {/* Info and specification summary */}
            <div className="flex-1 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-gray-900 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded">
                  {condition}
                </span>
                <span className="text-xs text-gray-500 font-bold capitalize">
                  {product.category.replace('-', ' ')}
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 leading-snug">
                {product.title}
              </h1>

              {/* Rating review row */}
              <div className="flex items-center gap-2 text-xs">
                <RatingBadge rating={product.rating} showCount />
                <span className="text-gray-300">|</span>
                <span className="text-gray-500 font-bold">Brand: {product.brand || 'Generic'}</span>
              </div>

              <hr className="border-gray-100" />

              {/* Description preview */}
              <p className="text-xs leading-relaxed text-gray-600">
                {product.description}
              </p>

              {/* Specs checklist snippet */}
              <div className="grid grid-cols-2 gap-2 bg-gray-50 p-3.5 rounded-xl border border-gray-100 text-[10px] font-bold text-gray-600">
                <div className="flex items-center gap-1"><Package size={12} className="text-blue-600" /> SKU: {product.sku}</div>
                <div className="flex items-center gap-1"><Shield size={12} className="text-blue-600" /> Warranty: {product.warrantyInformation}</div>
                <div className="flex items-center gap-1"><Truck size={12} className="text-blue-600" /> Shipping: {shippingText}</div>
                <div className="flex items-center gap-1"><RotateCcw size={12} className="text-blue-600" /> Return Policy: {product.returnPolicy}</div>
              </div>
            </div>

            {/* Price Buy Card panel (Right card) */}
            <div className="w-full md:w-64 bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-4 shadow-sm h-fit">
              <div>
                <PriceTag
                  price={product.price}
                  discountPercentage={product.discountPercentage}
                  size="md"
                />
                <p className="text-[10px] text-emerald-600 font-extrabold mt-1">✓ {shippingText}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{deliveryEstimate}</p>
              </div>

              {/* CTA transaction links */}
              <div className="space-y-2">
                {inStock ? (
                  <>
                    <button
                      onClick={handleBuyNow}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs py-3 rounded-xl shadow-sm transition-colors cursor-pointer"
                    >
                      Buy It Now
                    </button>
                    <button
                      onClick={() => addToCart(product, 1)}
                      className="w-full bg-white border border-blue-600 hover:bg-blue-50/50 text-blue-600 font-extrabold text-xs py-3 rounded-xl transition-colors cursor-pointer"
                    >
                      Add to Cart
                    </button>
                    <button
                      onClick={() => setIsOfferModalOpen(true)}
                      className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-extrabold text-xs py-3 rounded-xl transition-colors cursor-pointer"
                    >
                      Make Offer
                    </button>
                  </>
                ) : (
                  <button
                    disabled
                    className="w-full bg-gray-200 text-gray-400 font-extrabold text-xs py-3 rounded-xl cursor-not-allowed"
                  >
                    Out of Stock
                  </button>
                )}
              </div>

              {/* Watchlist toggle */}
              <button
                onClick={() => toggleWatchlist(product)}
                className={`w-full py-2.5 rounded-lg border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  watchlisted
                    ? 'bg-red-50 border-red-200 text-red-500'
                    : 'bg-white border-gray-200 hover:border-gray-300 text-gray-700'
                }`}
              >
                <Heart size={14} className={watchlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
                <span>{watchlisted ? 'Watching' : 'Add to Watchlist'}</span>
              </button>

              <hr className="border-gray-200" />

              {/* Trusted Seller block */}
              <div className="space-y-1.5 text-[10px] text-gray-600">
                <p className="font-extrabold text-gray-800 flex items-center gap-1">
                  <Sparkles size={11} className="text-amber-500 fill-amber-500" />
                  <span>Seller Info</span>
                </p>
                <Link href={`/seller/apex`} className="font-bold text-blue-600 hover:underline text-xs block">
                  {sellerName}
                </Link>
                <p className="font-medium">{sellerFeedback}% positive feedback</p>
                <p className="font-medium">{sellerSales} items sold</p>
              </div>
            </div>

          </div>
        </div>

        {/* ── Product Specifications & Details Tabs (Step 11) ───────────────── */}
        <ProductDetailsTabs product={product} />

        {/* ── Related Items Slider ─────────────────────────────────────────── */}
        {related && related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-base font-extrabold mb-4 text-gray-900 uppercase tracking-wider">
              People who viewed this item also viewed
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {related.slice(0, 4).map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  isWishlisted={isWatchlisted(p.id)}
                  onWishlistToggle={() => toggleWatchlist(p)}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* ── Make Offer Modal ────────────────────────────────────────────────── */}
      {isOfferModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-fade-in pointer-events-auto">
          <div className="bg-white rounded-2xl max-w-sm w-full border border-gray-200 shadow-2xl p-6 relative">
            <button
              onClick={() => setIsOfferModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-1"
              aria-label="Close offer modal"
            >
              ✕
            </button>

            <h3 className="font-extrabold text-gray-900 text-sm flex items-center gap-1.5 mb-4">
              <DollarSign size={16} className="text-blue-600" /> Make an Offer
            </h3>

            <form onSubmit={handleOfferSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] uppercase font-extrabold text-gray-500 block mb-1">
                  Item Price
                </label>
                <p className="text-sm font-bold text-gray-800">${product.price.toFixed(2)}</p>
              </div>

              <div>
                <label className="text-[10px] uppercase font-extrabold text-gray-500 block mb-1">
                  Your Offer Amount ($)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xs">$</span>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder={(product.price * 0.9).toFixed(2)}
                    value={offerAmount}
                    onChange={(e) => setOfferAmount(e.target.value)}
                    className="w-full text-xs pl-7 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-blue-500 font-bold"
                  />
                </div>
                <p className="text-[9px] text-gray-400 mt-1">Offers are typically 10-20% off the listed price.</p>
              </div>

              <div>
                <label className="text-[10px] uppercase font-extrabold text-gray-500 block mb-1">
                  Message to Seller (Optional)
                </label>
                <textarea
                  placeholder="I can purchase immediately if accepted."
                  rows={3}
                  value={offerMessage}
                  onChange={(e) => setOfferMessage(e.target.value)}
                  className="w-full text-xs p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-blue-500 resize-none font-medium text-gray-700"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsOfferModalOpen(false)}
                  className="flex-1 border border-gray-300 hover:bg-gray-50 text-gray-700 text-center font-bold text-xs py-2.5 rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2.5 rounded-xl transition-all shadow-sm shadow-blue-100"
                >
                  Submit Offer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ToastContainer />
    </div>
  );
}
