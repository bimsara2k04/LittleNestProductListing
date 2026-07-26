import axios from 'axios';
import { Category, Product, ProductsResponse } from '../types/product';

const BASE_URL = 'https://dummyjson.com';

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export const dummyJsonService = {
  /** Fetch paginated products */
  async getProducts(limit = 20, skip = 0): Promise<ProductsResponse> {
    const { data } = await client.get<ProductsResponse>('/products', {
      params: { limit, skip },
    });
    return data;
  },

  /** Fetch a single product by ID */
  async getProductById(id: number): Promise<Product> {
    const { data } = await client.get<Product>(`/products/${id}`);
    return data;
  },

  /** Search products by query string */
  async searchProducts(q: string, limit = 20, skip = 0): Promise<ProductsResponse> {
    const { data } = await client.get<ProductsResponse>('/products/search', {
      params: { q, limit, skip },
    });
    return data;
  },

  /** Fetch all categories */
  async getCategories(): Promise<Category[]> {
    const { data } = await client.get<Category[]>('/products/categories');
    return data;
  },

  /** Fetch products by category slug */
  async getProductsByCategory(slug: string, limit = 20, skip = 0): Promise<ProductsResponse> {
    const { data } = await client.get<ProductsResponse>(`/products/category/${slug}`, {
      params: { limit, skip },
    });
    return data;
  },
};
