import type { ReactNode } from "react";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface WishlistItem {
  id: string;
  name: string;
  price: number;
}

interface AppContextType {
  cart: CartItem[];
  wishlist: WishlistItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, quantity: number) => void;
  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (id: string) => void;
  clearCart: () => void;
  clearWishlist: () => void;
}

interface AppProviderProps {
  children: ReactNode;
}

export type { CartItem, WishlistItem, AppContextType, AppProviderProps };
