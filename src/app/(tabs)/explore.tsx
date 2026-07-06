import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CuisineChip } from '@/components/cuisine-chip';
import { RestaurantCard } from '@/components/restaurant-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { CUISINES, RESTAURANTS, cuisineLabel } from '@/data/restaurants';
import { useTheme } from '@/hooks/use-theme';

export default function ExploreScreen() {
  const theme = useTheme();
  const [query, setQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState<string | null>(null);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return RESTAURANTS.filter((restaurant) => {
      if (selectedCuisine && restaurant.cuisine !== selectedCuisine) {
        return false;
      }
      if (!needle) {
        return true;
      }
      const haystack = [
        restaurant.name,
        cuisineLabel(restaurant.cuisine),
        ...restaurant.tags,
        ...restaurant.dishes.map((dish) => dish.name),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [query, selectedCuisine]);

  return (
    <ThemedView style={styles.flex}>
      <SafeAreaView style={styles.flex} edges={['top']}>
        <View style={styles.content}>
          <ThemedText type="subtitle" style={styles.heading}>
            Explore
          </ThemedText>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search cuisines, restaurants, dishes…"
            placeholderTextColor={theme.textSecondary}
            autoCorrect={false}
            style={[
              styles.input,
              {
                backgroundColor: theme.backgroundElement,
                borderColor: theme.border,
                color: theme.text,
              },
            ]}
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chips}
            style={styles.chipsScroll}>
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
          <ScrollView contentContainerStyle={styles.results}>
            {results.length === 0 ? (
              <View style={styles.empty}>
                <ThemedText style={styles.emptyEmoji}>🍽️</ThemedText>
                <ThemedText type="smallBold">No matches found</ThemedText>
                <ThemedText type="small" themeColor="textSecondary" style={styles.emptyText}>
                  Try a different search term or cuisine filter.
                </ThemedText>
              </View>
            ) : (
              results.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))
            )}
          </ScrollView>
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
  heading: {
    fontSize: 28,
    lineHeight: 36,
  },
  input: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    fontSize: 15,
  },
  chipsScroll: {
    flexGrow: 0,
  },
  chips: {
    gap: Spacing.two,
    paddingVertical: Spacing.one,
  },
  results: {
    gap: Spacing.three,
    paddingBottom: Spacing.five,
  },
  empty: {
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.six,
  },
  emptyEmoji: {
    fontSize: 40,
    lineHeight: 48,
  },
  emptyText: {
    textAlign: 'center',
  },
});
