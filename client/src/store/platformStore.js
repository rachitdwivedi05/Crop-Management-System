import { create } from 'zustand';

export const usePlatformStore = create((set) => ({
  marketplaceFilter: { search: '', crop: '', state: '', sort: 'latest' },
  setMarketplaceFilter: (patch) => set((state) => ({ marketplaceFilter: { ...state.marketplaceFilter, ...patch } })),
  wishlist: [],
  toggleWishlist: (id) => set((state) => ({
    wishlist: state.wishlist.includes(id)
      ? state.wishlist.filter((item) => item !== id)
      : [...state.wishlist, id],
  })),
}));
