import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { productService } from '@/services/api';
import { ProductsResponse } from '@/types/product';

const PAGE_LIMIT = 20;

/** Infinite paginated product list */
export function useProducts(search = '', category = '') {
  return useInfiniteQuery<ProductsResponse>({
    queryKey: ['products', search, category],
    initialPageParam: 0,
    queryFn: async ({ pageParam = 0 }) => {
      const skip = (pageParam as number) * PAGE_LIMIT;

      if (search) {
        return productService.searchProducts(search, PAGE_LIMIT, skip);
      }
      if (category) {
        return productService.getProductsByCategory(category, PAGE_LIMIT, skip);
      }
      return productService.getProducts(PAGE_LIMIT, skip);
    },
    getNextPageParam: (lastPage, allPages) => {
      const loaded = allPages.length * PAGE_LIMIT;
      return loaded < lastPage.total ? allPages.length : undefined;
    },
  });
}

/** Single product details */
export function useProduct(id: number) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productService.getProductById(id),
    enabled: !!id,
  });
}

/** Products in the same category (for related products section) */
export function useRelatedProducts(category: string, excludeId: number) {
  return useQuery({
    queryKey: ['related', category],
    queryFn: () => productService.getProductsByCategory(category, 8, 0),
    enabled: !!category,
    select: (data) => data.products.filter((p) => p.id !== excludeId),
  });
}
