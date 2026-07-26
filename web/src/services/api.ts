import axios from 'axios';
import { Category, Product, ProductsResponse } from '@/types/product';

// Point to our Express proxy in dev, fall back to DummyJSON directly
const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 12000,
  headers: { 'Content-Type': 'application/json' },
});

export const productService = {
  /** Paginated list of products */
  async getProducts(limit = 20, skip = 0): Promise<ProductsResponse> {
    const { data } = await api.get<ProductsResponse>('/products', {
      params: { limit, skip },
    });
    return data;
  },

  /** Single product */
  async getProductById(id: number): Promise<Product> {
    const { data } = await api.get<Product>(`/products/${id}`);
    return data;
  },

  /** Full-text search */
  async searchProducts(q: string, limit = 20, skip = 0): Promise<ProductsResponse> {
    const { data } = await api.get<ProductsResponse>('/products/search', {
      params: { q, limit, skip },
    });
    return data;
  },

  /** All categories */
  async getCategories(): Promise<Category[]> {
    const { data } = await api.get<Category[]>('/categories');
    return data;
  },

  /** Products filtered by category */
  async getProductsByCategory(
    slug: string,
    limit = 20,
    skip = 0,
  ): Promise<ProductsResponse> {
    const { data } = await api.get<ProductsResponse>(`/products/category/${slug}`, {
      params: { limit, skip },
    });
    return data;
  },
};
