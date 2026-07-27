import axios from 'axios';
import { Category, Product, ProductsResponse } from '../types/product';

// LAN IP auto-detected from network — works with Expo Go on physical devices
// on the same WiFi network. Change this if your IP changes.
const BASE_URL = 'http://192.168.1.8:4000/api';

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
