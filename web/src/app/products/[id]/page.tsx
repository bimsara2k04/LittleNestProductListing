'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useProduct, useRelatedProducts } from '@/hooks/useProducts';
import { useWishlist } from '@/hooks/useWishlist';
import { ProductImage } from '@/components/ProductImage';
import { PriceTag } from '@/components/PriceTag';
import { RatingBadge } from '@/components/RatingBadge';
import { ProductCard } from '@/components/ProductCard';
import { ProductDetailSkeleton } from '@/components/LoadingSkeleton';
import { ErrorState } from '@/components/States';
import { Navbar } from '@/components/Navbar';
import {
  ArrowLeft,
  Heart,
  Package,
  Shield,
  Truck,
  RotateCcw,
  Star,
} from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = parseInt(params.id as string);

  const { data: product, isLoading, isError, error, refetch } = useProduct(id);
  const { toggle, isWishlisted } = useWishlist();
  const [activeImage, setActiveImage] = useState(0);

  const { data: related } = useRelatedProducts(
    product?.category ?? '',
    id,
  );

  if (isLoading) return <><Navbar /><ProductDetailSkeleton /></>;
  if (isError || !product)
    return (
      <>
        <Navbar />
        <ErrorState
          message={(error as Error)?.message}
          onRetry={() => refetch()}
        />
      </>
    );

  const wishlisted = isWishlisted(product.id);
  const inStock = product.stock > 0;
  const finalPrice = product.price;
  const allImages = product.images?.length ? product.images : [product.thumbnail];

  return (
    <>
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-8 text-xs" aria-label="Breadcrumb">
          <button
            id="back-btn"
            onClick={() => router.back()}
            className="flex items-center gap-1.5 transition-all hover:opacity-80"
            style={{ color: 'var(--color-text-muted)' }}
          >
            <ArrowLeft size={14} />
            Back
          </button>
          <span style={{ color: 'var(--color-border)' }}>/</span>
          <span
            className="capitalize"
            style={{ color: 'var(--color-text-dim)' }}
          >
            {product.category}
          </span>
          <span style={{ color: 'var(--color-border)' }}>/</span>
          <span
            className="truncate max-w-[160px]"
            style={{ color: 'var(--color-text-muted)' }}
          >
            {product.title}
          </span>
        </nav>

        {/* Product hero */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 fade-in">
          {/* ── Image Gallery ───────────────────────────────────────────── */}
          <div className="space-y-3">
            {/* Main image */}
            <div
              className="relative aspect-square w-full rounded-2xl overflow-hidden"
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
              }}
            >
              <ProductImage
                src={allImages[activeImage]}
                alt={product.title}
                fill
                priority
              />
            </div>

            {/* Thumbnails */}
            {allImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {allImages.map((img, i) => (
                  <button
                    key={i}
                    id={`thumb-${i}`}
                    onClick={() => setActiveImage(i)}
                    aria-label={`View image ${i + 1}`}
                    className="flex-shrink-0 relative w-16 h-16 rounded-lg overflow-hidden transition-all duration-200"
                    style={{
                      border:
                        i === activeImage
                          ? '2px solid var(--color-primary)'
                          : '2px solid var(--color-border)',
                      opacity: i === activeImage ? 1 : 0.6,
                    }}
                  >
                    <ProductImage src={img} alt={`Thumbnail ${i + 1}`} fill />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Product Info ─────────────────────────────────────────────── */}
          <div className="space-y-5">
            {/* Category + brand */}
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full capitalize"
                style={{
                  background: 'rgba(99,102,241,0.12)',
                  color: 'var(--color-primary-glow)',
                }}
              >
                {product.category}
              </span>
              {product.brand && (
                <span
                  className="text-xs"
                  style={{ color: 'var(--color-text-dim)' }}
                >
                  by {product.brand}
                </span>
              )}
            </div>

            <h1
              className="text-2xl sm:text-3xl font-bold leading-tight"
              style={{ color: 'var(--color-text)' }}
            >
              {product.title}
            </h1>

            {/* Rating row */}
            <div className="flex items-center gap-3">
              <RatingBadge rating={product.rating} showCount />
              <span
                className="text-xs"
                style={{ color: 'var(--color-text-dim)' }}
              >
                {product.reviews?.length ?? 0} reviews
              </span>
              {/* Stock badge */}
              <span
                className="ml-auto text-xs font-semibold px-3 py-1 rounded-full"
                style={
                  inStock
                    ? {
                        background: 'rgba(16,185,129,0.12)',
                        color: 'var(--color-success)',
                      }
                    : {
                        background: 'rgba(239,68,68,0.12)',
                        color: 'var(--color-danger)',
                      }
                }
              >
                {inStock ? `In Stock (${product.stock})` : 'Out of Stock'}
              </span>
            </div>

            {/* Price */}
            <div
              className="py-4 px-5 rounded-xl"
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
              }}
            >
              <PriceTag
                price={finalPrice}
                discountPercentage={product.discountPercentage}
                size="lg"
              />
              {product.minimumOrderQuantity > 1 && (
                <p
                  className="text-xs mt-2"
                  style={{ color: 'var(--color-text-dim)' }}
                >
                  Min. order: {product.minimumOrderQuantity} units
                </p>
              )}
            </div>

            {/* Description */}
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {product.description}
            </p>

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-medium px-2 py-0.5 rounded-full capitalize"
                    style={{
                      background: 'var(--color-surface-2)',
                      color: 'var(--color-text-dim)',
                      border: '1px solid var(--color-border)',
                    }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* CTA row */}
            <div className="flex gap-3 pt-2">
              <button
                id="add-to-cart-btn"
                className="flex-1 py-3 px-6 rounded-xl font-semibold text-sm transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{ background: 'var(--color-primary)', color: '#fff' }}
                disabled={!inStock}
              >
                {inStock ? 'Add to Cart' : 'Unavailable'}
              </button>
              <button
                id="wishlist-detail-btn"
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                onClick={() => toggle(product.id)}
                className="px-4 py-3 rounded-xl transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{
                  background: wishlisted
                    ? 'rgba(239,68,68,0.15)'
                    : 'var(--color-surface-2)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <Heart
                  size={18}
                  style={{
                    fill: wishlisted ? 'var(--color-danger)' : 'transparent',
                    color: wishlisted
                      ? 'var(--color-danger)'
                      : 'var(--color-text-muted)',
                  }}
                />
              </button>
            </div>

            {/* Info grid */}
            <div
              className="grid grid-cols-2 gap-3 pt-2"
              style={{ borderTop: '1px solid var(--color-border)' }}
            >
              {[
                {
                  icon: <Truck size={14} />,
                  label: 'Shipping',
                  value: product.shippingInformation,
                },
                {
                  icon: <Shield size={14} />,
                  label: 'Warranty',
                  value: product.warrantyInformation,
                },
                {
                  icon: <RotateCcw size={14} />,
                  label: 'Returns',
                  value: product.returnPolicy,
                },
                {
                  icon: <Package size={14} />,
                  label: 'SKU',
                  value: product.sku,
                },
              ].map(({ icon, label, value }) => (
                <div key={label} className="flex items-start gap-2 pt-3">
                  <span style={{ color: 'var(--color-primary)' }}>{icon}</span>
                  <div>
                    <p
                      className="text-[10px] uppercase tracking-wide font-semibold"
                      style={{ color: 'var(--color-text-dim)' }}
                    >
                      {label}
                    </p>
                    <p
                      className="text-xs mt-0.5"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Reviews ─────────────────────────────────────────────────────── */}
        {product.reviews && product.reviews.length > 0 && (
          <section className="mt-16">
            <h2
              className="text-xl font-bold mb-6"
              style={{ color: 'var(--color-text)' }}
            >
              Customer Reviews
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {product.reviews.map((review, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl space-y-3"
                  style={{
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p
                        className="text-sm font-semibold"
                        style={{ color: 'var(--color-text)' }}
                      >
                        {review.reviewerName}
                      </p>
                      <p
                        className="text-[10px]"
                        style={{ color: 'var(--color-text-dim)' }}
                      >
                        {new Date(review.date).toLocaleDateString()}
                      </p>
                    </div>
                    <RatingBadge rating={review.rating} />
                  </div>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Related Products ────────────────────────────────────────────── */}
        {related && related.length > 0 && (
          <section className="mt-16">
            <h2
              className="text-xl font-bold mb-6"
              style={{ color: 'var(--color-text)' }}
            >
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {related.slice(0, 4).map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  isWishlisted={isWishlisted(p.id)}
                  onWishlistToggle={toggle}
                />
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
