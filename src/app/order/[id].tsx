import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useCart } from '@/context/cart-context';
import { formatOrderDate, useOrders } from '@/context/orders-context';
import { formatPrice, getRestaurant } from '@/data/restaurants';
import { useTheme } from '@/hooks/use-theme';

export default function OrderDetailScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { id, placed } = useLocalSearchParams<{ id: string; placed?: string }>();
  const { getOrder } = useOrders();
  const { addItems } = useCart();

  const order = getOrder(id ?? '');
  const justPlaced = placed === '1';

  if (!order) {
    return (
      <ThemedView style={[styles.flex, styles.missing]}>
        <ThemedText type="smallBold">Order not found</ThemedText>
        <Link href="/orders">
          <ThemedText type="small" themeColor="tint">
            Back to orders
          </ThemedText>
        </Link>
      </ThemedView>
    );
  }

  const byRestaurant = [...new Set(order.items.map((item) => item.restaurantId))].map(
    (restaurantId) => ({
      restaurant: getRestaurant(restaurantId),
      items: order.items.filter((item) => item.restaurantId === restaurantId),
    })
  );

  const reorder = () => {
    addItems(order.items);
    router.push('/(tabs)/cart');
  };

  return (
    <ThemedView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.content}>
        {justPlaced ? (
          <View style={[styles.banner, { backgroundColor: theme.tintSoft }]}>
            <ThemedText style={styles.bannerEmoji}>🎉</ThemedText>
            <View style={styles.bannerText}>
              <ThemedText type="smallBold">Order placed!</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                Your food is on its way. (Demo — no real order was placed.)
              </ThemedText>
            </View>
          </View>
        ) : null}

        <View style={styles.meta}>
          <ThemedText type="small" themeColor="textSecondary">
            {formatOrderDate(order.placedAt)}
          </ThemedText>
        </View>

        {byRestaurant.map(({ restaurant, items }) => (
          <View
            key={restaurant?.id ?? 'unknown'}
            style={[
              styles.group,
              { backgroundColor: theme.backgroundElement, borderColor: theme.border },
            ]}>
            <ThemedText type="smallBold" style={styles.groupTitle}>
              {restaurant?.emoji} {restaurant?.name}
            </ThemedText>
            {items.map((item) => (
              <View key={item.dish.id} style={styles.itemRow}>
                <ThemedText type="small" style={styles.itemQuantity} themeColor="textSecondary">
                  {item.quantity}×
                </ThemedText>
                <ThemedText type="small" style={styles.itemName} numberOfLines={1}>
                  {item.dish.name}
                </ThemedText>
                <ThemedText type="small">{formatPrice(item.dish.price * item.quantity)}</ThemedText>
              </View>
            ))}
          </View>
        ))}

        <View style={[styles.summary, { borderColor: theme.border }]}>
          <View style={styles.summaryRow}>
            <ThemedText type="small" themeColor="textSecondary">
              Subtotal
            </ThemedText>
            <ThemedText type="small">{formatPrice(order.subtotal)}</ThemedText>
          </View>
          <View style={styles.summaryRow}>
            <ThemedText type="small" themeColor="textSecondary">
              Delivery
            </ThemedText>
            <ThemedText type="small">{formatPrice(order.deliveryFee)}</ThemedText>
          </View>
          <View style={styles.summaryRow}>
            <ThemedText type="smallBold">Total</ThemedText>
            <ThemedText type="smallBold">{formatPrice(order.total)}</ThemedText>
          </View>
        </View>

        <Pressable onPress={reorder} style={[styles.primaryButton, { backgroundColor: theme.tint }]}>
          <ThemedText type="smallBold" style={styles.primaryLabel}>
            Reorder these items
          </ThemedText>
        </Pressable>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  missing: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  content: {
    padding: Spacing.three,
    gap: Spacing.three,
    paddingBottom: Spacing.six,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    borderRadius: 16,
    padding: Spacing.three,
  },
  bannerEmoji: {
    fontSize: 32,
    lineHeight: 40,
  },
  bannerText: {
    flex: 1,
    gap: Spacing.half,
  },
  meta: {
    gap: Spacing.half,
  },
  group: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  groupTitle: {
    fontSize: 15,
    marginBottom: Spacing.one,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  itemQuantity: {
    width: 28,
  },
  itemName: {
    flex: 1,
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
    alignItems: 'center',
  },
  primaryLabel: {
    color: '#ffffff',
  },
});
