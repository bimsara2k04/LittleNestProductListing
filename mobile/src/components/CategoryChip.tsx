import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS, RADIUS } from '../utils/theme';

interface Props {
  label: string;
  slug: string;
  isActive: boolean;
  onPress: (slug: string) => void;
}

export function CategoryChip({ label, slug, isActive, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={() => onPress(isActive ? '' : slug)}
      style={[styles.chip, isActive ? styles.active : styles.inactive]}
      activeOpacity={0.75}
    >
      <Text style={[styles.label, isActive ? styles.labelActive : styles.labelInactive]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    marginRight: 8,
  },
  active: {
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 6,
  },
  inactive: {
    backgroundColor: COLORS.surface2,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  label: { fontSize: 12, fontWeight: '600', textTransform: 'capitalize' },
  labelActive: { color: '#fff' },
  labelInactive: { color: COLORS.textMuted },
});
