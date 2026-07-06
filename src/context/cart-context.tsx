import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import { getRestaurant, type Dish } from '@/data/restaurants';

export type CartItem = {
  dish: Dish;
  restaurantId: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  addItem: (restaurantId: string, dish: Dish) => void;
  removeItem: (restaurantId: string, dishId: string) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
};

const CartContext = createContext<CartContextValue | null>(null);

const keyOf = (restaurantId: string, dishId: string) => `${restaurantId}:${dishId}`;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback((restaurantId: string, dish: Dish) => {
    setItems((prev) => {
      const key = keyOf(restaurantId, dish.id);
      const existing = prev.find((item) => keyOf(item.restaurantId, item.dish.id) === key);
      if (existing) {
        return prev.map((item) =>
          keyOf(item.restaurantId, item.dish.id) === key
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { dish, restaurantId, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((restaurantId: string, dishId: string) => {
    setItems((prev) => {
      const key = keyOf(restaurantId, dishId);
      return prev
        .map((item) =>
          keyOf(item.restaurantId, item.dish.id) === key
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);
    });
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.dish.price * item.quantity, 0);
    // One delivery fee per restaurant represented in the cart.
    const restaurantIds = [...new Set(items.map((item) => item.restaurantId))];
    const deliveryFee = restaurantIds.reduce(
      (sum, id) => sum + (getRestaurant(id)?.deliveryFee ?? 0),
      0
    );
    return {
      items,
      addItem,
      removeItem,
      clearCart,
      itemCount,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
    };
  }, [items, addItem, removeItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
