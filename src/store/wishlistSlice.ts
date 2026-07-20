import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface WishlistState {
  ids: string[];
  recentlyViewed: string[];
  compareIds: string[];
}

const load = (key: string): string[] => {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]") as string[];
  } catch {
    return [];
  }
};

const initialState: WishlistState = {
  ids: typeof window !== "undefined" ? load("drivelux_wishlist") : [],
  recentlyViewed: typeof window !== "undefined" ? load("drivelux_recent") : [],
  compareIds: typeof window !== "undefined" ? load("drivelux_compare") : [],
};

const persist = (key: string, ids: string[]) => localStorage.setItem(key, JSON.stringify(ids));

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    toggleWishlist(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.ids = state.ids.includes(id) ? state.ids.filter((x) => x !== id) : [...state.ids, id];
      persist("drivelux_wishlist", state.ids);
    },
    clearWishlist(state) {
      state.ids = [];
      persist("drivelux_wishlist", []);
    },
    addRecentlyViewed(state, action: PayloadAction<string>) {
      state.recentlyViewed = [
        action.payload,
        ...state.recentlyViewed.filter((id) => id !== action.payload),
      ].slice(0, 8);
      persist("drivelux_recent", state.recentlyViewed);
    },
    toggleCompare(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.compareIds.includes(id)) {
        state.compareIds = state.compareIds.filter((x) => x !== id);
      } else if (state.compareIds.length < 3) {
        state.compareIds.push(id);
      }
      persist("drivelux_compare", state.compareIds);
    },
    clearCompare(state) {
      state.compareIds = [];
      persist("drivelux_compare", []);
    },
  },
});

export const { toggleWishlist, clearWishlist, addRecentlyViewed, toggleCompare, clearCompare } =
  wishlistSlice.actions;
export default wishlistSlice.reducer;
