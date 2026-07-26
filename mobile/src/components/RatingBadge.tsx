import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../utils/theme';

interface Props {
  rating: number;
  showCount?: boolean;
}

export function RatingBadge({ rating, showCount }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.stars}>
        {[1, 2, 3, 4, 5].map((i) => (i <= Math.round(rating) ? '★' : '☆')).join('')}
      </Text>
      {showCount && <Text style={styles.count}>{rating.toFixed(1)}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  stars: { fontSize: 11, color: COLORS.accent, letterSpacing: 1 },
  count: { fontSize: 10, color: COLORS.textMuted, fontWeight: '600' },
});
