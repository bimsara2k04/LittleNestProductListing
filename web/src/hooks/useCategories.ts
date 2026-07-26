import { useQuery } from '@tanstack/react-query';
import { productService } from '@/services/api';

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: productService.getCategories,
    staleTime: 1000 * 60 * 30, // categories rarely change
  });
}
