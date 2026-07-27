'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Product } from '@/types/product';
import { ProductImage } from './ProductImage';
import { PriceTag } from './PriceTag';
import { RatingBadge } from './RatingBadge';

interface Props {
  product: Product;
  isWishlisted: boolean;
  onWishlistToggle: (id: number) => void;
}

export function ProductCard({ product, isWishlisted, onWishlistToggle }: Props) {
  const inStock = product.stock > 0;

  return (
    <article
      className="group relative rounded-xl overflow-hidden fade-in flex flex-col h-full"
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
        boxShadow: 'var(--shadow-card)',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
        (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-glow)';
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-primary)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
        (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-card)';
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border)';
      }}
    >
      {/* Wishlist button */}
      <button
        id={`wishlist-${product.id}`}
        aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        onClick={(e) => {
          e.preventDefault();
          onWishlistToggle(product.id);
        }}
        className="absolute top-2.5 right-2.5 z-10 rounded-full p-1.5 transition-all duration-200"
        style={{
          background: 'rgba(13,15,20,0.7)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <Heart
          size={14}
          className="transition-colors duration-200"
          style={{
            fill: isWishlisted ? 'var(--color-danger)' : 'transparent',
            color: isWishlisted ? 'var(--color-danger)' : 'var(--color-text-muted)',
          }}
        />
      </button>

      {/* Category badge */}
      <span
        className="absolute top-2.5 left-2.5 z-10 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
        style={{
          background: 'rgba(99,102,241,0.25)',
          color: 'var(--color-primary-glow)',
          backdropFilter: 'blur(8px)',
        }}
      >
        {product.category}
      </span>

      {/* Product Image and Body wrapper */}
      <Link
        href={`/products/${product.id}`}
        className="flex flex-col flex-1"
        id={`product-link-${product.id}`}
      >
        {/* Image wrapper - padded slightly to keep image away from borders for polished look */}
        <div
          className="relative aspect-square w-full overflow-hidden p-3 flex items-center justify-center"
          style={{ background: 'var(--color-surface-2)' }}
        >
          <ProductImage
            src={product.thumbnail}
            alt={product.title}
            fill
            className="group-hover:scale-105 transition-transform duration-300 p-2 object-contain"
            priority={false}
          />
        </div>

        {/* Card body - flex-1 and flex-col to push footer elements to bottom */}
        <div className="p-3 flex flex-col flex-1 justify-between">
          <div className="space-y-1">
            <h3
              className="font-semibold text-xs sm:text-sm leading-snug line-clamp-2 min-h-[2.5rem]"
              style={{ color: 'var(--color-text)' }}
            >
              {product.title}
            </h3>

            <div className="flex items-center gap-1.5 text-[10px]">
              {product.brand ? (
                <span className="truncate" style={{ color: 'var(--color-text-dim)' }}>
                  {product.brand}
                </span>
              ) : (
                <span style={{ color: 'var(--color-text-dim)' }}>Generic</span>
              )}
            </div>
          </div>

          <div className="mt-3.5 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
              <PriceTag
                price={product.price}
                discountPercentage={product.discountPercentage}
                size="sm"
              />
              <RatingBadge rating={product.rating} showCount />
            </div>

            {/* Stock indicator */}
            <div className="flex items-center justify-between pt-0.5">
              {!inStock ? (
                <span
                  className="text-[9px] font-bold px-2 py-0.5 rounded-full"
                  style={{
                    background: 'rgba(239,68,68,0.15)',
                    color: 'var(--color-danger)',
                  }}
                >
                  Out of stock
                </span>
              ) : (
                <span
                  className="text-[9px] font-medium"
                  style={{ color: 'var(--color-success)' }}
                >
                  In Stock ({product.stock})
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

