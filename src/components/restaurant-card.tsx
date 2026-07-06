import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Brand, Spacing } from '@/constants/theme';
import { cuisineLabel, formatPrice, type Restaurant } from '@/data/restaurants';
import { useTheme } from '@/hooks/use-theme';

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const theme = useTheme();

  return (
    <Link href={`/restaurant/${restaurant.id}`} asChild>
      <Pressable
        style={({ pressed }) => [
          styles.card,
          { backgroundColor: theme.backgroundElement, borderColor: theme.border },
          pressed && styles.pressed,
        ]}>
        <View style={[styles.banner, { backgroundColor: theme.tintSoft }]}>
          <ThemedText style={styles.bannerEmoji}>{restaurant.emoji}</ThemedText>
        </View>
        <View style={styles.body}>
          <View style={styles.titleRow}>
            <ThemedText type="smallBold" style={styles.name} numberOfLines={1}>
              {restaurant.name}
            </ThemedText>
            <ThemedText type="small" style={{ color: Brand.star }}>
              ★ {restaurant.rating.toFixed(1)}
            </ThemedText>
          </View>
          <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
            {cuisineLabel(restaurant.cuisine)} · {restaurant.deliveryMinutes}–
            {restaurant.deliveryMinutes + 10} min · {formatPrice(restaurant.deliveryFee)} delivery
          </ThemedText>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.8,
  },
  banner: {
    height: 96,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerEmoji: {
    fontSize: 48,
    lineHeight: 60,
  },
  body: {
    padding: Spacing.three,
    gap: Spacing.one,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.two,
  },
  name: {
    flex: 1,
    fontSize: 16,
  },
});
