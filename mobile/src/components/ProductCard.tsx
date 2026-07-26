import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Product } from '../types/product';
import { COLORS, RADIUS, SHADOW } from '../utils/theme';
import { ProductImage } from './ProductImage';
import { PriceTag } from './PriceTag';
import { RatingBadge } from './RatingBadge';

interface Props {
  product: Product;
  isWishlisted: boolean;
  onWishlistToggle: (id: number) => void;
  onPress: (id: number) => void;
}

export function ProductCard({ product, isWishlisted, onWishlistToggle, onPress }: Props) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(product.id)}
      activeOpacity={0.85}
    >
      {/* Category badge */}
      <View style={styles.categoryBadge}>
        <Text style={styles.categoryText}>{product.category}</Text>
      </View>

      {/* Wishlist button */}
      <TouchableOpacity
        style={styles.wishBtn}
        onPress={() => onWishlistToggle(product.id)}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Text style={{ fontSize: 14, color: isWishlisted ? COLORS.danger : COLORS.textDim }}>
          {isWishlisted ? '♥' : '♡'}
        </Text>
      </TouchableOpacity>

      {/* Image */}
      <View style={styles.imageContainer}>
        <ProductImage uri={product.thumbnail} size={150} borderRadius={0} />
      </View>

      {/* Info */}
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>
        {product.brand && (
          <Text style={styles.brand} numberOfLines={1}>
            {product.brand}
          </Text>
        )}
        <View style={styles.footer}>
          <PriceTag price={product.price} discountPercentage={product.discountPercentage} size="sm" />
          <RatingBadge rating={product.rating} showCount />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW.card,
  },
  categoryBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    zIndex: 10,
    backgroundColor: 'rgba(99,102,241,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.primaryGlow,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  wishBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 10,
    backgroundColor: 'rgba(13,15,20,0.7)',
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    width: '100%',
    height: 150,
    backgroundColor: COLORS.surface2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { padding: 10, gap: 4 },
  title: { fontSize: 12, fontWeight: '600', color: COLORS.text, lineHeight: 17 },
  brand: { fontSize: 10, color: COLORS.textDim },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
});
