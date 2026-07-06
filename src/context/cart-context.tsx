import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react';

import { getRestaurant, type Dish } from '@/data/restaurants';
import { usePersistedState } from '@/hooks/use-persisted-state';

export type CartItem = {
  dish: Dish;
  restaurantId: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  addItem: (restaurantId: string, dish: Dish) => void;
  removeItem: (restaurantId: string, dishId: string) => void;
  /** Merge a batch of items (e.g. a past order) into the cart. */
  addItems: (batch: CartItem[]) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
};

const CartContext = createContext<CartContextValue | null>(null);

const keyOf = (restaurantId: string, dishId: string) => `${restaurantId}:${dishId}`;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = usePersistedState<CartItem[]>('globalbite.cart', []);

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
  }, [setItems]);

  const addItems = useCallback(
    (batch: CartItem[]) => {
      setItems((prev) => {
        const next = [...prev];
        for (const incoming of batch) {
          const key = keyOf(incoming.restaurantId, incoming.dish.id);
          const index = next.findIndex((item) => keyOf(item.restaurantId, item.dish.id) === key);
          if (index >= 0) {
            next[index] = { ...next[index], quantity: next[index].quantity + incoming.quantity };
          } else {
            next.push({ ...incoming, dish: { ...incoming.dish } });
          }
        }
        return next;
      });
    },
    [setItems]
  );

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
  }, [setItems]);

  const clearCart = useCallback(() => setItems([]), [setItems]);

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
      addItems,
      clearCart,
      itemCount,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
    };
  }, [items, addItem, removeItem, addItems, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
