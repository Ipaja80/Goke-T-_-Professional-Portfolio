import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Brand, Spacing } from '@/constants/theme';
import { useFavorites } from '@/context/favorites-context';
import { cuisineLabel, formatPrice, type Restaurant } from '@/data/restaurants';
import { useTheme } from '@/hooks/use-theme';

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const theme = useTheme();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(restaurant.id);

  // The heart is a sibling of the Link pressable, not a child — nesting it
  // inside would let its tap bubble into the link and navigate (web).
  return (
    <View
      style={[styles.card, { backgroundColor: theme.backgroundElement, borderColor: theme.border }]}>
      <Link href={`/restaurant/${restaurant.id}`} asChild>
        <Pressable style={({ pressed }) => (pressed ? styles.pressed : null)}>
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
      <Pressable
        accessibilityLabel={
          favorite ? `Remove ${restaurant.name} from favorites` : `Add ${restaurant.name} to favorites`
        }
        hitSlop={8}
        onPress={() => toggleFavorite(restaurant.id)}
        style={[styles.heart, { backgroundColor: theme.background }]}>
        <Ionicons
          name={favorite ? 'heart' : 'heart-outline'}
          size={18}
          color={favorite ? theme.tint : theme.textSecondary}
        />
      </Pressable>
    </View>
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
  heart: {
    position: 'absolute',
    top: Spacing.two,
    right: Spacing.two,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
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
