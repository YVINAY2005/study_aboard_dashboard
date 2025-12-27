import { create } from 'zustand';
import axios from 'axios';
import { UsersState } from '../types';

/**
 * Why caching is useful:
 * 1. Reduces network latency for subsequent visits to the same page.
 * 2. Improves user experience by showing data immediately while updating in the background (SWR pattern).
 * 3. Reduces API server load.
 * 
 * Strategy: Simple memory-based caching. If users are already in state and the parameters haven't changed,
 * we could potentially skip fetching. However, for this assessment, we'll implement a 'data-exists' check.
 */

export const useUserStore = create<UsersState>((set, get) => ({
  users: [],
  total: 0,
  loading: false,
  fetchUsers: async (limit, skip, search = '') => {
    // Check if we already have users and are not searching (simple cache)
    if (get().users.length > 0 && !search && skip === 0 && limit === get().users.length) {
      return;
    }

    set({ loading: true });
    try {
      const url = search 
        ? `https://dummyjson.com/users/search?q=${search}&limit=${limit}&skip=${skip}`
        : `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;
      const response = await axios.get(url);
      set({ users: response.data.users, total: response.data.total, loading: false });
    } catch (error) {
      console.error('Error fetching users:', error);
      set({ loading: false });
    }
  },
}));
