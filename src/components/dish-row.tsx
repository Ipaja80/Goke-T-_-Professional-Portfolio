import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useCart } from '@/context/cart-context';
import { formatPrice, type Dish } from '@/data/restaurants';
import { useTheme } from '@/hooks/use-theme';

export function DishRow({ dish, restaurantId }: { dish: Dish; restaurantId: string }) {
  const theme = useTheme();
  const { items, addItem, removeItem } = useCart();

  const quantity =
    items.find((item) => item.restaurantId === restaurantId && item.dish.id === dish.id)
      ?.quantity ?? 0;

  return (
    <View style={[styles.row, { borderColor: theme.border }]}>
      <View style={[styles.thumb, { backgroundColor: theme.tintSoft }]}>
        <ThemedText style={styles.thumbEmoji}>{dish.emoji}</ThemedText>
      </View>
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <ThemedText type="smallBold" style={styles.name} numberOfLines={1}>
            {dish.name}
          </ThemedText>
          {dish.popular ? (
            <ThemedText type="small" themeColor="tint">
              Popular
            </ThemedText>
          ) : null}
        </View>
        <ThemedText type="small" themeColor="textSecondary" numberOfLines={2}>
          {dish.description}
        </ThemedText>
        <ThemedText type="smallBold">{formatPrice(dish.price)}</ThemedText>
      </View>
      <View style={styles.actions}>
        {quantity > 0 ? (
          <>
            <Pressable
              accessibilityLabel={`Remove one ${dish.name}`}
              onPress={() => removeItem(restaurantId, dish.id)}
              style={[styles.stepButton, { backgroundColor: theme.backgroundElement }]}>
              <ThemedText type="smallBold">−</ThemedText>
            </Pressable>
            <ThemedText type="smallBold">{quantity}</ThemedText>
          </>
        ) : null}
        <Pressable
          accessibilityLabel={`Add one ${dish.name}`}
          onPress={() => addItem(restaurantId, dish)}
          style={[styles.stepButton, { backgroundColor: theme.tint }]}>
          <ThemedText type="smallBold" style={styles.addLabel}>
            +
          </ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: Spacing.three,
    paddingVertical: Spacing.three,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbEmoji: {
    fontSize: 28,
    lineHeight: 36,
  },
  info: {
    flex: 1,
    gap: Spacing.one,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  name: {
    flexShrink: 1,
    fontSize: 15,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  stepButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addLabel: {
    color: '#ffffff',
  },
});
