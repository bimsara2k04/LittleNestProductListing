import axios from 'axios';
import { Category, Product, ProductsResponse } from '../types/product';

// Point at your backend when running on the same machine via Expo Go
// Replace with your LAN IP if testing on a physical device e.g. http://192.168.x.x:4000/api
const BASE_URL = 'http://localhost:4000/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 12000,
  headers: { 'Content-Type': 'application/json' },
});

export const productService = {
  async getProducts(limit = 20, skip = 0): Promise<ProductsResponse> {
    const { data } = await api.get<ProductsResponse>('/products', {
      params: { limit, skip },
    });
    return data;
  },

  async getProductById(id: number): Promise<Product> {
    const { data } = await api.get<Product>(`/products/${id}`);
    return data;
  },

  async searchProducts(q: string, limit = 20, skip = 0): Promise<ProductsResponse> {
    const { data } = await api.get<ProductsResponse>('/products/search', {
      params: { q, limit, skip },
    });
    return data;
  },

  async getCategories(): Promise<Category[]> {
    const { data } = await api.get<Category[]>('/categories');
    return data;
  },

  async getProductsByCategory(slug: string, limit = 20, skip = 0): Promise<ProductsResponse> {
    const { data } = await api.get<ProductsResponse>(`/products/category/${slug}`, {
      params: { limit, skip },
    });
    return data;
  },
};
