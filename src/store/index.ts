import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  image?: string;
  role: "USER" | "ADMIN";
  walletBalance: number;
  rewardPoints: number;
}

interface SearchState {
  recentSearches: Array<{ type: string; from?: string; to?: string; date?: string }>;
  addRecentSearch: (search: { type: string; from?: string; to?: string; date?: string }) => void;
  clearRecentSearches: () => void;
}

interface AuthState {
  user: User | null;
  isLoggedIn: boolean;
  setUser: (user: User | null) => void;
  logout: () => void;
}

interface UIState {
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoggedIn: false,
      setUser: (user) => set({ user, isLoggedIn: !!user }),
      logout: () => set({ user: null, isLoggedIn: false }),
    }),
    { name: "auth-store" }
  )
);

export const useSearchStore = create<SearchState>()(
  persist(
    (set) => ({
      recentSearches: [],
      addRecentSearch: (search) =>
        set((state) => ({
          recentSearches: [search, ...state.recentSearches.filter(
            (s) => !(s.type === search.type && s.from === search.from && s.to === search.to)
          )].slice(0, 5),
        })),
      clearRecentSearches: () => set({ recentSearches: [] }),
    }),
    { name: "search-store" }
  )
);

export const useUIStore = create<UIState>((set) => ({
  cartOpen: false,
  setCartOpen: (open) => set({ cartOpen: open }),
}));
