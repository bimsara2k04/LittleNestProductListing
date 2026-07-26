import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../utils/theme';

interface Props {
  price: number;
  discountPercentage?: number;
  size?: 'sm' | 'md' | 'lg';
}

export function PriceTag({ price, discountPercentage = 0, size = 'md' }: Props) {
  const original = discountPercentage > 0 ? price / (1 - discountPercentage / 100) : null;

  const fontSize = size === 'lg' ? 26 : size === 'md' ? 18 : 14;

  return (
    <View style={styles.row}>
      <Text style={[styles.price, { fontSize }]}>${price.toFixed(2)}</Text>
      {original && (
        <>
          <Text style={styles.original}>${original.toFixed(2)}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>-{Math.round(discountPercentage)}%</Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  price: { fontWeight: '800', color: COLORS.primaryGlow },
  original: {
    fontSize: 12,
    color: COLORS.textDim,
    textDecorationLine: 'line-through',
  },
  badge: {
    backgroundColor: 'rgba(239,68,68,0.15)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 20,
  },
  badgeText: { fontSize: 10, color: COLORS.danger, fontWeight: '700' },
});
