import React, { useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/product';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useProducts';
import { useWishlist, useDebounce } from '../hooks/useUtils';
import { ProductCard } from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/LoadingSkeleton';
import { SearchBar } from '../components/SearchBar';
import { CategoryChip } from '../components/CategoryChip';
import { EmptyState, ErrorState } from '../components/States';
import { COLORS } from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductList'>;

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2; // 2 columns with padding

export function ProductListScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const debouncedSearch = useDebounce(search, 400);
  const { toggle, isWishlisted } = useWishlist();

  const { data: categoriesData } = useCategories();
  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useProducts(debouncedSearch, category);

  const allProducts = data?.pages.flatMap((p) => p.products) ?? [];
  const total = data?.pages[0]?.total ?? 0;

  const renderHeader = () => (
    <View>
      {/* Header */}
      <View style={styles.hero}>
        <Text style={styles.heroTag}>✦ Powered by DummyJSON</Text>
        <Text style={styles.heroTitle}>
          Discover{' '}
          <Text style={{ color: COLORS.primary }}>Amazing</Text>{' '}
          Products
        </Text>
        <Text style={styles.heroSub}>
          Browse, search, and save your favourites.
        </Text>
      </View>

      {/* Search */}
      <View style={styles.searchRow}>
        <SearchBar value={search} onChangeText={setSearch} />
      </View>

      {/* Category chips */}
      {categoriesData && categoriesData.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          <CategoryChip
            label="All"
            slug=""
            isActive={category === ''}
            onPress={() => setCategory('')}
          />
          {categoriesData.map((cat) => (
            <CategoryChip
              key={cat.slug}
              label={cat.name}
              slug={cat.slug}
              isActive={category === cat.slug}
              onPress={setCategory}
            />
          ))}
        </ScrollView>
      )}

      {/* Results meta */}
      {!isLoading && !isError && allProducts.length > 0 && (
        <Text style={styles.meta}>
          Showing {allProducts.length} of {total} products
          {category ? ` in ${category}` : ''}
        </Text>
      )}
    </View>
  );

  if (isError) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ErrorState
          description={(error as Error)?.message}
          onRetry={() => refetch()}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {isLoading ? (
        <View>
          {renderHeader()}
          <View style={styles.skeletonGrid}>
            {Array.from({ length: 6 }).map((_, i) => (
              <View key={i} style={{ width: CARD_WIDTH }}>
                <ProductCardSkeleton />
              </View>
            ))}
          </View>
        </View>
      ) : allProducts.length === 0 ? (
        <View>
          {renderHeader()}
          <EmptyState
            title="No products found"
            description={
              debouncedSearch
                ? `No results for "${debouncedSearch}".`
                : 'No products in this category.'
            }
          />
        </View>
      ) : (
        <FlatList
          data={allProducts}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={renderHeader}
          renderItem={({ item }) => (
            <View style={{ width: CARD_WIDTH }}>
              <ProductCard
                product={item}
                isWishlisted={isWishlisted(item.id)}
                onWishlistToggle={toggle}
                onPress={(id) => navigation.navigate('ProductDetail', { id })}
              />
            </View>
          )}
          onEndReached={() => {
            if (hasNextPage && !isFetchingNextPage) fetchNextPage();
          }}
          onEndReachedThreshold={0.4}
          ListFooterComponent={
            isFetchingNextPage ? (
              <View style={styles.loadingMore}>
                <ActivityIndicator color={COLORS.primary} size="small" />
              </View>
            ) : null
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.bg },
  hero: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 16,
    alignItems: 'center',
    gap: 8,
  },
  heroTag: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primaryGlow,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    backgroundColor: 'rgba(99,102,241,0.12)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    overflow: 'hidden',
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.text,
    textAlign: 'center',
    lineHeight: 36,
  },
  heroSub: {
    fontSize: 13,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 18,
  },
  searchRow: { paddingHorizontal: 16, marginBottom: 12 },
  chips: { paddingHorizontal: 16, paddingBottom: 12 },
  meta: {
    fontSize: 11,
    color: COLORS.textDim,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  columnWrapper: { gap: 12, marginBottom: 12 },
  listContent: { paddingHorizontal: 16, paddingBottom: 32 },
  skeletonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    paddingHorizontal: 16,
    marginTop: 8,
  },
  loadingMore: { paddingVertical: 20, alignItems: 'center' },
});
