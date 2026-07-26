import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  SafeAreaView,
  StatusBar,
  FlatList,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/product';
import { useProduct, useRelatedProducts } from '../hooks/useProducts';
import { useWishlist } from '../hooks/useUtils';
import { ProductImage } from '../components/ProductImage';
import { PriceTag } from '../components/PriceTag';
import { RatingBadge } from '../components/RatingBadge';
import { ProductCard } from '../components/ProductCard';
import { ErrorState } from '../components/States';
import { SkeletonBox } from '../components/LoadingSkeleton';
import { COLORS, RADIUS } from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;

const { width } = Dimensions.get('window');
const CARD_W = (width - 48) / 2;

export function ProductDetailScreen({ route, navigation }: Props) {
  const { id } = route.params;
  const { data: product, isLoading, isError, error, refetch } = useProduct(id);
  const { toggle, isWishlisted } = useWishlist();
  const [activeImg, setActiveImg] = useState(0);

  const { data: related } = useRelatedProducts(
    product?.category ?? '',
    id,
  );

  if (isError || (!isLoading && !product)) {
    return (
      <SafeAreaView style={styles.safe}>
        <ErrorState description={(error as Error)?.message} onRetry={() => refetch()} />
      </SafeAreaView>
    );
  }

  const images = product?.images?.length ? product.images : product ? [product.thumbnail] : [];
  const inStock = (product?.stock ?? 0) > 0;
  const wishlisted = product ? isWishlisted(product.id) : false;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Back button */}
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        {isLoading ? (
          <View style={{ gap: 12, padding: 16 }}>
            <SkeletonBox height={300} borderRadius={RADIUS.lg} />
            <SkeletonBox height={20} width="70%" />
            <SkeletonBox height={14} width="50%" />
            <SkeletonBox height={32} width="40%" />
          </View>
        ) : product ? (
          <>
            {/* Image gallery */}
            <View style={styles.gallery}>
              <View style={styles.mainImage}>
                <ProductImage
                  uri={images[activeImg]}
                  size={width - 32}
                  borderRadius={RADIUS.lg}
                />
              </View>
              {images.length > 1 && (
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.thumbRow}
                >
                  {images.map((img, i) => (
                    <TouchableOpacity
                      key={i}
                      onPress={() => setActiveImg(i)}
                      style={[
                        styles.thumb,
                        i === activeImg && styles.thumbActive,
                      ]}
                    >
                      <ProductImage uri={img} size={56} borderRadius={RADIUS.sm} />
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              )}
            </View>

            {/* Product info */}
            <View style={styles.info}>
              {/* Category + brand */}
              <View style={styles.row}>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryText}>{product.category}</Text>
                </View>
                {product.brand && (
                  <Text style={styles.brand}>by {product.brand}</Text>
                )}
              </View>

              <Text style={styles.title}>{product.title}</Text>

              {/* Rating + stock */}
              <View style={[styles.row, { justifyContent: 'space-between' }]}>
                <View style={styles.row}>
                  <RatingBadge rating={product.rating} showCount />
                  <Text style={styles.reviewCount}>
                    ({product.reviews?.length ?? 0} reviews)
                  </Text>
                </View>
                <View style={[
                  styles.stockBadge,
                  { backgroundColor: inStock ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)' },
                ]}>
                  <Text style={{
                    fontSize: 11,
                    fontWeight: '700',
                    color: inStock ? COLORS.success : COLORS.danger,
                  }}>
                    {inStock ? `In Stock (${product.stock})` : 'Out of Stock'}
                  </Text>
                </View>
              </View>

              {/* Price card */}
              <View style={styles.priceCard}>
                <PriceTag
                  price={product.price}
                  discountPercentage={product.discountPercentage}
                  size="lg"
                />
              </View>

              {/* Description */}
              <Text style={styles.description}>{product.description}</Text>

              {/* Tags */}
              {product.tags?.length > 0 && (
                <View style={styles.tagsRow}>
                  {product.tags.map((tag) => (
                    <View key={tag} style={styles.tag}>
                      <Text style={styles.tagText}>#{tag}</Text>
                    </View>
                  ))}
                </View>
              )}

              {/* CTA */}
              <View style={styles.ctaRow}>
                <TouchableOpacity
                  style={[styles.addBtn, !inStock && { opacity: 0.5 }]}
                  disabled={!inStock}
                  activeOpacity={0.85}
                >
                  <Text style={styles.addBtnText}>
                    {inStock ? 'Add to Cart' : 'Unavailable'}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.wishBtn,
                    wishlisted && { backgroundColor: 'rgba(239,68,68,0.15)' },
                  ]}
                  onPress={() => toggle(product.id)}
                  activeOpacity={0.8}
                >
                  <Text style={{ fontSize: 20, color: wishlisted ? COLORS.danger : COLORS.textMuted }}>
                    {wishlisted ? '♥' : '♡'}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Shipping / warranty info */}
              <View style={styles.infoGrid}>
                {[
                  { label: '🚚 Shipping', value: product.shippingInformation },
                  { label: '🛡 Warranty', value: product.warrantyInformation },
                  { label: '↩ Returns', value: product.returnPolicy },
                  { label: '📦 SKU', value: product.sku },
                ].map(({ label, value }) => (
                  <View key={label} style={styles.infoItem}>
                    <Text style={styles.infoLabel}>{label}</Text>
                    <Text style={styles.infoValue}>{value}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Reviews */}
            {product.reviews?.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Customer Reviews</Text>
                {product.reviews.map((r, i) => (
                  <View key={i} style={styles.reviewCard}>
                    <View style={styles.row}>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.reviewerName}>{r.reviewerName}</Text>
                        <Text style={styles.reviewDate}>
                          {new Date(r.date).toLocaleDateString()}
                        </Text>
                      </View>
                      <RatingBadge rating={r.rating} />
                    </View>
                    <Text style={styles.reviewComment}>"{r.comment}"</Text>
                  </View>
                ))}
              </View>
            )}

            {/* Related */}
            {related && related.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>You May Also Like</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
                  {related.slice(0, 6).map((p) => (
                    <View key={p.id} style={{ width: CARD_W }}>
                      <ProductCard
                        product={p}
                        isWishlisted={isWishlisted(p.id)}
                        onWishlistToggle={toggle}
                        onPress={(pid) => navigation.replace('ProductDetail', { id: pid })}
                      />
                    </View>
                  ))}
                </ScrollView>
              </View>
            )}
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { paddingBottom: 40 },
  backBtn: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 4 },
  backText: { fontSize: 14, color: COLORS.textMuted, fontWeight: '600' },
  gallery: { paddingHorizontal: 16, gap: 10 },
  mainImage: { borderRadius: RADIUS.lg, overflow: 'hidden' },
  thumbRow: { paddingVertical: 4, gap: 8 },
  thumb: {
    borderRadius: RADIUS.sm,
    overflow: 'hidden',
    opacity: 0.5,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  thumbActive: { opacity: 1, borderColor: COLORS.primary },
  info: { padding: 16, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  categoryBadge: {
    backgroundColor: 'rgba(99,102,241,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primaryGlow,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  brand: { fontSize: 12, color: COLORS.textDim },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.text, lineHeight: 30 },
  reviewCount: { fontSize: 11, color: COLORS.textDim },
  stockBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  priceCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: 16,
  },
  description: { fontSize: 14, color: COLORS.textMuted, lineHeight: 22 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  tag: {
    backgroundColor: COLORS.surface2,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  tagText: { fontSize: 10, color: COLORS.textDim },
  ctaRow: { flexDirection: 'row', gap: 10 },
  addBtn: {
    flex: 1,
    backgroundColor: COLORS.primary,
    height: 48,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  wishBtn: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface2,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoGrid: { gap: 12 },
  infoItem: { gap: 2 },
  infoLabel: { fontSize: 11, fontWeight: '700', color: COLORS.textDim, textTransform: 'uppercase' },
  infoValue: { fontSize: 12, color: COLORS.textMuted },
  section: { paddingHorizontal: 16, marginTop: 8, gap: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: COLORS.text },
  reviewCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    gap: 8,
  },
  reviewerName: { fontSize: 13, fontWeight: '700', color: COLORS.text },
  reviewDate: { fontSize: 10, color: COLORS.textDim },
  reviewComment: { fontSize: 12, color: COLORS.textMuted, lineHeight: 18 },
});
