'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, Eye, ShoppingCart, Tag, ShieldCheck, Clock, Star, X } from 'lucide-react';
import { Product } from '@/types/product';
import { ProductImage } from './ProductImage';
import { PriceTag } from './PriceTag';
import { RatingBadge } from './RatingBadge';
import { useMarketplace } from '@/context/MarketplaceContext';

interface Props {
  product: Product;
  isWishlisted: boolean;
  onWishlistToggle: (product: Product) => void;
}

export function ProductCard({ product, isWishlisted, onWishlistToggle }: Props) {
  const { addToCart } = useMarketplace();
  const [showQuickView, setShowQuickView] = useState(false);
  const [activeQuickImg, setActiveQuickImg] = useState(0);

  // Mock enrichment parameters based on product properties
  const isAuction = product.id % 4 === 0;
  const bidCount = (product.id * 3) % 17 + 2;
  const timeLeft = `${(product.id % 5) + 1}d left`;
  
  const condition = 
    product.id % 3 === 0 
      ? 'Certified Refurbished' 
      : product.id % 2 === 0 
        ? 'Used - Excellent' 
        : 'New';

  const sellerName = `Seller_${product.id * 13}`;
  const sellerFeedback = 95 + ((product.id * 7) % 5) + (product.id % 10) / 10;
  const shippingText = product.price > 50 ? 'Free Shipping' : '+$4.99 shipping';
  const inStock = product.stock > 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inStock) {
      addToCart(product, 1);
    }
  };

  const images = product.images?.length ? product.images : [product.thumbnail];

  return (
    <>
      <article
        className="group relative bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full animate-fade-in"
      >
        {/* Wishlist Button absolute overlay */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onWishlistToggle(product);
          }}
          className="absolute top-2.5 right-2.5 z-10 bg-white/90 hover:bg-white rounded-full p-2 shadow-md hover:scale-105 active:scale-95 transition-all text-gray-500 hover:text-red-500"
          aria-label={isWishlisted ? 'Remove from Watchlist' : 'Add to Watchlist'}
        >
          <Heart
            size={14}
            className={`transition-colors ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
          />
        </button>

        {/* Dynamic Condition & Format Badge */}
        <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1.5 pointer-events-none">
          <span className="bg-gray-900/85 backdrop-blur-sm text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded">
            {condition}
          </span>
          {isAuction && (
            <span className="bg-blue-600/90 backdrop-blur-sm text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded flex items-center gap-0.5">
              <Clock size={8} /> Auction
            </span>
          )}
        </div>

        {/* Link wraps image and text details */}
        <Link href={`/products/${product.id}`} className="flex flex-col flex-1">
          {/* Image container with hover scaling */}
          <div className="relative aspect-square w-full bg-gray-50 overflow-hidden border-b border-gray-100 flex items-center justify-center p-3">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="object-contain max-h-full max-w-full group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />

            {/* Quick action buttons fade-in on hover */}
            <div className="absolute inset-0 bg-gray-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowQuickView(true);
                }}
                className="bg-white hover:bg-gray-100 text-gray-800 text-xs font-bold px-3.5 py-2 rounded-xl shadow-md flex items-center gap-1.5 transition-all transform translate-y-2 group-hover:translate-y-0"
              >
                <Eye size={13} /> Quick View
              </button>
              {inStock && (
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold p-2.5 rounded-xl shadow-md flex items-center justify-center transition-all transform translate-y-2 group-hover:translate-y-0 delay-75"
                  title="Add to Cart"
                >
                  <ShoppingCart size={13} />
                </button>
              )}
            </div>
          </div>

          {/* Card Body content */}
          <div className="p-3.5 flex flex-col flex-1 justify-between gap-3">
            <div className="space-y-1">
              {/* Product Title */}
              <h3 className="font-semibold text-xs sm:text-sm text-gray-900 leading-snug line-clamp-2 hover:text-blue-600 transition-colors">
                {product.title}
              </h3>
              
              {/* Seller metrics info */}
              <p className="text-[10px] text-gray-400 font-medium">
                {sellerName} <span className="text-gray-300">|</span> {sellerFeedback.toFixed(1)}% Feedback
              </p>
            </div>

            <div className="space-y-1.5">
              {/* Price Tag with strikethrough logic */}
              <div className="flex flex-col gap-0.5">
                <PriceTag
                  price={product.price}
                  discountPercentage={product.discountPercentage}
                  size="sm"
                />
                
                {/* Auction Details vs. shipping cost text */}
                {isAuction ? (
                  <p className="text-[10px] text-blue-600 font-bold flex items-center gap-1">
                    <span>{bidCount} bids</span>
                    <span className="text-gray-300">•</span>
                    <span>{timeLeft}</span>
                  </p>
                ) : (
                  <p className="text-[10px] text-gray-500 font-medium">{shippingText}</p>
                )}
              </div>

              {/* Rating stars & status bar */}
              <div className="flex items-center justify-between border-t border-gray-100 pt-2.5 text-[10px] text-gray-400 font-medium">
                <RatingBadge rating={product.rating} showCount />
                {!inStock ? (
                  <span className="bg-red-50 text-red-600 px-1.5 py-0.5 rounded text-[8px] font-black uppercase">
                    Out of Stock
                  </span>
                ) : (
                  <span className="text-emerald-600 flex items-center gap-0.5 font-bold">
                    ✓ In Stock
                  </span>
                )}
              </div>
            </div>
          </div>
        </Link>
      </article>

      {/* ── Quick View Modal ────────────────────────────────────────────────── */}
      {showQuickView && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-fade-in pointer-events-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-gray-200 overflow-hidden shadow-2xl relative flex flex-col md:flex-row h-[90vh] md:h-auto max-h-[550px]">
            {/* Close modal */}
            <button
              onClick={() => {
                setShowQuickView(false);
                setActiveQuickImg(0);
              }}
              className="absolute top-3.5 right-3.5 z-10 bg-gray-100 hover:bg-gray-200 text-gray-500 rounded-full p-2 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={16} />
            </button>

            {/* Left side: Gallery */}
            <div className="w-full md:w-1/2 p-4 bg-gray-50 flex flex-col justify-between border-b md:border-b-0 md:border-r border-gray-200">
              <div className="flex-1 flex items-center justify-center h-48 md:h-64">
                <img
                  src={images[activeQuickImg]}
                  alt={product.title}
                  className="object-contain max-h-full max-w-full"
                />
              </div>

              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1 mt-3 justify-center">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveQuickImg(i)}
                      className={`w-12 h-12 bg-white rounded-lg border p-1 flex-shrink-0 flex items-center justify-center ${
                        i === activeQuickImg ? 'border-blue-600' : 'border-gray-200'
                      }`}
                    >
                      <img src={img} alt="" className="object-contain max-h-full max-w-full" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right side: details */}
            <div className="flex-1 p-6 flex flex-col justify-between overflow-y-auto">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-gray-100 text-gray-800 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded">
                    {condition}
                  </span>
                  <span className="text-[10px] text-gray-500 font-semibold capitalize">
                    {product.category.replace('-', ' ')}
                  </span>
                </div>

                <h2 className="text-sm md:text-base font-extrabold text-gray-900 leading-snug">
                  {product.title}
                </h2>

                <div className="flex items-center gap-2 text-xs">
                  <RatingBadge rating={product.rating} showCount />
                  <span className="text-gray-300">|</span>
                  <span className="text-gray-500">Brand: {product.brand || 'Generic'}</span>
                </div>

                <div className="border-y border-gray-100 py-3.5 space-y-1">
                  <PriceTag
                    price={product.price}
                    discountPercentage={product.discountPercentage}
                    size="md"
                  />
                  <p className="text-xs text-gray-500 font-bold">{shippingText}</p>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed line-clamp-4">
                  {product.description}
                </p>
              </div>

              {/* CTAs */}
              <div className="pt-6 space-y-2">
                <div className="flex gap-2">
                  {inStock ? (
                    <button
                      onClick={() => {
                        addToCart(product, 1);
                        setShowQuickView(false);
                      }}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-3 rounded-xl transition-all"
                    >
                      Add to Cart
                    </button>
                  ) : (
                    <button
                      disabled
                      className="flex-1 bg-gray-100 text-gray-400 font-bold text-xs py-3 rounded-xl cursor-not-allowed"
                    >
                      Out of Stock
                    </button>
                  )}
                  <Link
                    href={`/products/${product.id}`}
                    onClick={() => setShowQuickView(false)}
                    className="flex-1 border border-gray-300 hover:bg-gray-50 text-gray-700 text-center font-bold text-xs py-3 rounded-xl transition-all"
                  >
                    View Details
                  </Link>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-500">
                  <ShieldCheck size={14} className="text-blue-600" />
                  <span>eBay Buyer Protection Guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
