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
      className="group relative rounded-xl overflow-hidden fade-in"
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
        className="absolute top-3 right-3 z-10 rounded-full p-2 transition-all duration-200"
        style={{
          background: 'rgba(13,15,20,0.7)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <Heart
          size={16}
          className="transition-colors duration-200"
          style={{
            fill: isWishlisted ? 'var(--color-danger)' : 'transparent',
            color: isWishlisted ? 'var(--color-danger)' : 'var(--color-text-muted)',
          }}
        />
      </button>

      {/* Category badge */}
      <span
        className="absolute top-3 left-3 z-10 text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-full"
        style={{
          background: 'rgba(99,102,241,0.2)',
          color: 'var(--color-primary-glow)',
          backdropFilter: 'blur(8px)',
        }}
      >
        {product.category}
      </span>

      {/* Product image */}
      <Link href={`/products/${product.id}`} className="block" id={`product-link-${product.id}`}>
        <div
          className="relative aspect-square w-full overflow-hidden"
          style={{ background: 'var(--color-surface-2)' }}
        >
          <ProductImage
            src={product.thumbnail}
            alt={product.title}
            fill
            className="group-hover:scale-105 transition-transform duration-300"
            priority={false}
          />
        </div>

        {/* Card body */}
        <div className="p-4 space-y-2">
          <h3
            className="font-semibold text-sm leading-tight line-clamp-2"
            style={{ color: 'var(--color-text)' }}
          >
            {product.title}
          </h3>

          {product.brand && (
            <p className="text-xs" style={{ color: 'var(--color-text-dim)' }}>
              {product.brand}
            </p>
          )}

          <div className="flex items-center justify-between pt-1">
            <PriceTag
              price={product.price}
              discountPercentage={product.discountPercentage}
              size="sm"
            />
            <RatingBadge rating={product.rating} showCount />
          </div>

          {/* Stock indicator */}
          {!inStock && (
            <span
              className="inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full"
              style={{
                background: 'rgba(239,68,68,0.15)',
                color: 'var(--color-danger)',
              }}
            >
              Out of stock
            </span>
          )}
        </div>
      </Link>
    </article>
  );
}
