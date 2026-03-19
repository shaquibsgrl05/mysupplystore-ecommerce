import type { CartItem } from '../features/cart/cartSlice';

const CART_STORAGE_KEY = 'cart_items';

export function loadCartFromStorage(): CartItem[] {
  try {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);

    if (!storedCart) {
      return [];
    }

    return JSON.parse(storedCart) as CartItem[];
  } catch (error) {
    console.error('Failed to load cart from storage:', error);
    return [];
  }
}

export function saveCartToStorage(items: CartItem[]) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Failed to save cart to storage:', error);
  }
}

export function clearCartFromStorage() {
  try {
    localStorage.removeItem(CART_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear cart from storage:', error);
  }
}