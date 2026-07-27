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
        <Text style={{ fontSize: 13, color: isWishlisted ? COLORS.danger : COLORS.textDim }}>
          {isWishlisted ? '♥' : '♡'}
        </Text>
      </TouchableOpacity>

      {/* Image container - scaled down to 125px for better spacing */}
      <View style={styles.imageContainer}>
        <ProductImage uri={product.thumbnail} size={125} borderRadius={0} />
      </View>

      {/* Info body */}
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>
        
        {/* Brand & Rating on the same line to save vertical space */}
        <View style={styles.metaRow}>
          <Text style={styles.brand} numberOfLines={1}>
            {product.brand || 'Generic'}
          </Text>
          <RatingBadge rating={product.rating} showCount />
        </View>

        {/* Footer with full width for PriceTag to prevent wrapping overlap */}
        <View style={styles.footer}>
          <PriceTag price={product.price} discountPercentage={product.discountPercentage} size="sm" />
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
    top: 6,
    left: 6,
    zIndex: 10,
    backgroundColor: 'rgba(99,102,241,0.25)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 8,
    fontWeight: '800',
    color: COLORS.primaryGlow,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  wishBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
    zIndex: 10,
    backgroundColor: 'rgba(13,15,20,0.7)',
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    width: '100%',
    height: 125,
    backgroundColor: COLORS.surface2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { padding: 8, gap: 5 },
  title: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
    lineHeight: 16,
    height: 32, // Fixed height for 2 lines ensures uniform card layout
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
  },
  brand: {
    fontSize: 9,
    color: COLORS.textDim,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
});

