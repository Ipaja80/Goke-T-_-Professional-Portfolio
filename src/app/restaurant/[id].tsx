import { Ionicons } from '@expo/vector-icons';
import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { DishRow } from '@/components/dish-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Brand, Spacing } from '@/constants/theme';
import { useCart } from '@/context/cart-context';
import { useFavorites } from '@/context/favorites-context';
import { cuisineLabel, formatPrice, getRestaurant } from '@/data/restaurants';
import { useTheme } from '@/hooks/use-theme';

export default function RestaurantScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const restaurant = getRestaurant(id ?? '');
  const { items, total } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  if (!restaurant) {
    return (
      <ThemedView style={[styles.flex, styles.missing]}>
        <ThemedText type="smallBold">Restaurant not found</ThemedText>
        <Link href="/">
          <ThemedText type="small" themeColor="tint">
            Back to home
          </ThemedText>
        </Link>
      </ThemedView>
    );
  }

  const cartCountHere = items
    .filter((item) => item.restaurantId === restaurant.id)
    .reduce((sum, item) => sum + item.quantity, 0);

  const favorite = isFavorite(restaurant.id);

  return (
    <ThemedView style={styles.flex}>
      <Stack.Screen
        options={{
          title: restaurant.name,
          headerRight: () => (
            <Pressable
              accessibilityLabel={
                favorite
                  ? `Remove ${restaurant.name} from favorites`
                  : `Add ${restaurant.name} to favorites`
              }
              hitSlop={8}
              onPress={() => toggleFavorite(restaurant.id)}>
              <Ionicons
                name={favorite ? 'heart' : 'heart-outline'}
                size={24}
                color={favorite ? theme.tint : theme.textSecondary}
              />
            </Pressable>
          ),
        }}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.hero, { backgroundColor: theme.tintSoft }]}>
          <ThemedText style={styles.heroEmoji}>{restaurant.emoji}</ThemedText>
        </View>

        <View style={styles.info}>
          <ThemedText type="subtitle" style={styles.name}>
            {restaurant.name}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {cuisineLabel(restaurant.cuisine)} · {restaurant.tags.join(' · ')}
          </ThemedText>
          <View style={styles.metaRow}>
            <ThemedText type="small" style={{ color: Brand.star }}>
              ★ {restaurant.rating.toFixed(1)}
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              ({restaurant.reviews.toLocaleString()} reviews)
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              · {restaurant.deliveryMinutes}–{restaurant.deliveryMinutes + 10} min ·{' '}
              {formatPrice(restaurant.deliveryFee)} delivery
            </ThemedText>
          </View>
          <ThemedText type="small" themeColor="textSecondary">
            {restaurant.description}
          </ThemedText>
        </View>

        <View style={styles.menu}>
          <ThemedText type="smallBold" style={styles.menuTitle}>
            Menu
          </ThemedText>
          {restaurant.dishes.map((dish) => (
            <DishRow key={dish.id} dish={dish} restaurantId={restaurant.id} />
          ))}
        </View>
      </ScrollView>

      {cartCountHere > 0 ? (
        <View style={[styles.cartBar, { borderColor: theme.border, backgroundColor: theme.background }]}>
          <Link href="/(tabs)/cart" asChild>
            <Pressable
              style={StyleSheet.flatten([styles.cartButton, { backgroundColor: theme.tint }])}>
              <ThemedText type="smallBold" style={styles.cartLabel}>
                View cart · {cartCountHere} item{cartCountHere === 1 ? '' : 's'} ·{' '}
                {formatPrice(total)}
              </ThemedText>
            </Pressable>
          </Link>
        </View>
      ) : null}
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
    paddingBottom: Spacing.six,
  },
  hero: {
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEmoji: {
    fontSize: 72,
    lineHeight: 88,
  },
  info: {
    padding: Spacing.three,
    gap: Spacing.two,
  },
  name: {
    fontSize: 26,
    lineHeight: 34,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    flexWrap: 'wrap',
  },
  menu: {
    paddingHorizontal: Spacing.three,
  },
  menuTitle: {
    fontSize: 18,
    marginBottom: Spacing.two,
  },
  cartBar: {
    borderTopWidth: StyleSheet.hairlineWidth,
    padding: Spacing.three,
  },
  cartButton: {
    borderRadius: 12,
    paddingVertical: Spacing.three,
    alignItems: 'center',
  },
  cartLabel: {
    color: '#ffffff',
  },
});
