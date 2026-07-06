import { Link, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useCart } from '@/context/cart-context';
import { useOrders } from '@/context/orders-context';
import { formatPrice, getRestaurant } from '@/data/restaurants';
import { useTheme } from '@/hooks/use-theme';

export default function CartScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { items, addItem, removeItem, clearCart, subtotal, deliveryFee, total } = useCart();
  const { placeOrder: recordOrder } = useOrders();

  const byRestaurant = [...new Set(items.map((item) => item.restaurantId))].map((id) => ({
    restaurant: getRestaurant(id),
    items: items.filter((item) => item.restaurantId === id),
  }));

  const placeOrder = () => {
    const order = recordOrder(items, subtotal, deliveryFee, total);
    clearCart();
    router.push({ pathname: '/order/[id]', params: { id: order.id, placed: '1' } });
  };

  return (
    <ThemedView style={styles.flex}>
      <SafeAreaView style={styles.flex} edges={['top']}>
        <View style={styles.content}>
          <View style={styles.headerRow}>
            <ThemedText type="subtitle" style={styles.heading}>
              Cart
            </ThemedText>
            {items.length > 0 ? (
              <Pressable onPress={clearCart}>
                <ThemedText type="small" themeColor="textSecondary">
                  Clear all
                </ThemedText>
              </Pressable>
            ) : null}
          </View>

          {items.length === 0 ? (
            <View style={styles.empty}>
              <ThemedText style={styles.emptyEmoji}>🛒</ThemedText>
              <ThemedText type="smallBold">Your cart is empty</ThemedText>
              <ThemedText type="small" themeColor="textSecondary" style={styles.emptyText}>
                Explore the world&apos;s kitchens and add something delicious.
              </ThemedText>
              <Link href="/explore" asChild>
                <Pressable
                  style={StyleSheet.flatten([
                    styles.primaryButton,
                    { backgroundColor: theme.tint },
                  ])}>
                  <ThemedText type="smallBold" style={styles.primaryLabel}>
                    Browse restaurants
                  </ThemedText>
                </Pressable>
              </Link>
            </View>
          ) : (
            <>
              <ScrollView contentContainerStyle={styles.groups}>
                {byRestaurant.map(({ restaurant, items: groupItems }) => (
                  <View
                    key={restaurant?.id ?? 'unknown'}
                    style={[
                      styles.group,
                      { backgroundColor: theme.backgroundElement, borderColor: theme.border },
                    ]}>
                    <ThemedText type="smallBold" style={styles.groupTitle}>
                      {restaurant?.emoji} {restaurant?.name}
                    </ThemedText>
                    {groupItems.map((item) => (
                      <View key={item.dish.id} style={styles.itemRow}>
                        <View style={styles.itemInfo}>
                          <ThemedText type="smallBold" numberOfLines={1}>
                            {item.dish.name}
                          </ThemedText>
                          <ThemedText type="small" themeColor="textSecondary">
                            {formatPrice(item.dish.price)} each
                          </ThemedText>
                        </View>
                        <View style={styles.stepper}>
                          <Pressable
                            accessibilityLabel={`Remove one ${item.dish.name}`}
                            onPress={() => removeItem(item.restaurantId, item.dish.id)}
                            style={[styles.stepButton, { backgroundColor: theme.background }]}>
                            <ThemedText type="smallBold">−</ThemedText>
                          </Pressable>
                          <ThemedText type="smallBold">{item.quantity}</ThemedText>
                          <Pressable
                            accessibilityLabel={`Add one ${item.dish.name}`}
                            onPress={() => addItem(item.restaurantId, item.dish)}
                            style={[styles.stepButton, { backgroundColor: theme.background }]}>
                            <ThemedText type="smallBold">+</ThemedText>
                          </Pressable>
                        </View>
                      </View>
                    ))}
                  </View>
                ))}
              </ScrollView>

              <View style={[styles.summary, { borderColor: theme.border }]}>
                <View style={styles.summaryRow}>
                  <ThemedText type="small" themeColor="textSecondary">
                    Subtotal
                  </ThemedText>
                  <ThemedText type="small">{formatPrice(subtotal)}</ThemedText>
                </View>
                <View style={styles.summaryRow}>
                  <ThemedText type="small" themeColor="textSecondary">
                    Delivery
                  </ThemedText>
                  <ThemedText type="small">{formatPrice(deliveryFee)}</ThemedText>
                </View>
                <View style={styles.summaryRow}>
                  <ThemedText type="smallBold">Total</ThemedText>
                  <ThemedText type="smallBold">{formatPrice(total)}</ThemedText>
                </View>
                <Pressable
                  onPress={placeOrder}
                  style={[styles.primaryButton, { backgroundColor: theme.tint }]}>
                  <ThemedText type="smallBold" style={styles.primaryLabel}>
                    Place order · {formatPrice(total)}
                  </ThemedText>
                </Pressable>
              </View>
            </>
          )}
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heading: {
    fontSize: 28,
    lineHeight: 36,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  emptyEmoji: {
    fontSize: 40,
    lineHeight: 48,
  },
  emptyText: {
    textAlign: 'center',
  },
  groups: {
    gap: Spacing.three,
    paddingBottom: Spacing.three,
  },
  group: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  groupTitle: {
    fontSize: 15,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.three,
  },
  itemInfo: {
    flex: 1,
    gap: Spacing.half,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  stepButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summary: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: Spacing.three,
    gap: Spacing.two,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
});
