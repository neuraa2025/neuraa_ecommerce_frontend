import axios from "axios";
import type { CartItem, WishlistItem } from "../context/AppContextTypes";

// Base URL for the server
const API_BASE_URL = "http://localhost:8080/api";

// Axios instance with base URL
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const fetchCategories = (): Promise<
  { id: number; name: string; subcategories: string[] }[]
> => {
  return apiClient.get("/categories").then((response) => response.data);
};

interface Brand {
  id: number;
  brandId: string;
  name: string;
  logo: string;
  createdAt: string;
  updatedAt: string;
}

export const fetchProducts = (
  category?: string,
  subcategory?: string
): Promise<
  {
    id: number;
    productId: string;
    name: string;
    description: string;
    price: number;
    image: string;
    brand: Brand;
    gender: string;
    clothingType: string;
    stock: number;
    category: string;
    subcategory: string;
  }[]
> => {
  let url = "/products";
  const params = new URLSearchParams();
  if (category) {
    params.append("category", category);
  }
  if (subcategory) {
    params.append("subcategory", subcategory);
  }
  if (params.toString()) {
    url += `?${params.toString()}`;
  }
  return apiClient.get(url).then((response) => response.data);
};

export const fetchProductById = (
  id: number
): Promise<{
  id: number;
  productId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  brand: Brand;
  gender: string;
  clothingType: string;
  stock: number;
  category: string;
  subcategory: string;
}> => {
  return apiClient.get(`/products/${id}`).then((response) => response.data);
};

export const fetchCartItems = (): Promise<CartItem[]> => {
  return apiClient.get("/cart").then((response) => response.data);
};

export const saveCartItems = (cart: CartItem[]): Promise<void> => {
  return apiClient.post("/cart", cart).then(() => {});
};

export const fetchWishlistItems = (): Promise<WishlistItem[]> => {
  return apiClient.get("/wishlist").then((response) => response.data);
};

export const saveWishlistItems = (wishlist: WishlistItem[]): Promise<void> => {
  return apiClient.post("/wishlist", wishlist).then(() => {});
};
