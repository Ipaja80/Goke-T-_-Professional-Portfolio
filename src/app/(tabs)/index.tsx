import { Link } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CuisineChip } from '@/components/cuisine-chip';
import { RestaurantCard } from '@/components/restaurant-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useFavorites } from '@/context/favorites-context';
import { useDeliveryLocation } from '@/context/location-context';
import { CUISINES, RESTAURANTS } from '@/data/restaurants';
import { useTheme } from '@/hooks/use-theme';

export default function HomeScreen() {
  const theme = useTheme();
  const { favorites } = useFavorites();
  const { location, detecting } = useDeliveryLocation();
  const [selectedCuisine, setSelectedCuisine] = useState<string | null>(null);

  const featured = useMemo(() => {
    const pool = selectedCuisine
      ? RESTAURANTS.filter((r) => r.cuisine === selectedCuisine)
      : RESTAURANTS;
    return [...pool].sort((a, b) => b.rating - a.rating);
  }, [selectedCuisine]);

  const favoriteRestaurants = useMemo(
    () =>
      favorites
        .map((id) => RESTAURANTS.find((r) => r.id === id))
        .filter((r): r is (typeof RESTAURANTS)[number] => r !== undefined),
    [favorites]
  );

  return (
    <ThemedView style={styles.flex}>
      <SafeAreaView style={styles.flex} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content}>
          <Link href="/location" asChild>
            <Pressable accessibilityLabel="Change delivery location" style={styles.header}>
              <ThemedText type="small" themeColor="textSecondary">
                Delivering to
              </ThemedText>
              <ThemedText type="smallBold" themeColor="tint" style={styles.location}>
                📍{' '}
                {location
                  ? location.label
                  : detecting
                    ? 'Detecting your location…'
                    : 'Set your location'}{' '}
                ▾
              </ThemedText>
            </Pressable>
          </Link>

          <ThemedText type="subtitle" style={styles.heading}>
            The world on your plate 🌍
          </ThemedText>

          <Link href="/explore" asChild>
            <Pressable
              style={StyleSheet.flatten([
                styles.searchBar,
                { backgroundColor: theme.backgroundElement, borderColor: theme.border },
              ])}>
              <ThemedText type="small" themeColor="textSecondary">
                🔍 Search cuisines, restaurants, dishes…
              </ThemedText>
            </Pressable>
          </Link>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chips}>
            {CUISINES.map((cuisine) => (
              <CuisineChip
                key={cuisine.id}
                label={cuisine.label}
                emoji={cuisine.emoji}
                selected={selectedCuisine === cuisine.id}
                onPress={() =>
                  setSelectedCuisine((current) => (current === cuisine.id ? null : cuisine.id))
                }
              />
            ))}
          </ScrollView>

          {!selectedCuisine && favoriteRestaurants.length > 0 ? (
            <>
              <ThemedText type="smallBold" style={styles.sectionTitle}>
                Your favorites ❤️
              </ThemedText>
              <View style={styles.cards}>
                {favoriteRestaurants.map((restaurant) => (
                  <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                ))}
              </View>
            </>
          ) : null}

          <ThemedText type="smallBold" style={styles.sectionTitle}>
            {selectedCuisine ? 'Top picks for you' : 'Featured restaurants'}
          </ThemedText>
          <View style={styles.cards}>
            {featured.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    padding: Spacing.three,
    gap: Spacing.three,
    paddingBottom: Spacing.five,
  },
  header: {
    gap: Spacing.half,
  },
  location: {
    fontSize: 15,
  },
  heading: {
    fontSize: 28,
    lineHeight: 36,
  },
  searchBar: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
  },
  chips: {
    gap: Spacing.two,
    paddingVertical: Spacing.one,
  },
  sectionTitle: {
    fontSize: 18,
    marginTop: Spacing.two,
  },
  cards: {
    gap: Spacing.three,
  },
});
