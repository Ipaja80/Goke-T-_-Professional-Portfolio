import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react';

import { type CartItem } from '@/context/cart-context';
import { usePersistedState } from '@/hooks/use-persisted-state';

export type Order = {
  id: string;
  /** Epoch millis when the order was placed. */
  placedAt: number;
  /** Snapshot of the cart at checkout — dish data is copied, not referenced. */
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
};

type OrdersContextValue = {
  /** Most recent order first. */
  orders: Order[];
  placeOrder: (items: CartItem[], subtotal: number, deliveryFee: number, total: number) => Order;
  getOrder: (id: string) => Order | undefined;
};

const OrdersContext = createContext<OrdersContextValue | null>(null);

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = usePersistedState<Order[]>('globalbite.orders', []);

  const placeOrder = useCallback(
    (items: CartItem[], subtotal: number, deliveryFee: number, total: number) => {
      const placedAt = Date.now();
      const order: Order = {
        id: `order-${placedAt.toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        placedAt,
        items: items.map((item) => ({ ...item, dish: { ...item.dish } })),
        subtotal,
        deliveryFee,
        total,
      };
      setOrders((prev) => [order, ...prev]);
      return order;
    },
    [setOrders]
  );

  const getOrder = useCallback((id: string) => orders.find((order) => order.id === id), [orders]);

  const value = useMemo<OrdersContextValue>(
    () => ({ orders, placeOrder, getOrder }),
    [orders, placeOrder, getOrder]
  );

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders(): OrdersContextValue {
  const context = useContext(OrdersContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrdersProvider');
  }
  return context;
}

export function formatOrderDate(placedAt: number): string {
  return new Date(placedAt).toLocaleString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}
