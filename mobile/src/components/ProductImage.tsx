import React, { useState } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { COLORS, RADIUS } from '../utils/theme';
import { SkeletonBox } from './LoadingSkeleton';

interface Props {
  uri: string;
  size?: number;
  borderRadius?: number;
  style?: object;
}

export function ProductImage({ uri, size = 160, borderRadius = RADIUS.md, style }: Props) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <View style={[{ width: size, height: size, borderRadius, overflow: 'hidden' }, style]}>
      {!loaded && !error && (
        <SkeletonBox width={size} height={size} borderRadius={borderRadius} />
      )}
      {!error && (
        <Image
          source={{ uri }}
          style={[
            StyleSheet.absoluteFillObject,
            { opacity: loaded ? 1 : 0 },
          ]}
          resizeMode="contain"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
        />
      )}
      {error && (
        <View style={[styles.errorBox, { width: size, height: size, borderRadius }]}>
          <React.Fragment />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  errorBox: {
    backgroundColor: COLORS.surface2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
