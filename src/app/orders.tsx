import { Link, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useCart } from '@/context/cart-context';
import { formatOrderDate, useOrders, type Order } from '@/context/orders-context';
import { formatPrice, getRestaurant } from '@/data/restaurants';
import { useTheme } from '@/hooks/use-theme';

function orderSummary(order: Order): string {
  const names = order.items.map((item) =>
    item.quantity > 1 ? `${item.quantity}× ${item.dish.name}` : item.dish.name
  );
  return names.slice(0, 3).join(', ') + (names.length > 3 ? ` +${names.length - 3} more` : '');
}

function orderRestaurants(order: Order): string {
  const ids = [...new Set(order.items.map((item) => item.restaurantId))];
  return ids.map((id) => getRestaurant(id)?.name ?? id).join(' · ');
}

export default function OrdersScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { orders } = useOrders();
  const { addItems } = useCart();

  const reorder = (order: Order) => {
    addItems(order.items);
    router.push('/(tabs)/cart');
  };

  return (
    <ThemedView style={styles.flex}>
      {orders.length === 0 ? (
        <View style={styles.empty}>
          <ThemedText style={styles.emptyEmoji}>📦</ThemedText>
          <ThemedText type="smallBold">No orders yet</ThemedText>
          <ThemedText type="small" themeColor="textSecondary" style={styles.emptyText}>
            When you place an order it will show up here, ready to reorder.
          </ThemedText>
          <Link href="/(tabs)/explore" asChild>
            <Pressable
              style={StyleSheet.flatten([styles.primaryButton, { backgroundColor: theme.tint }])}>
              <ThemedText type="smallBold" style={styles.primaryLabel}>
                Browse restaurants
              </ThemedText>
            </Pressable>
          </Link>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.list}>
          {orders.map((order) => (
            // The reorder button lives outside the Link pressable — nesting it
            // inside would let its tap bubble into the link and navigate (web).
            <View
              key={order.id}
              style={[
                styles.card,
                { backgroundColor: theme.backgroundElement, borderColor: theme.border },
              ]}>
              <Link href={`/order/${order.id}`} asChild>
                <Pressable
                  style={({ pressed }) => [styles.cardBody, pressed && styles.pressed]}>
                  <View style={styles.cardHeader}>
                    <ThemedText type="smallBold" style={styles.cardTitle} numberOfLines={1}>
                      {orderRestaurants(order)}
                    </ThemedText>
                    <ThemedText type="smallBold">{formatPrice(order.total)}</ThemedText>
                  </View>
                  <ThemedText type="small" themeColor="textSecondary" numberOfLines={2}>
                    {orderSummary(order)}
                  </ThemedText>
                </Pressable>
              </Link>
              <View style={styles.cardFooter}>
                <ThemedText type="small" themeColor="textSecondary">
                  {formatOrderDate(order.placedAt)}
                </ThemedText>
                <Pressable
                  accessibilityLabel={`Reorder from ${formatOrderDate(order.placedAt)}`}
                  onPress={() => reorder(order)}
                  style={[styles.reorderButton, { backgroundColor: theme.tintSoft }]}>
                  <ThemedText type="smallBold" themeColor="tint">
                    Reorder
                  </ThemedText>
                </Pressable>
              </View>
            </View>
          ))}
        </ScrollView>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    padding: Spacing.four,
  },
  emptyEmoji: {
    fontSize: 40,
    lineHeight: 48,
  },
  emptyText: {
    textAlign: 'center',
  },
  primaryButton: {
    borderRadius: 12,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    marginTop: Spacing.two,
  },
  primaryLabel: {
    color: '#ffffff',
  },
  list: {
    padding: Spacing.three,
    gap: Spacing.three,
  },
  card: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  cardBody: {
    gap: Spacing.two,
  },
  pressed: {
    opacity: 0.8,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.two,
  },
  cardTitle: {
    flex: 1,
    fontSize: 15,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.one,
  },
  reorderButton: {
    borderRadius: 10,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
});
