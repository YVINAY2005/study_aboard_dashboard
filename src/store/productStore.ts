import { create } from 'zustand';
import axios from 'axios';
import { ProductsState } from '../types';

/**
 * Why Zustand was chosen:
 * 1. Simplicity: Minimal boilerplate compared to Redux.
 * 2. Small Footprint: Lightweight library, reducing bundle size.
 * 3. Built-in Async Actions: Handles side effects (like API calls) directly inside the store.
 * 4. Better than Redux for small–medium apps due to ease of setup and developer productivity.
 * 
 * Caching Strategy:
 * Memory-based caching. We check if data exists in the store for the initial load 
 * to avoid redundant API calls when navigating back and forth.
 */

export const useProductStore = create<ProductsState>((set, get) => ({
  products: [],
  total: 0,
  loading: false,
  categories: [],
  fetchProducts: async (limit, skip, search = '', category = '') => {
    // Basic caching for initial load
    if (get().products.length > 0 && !search && !category && skip === 0 && limit === 10) {
      return;
    }

    set({ loading: true });
    try {
      let url = '';
      if (category) {
        url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
      } else if (search) {
        url = `https://dummyjson.com/products/search?q=${search}&limit=${limit}&skip=${skip}`;
      } else {
        url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
      }
      
      const response = await axios.get(url);
      set({ products: response.data.products, total: response.data.total, loading: false });
    } catch (error) {
      console.error('Error fetching products:', error);
      set({ loading: false });
    }
  },
  fetchCategories: async () => {
    if (get().categories.length > 0) return;
    
    try {
      const response = await axios.get('https://dummyjson.com/products/categories');
      const data = response.data;
      const categoryList = Array.isArray(data) 
        ? data.map(cat => typeof cat === 'string' ? cat : cat.slug)
        : [];
      set({ categories: categoryList });
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  },
}));
