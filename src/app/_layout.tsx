import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';

import { CartProvider } from '@/context/cart-context';
import { FavoritesProvider } from '@/context/favorites-context';
import { LocationProvider } from '@/context/location-context';
import { OrdersProvider } from '@/context/orders-context';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <LocationProvider>
        <FavoritesProvider>
          <OrdersProvider>
            <CartProvider>
              <Stack>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen
                  name="restaurant/[id]"
                  options={{ title: '', headerBackTitle: 'Back' }}
                />
                <Stack.Screen
                  name="orders"
                  options={{ title: 'Orders', headerBackTitle: 'Back' }}
                />
                <Stack.Screen
                  name="order/[id]"
                  options={{ title: 'Order details', headerBackTitle: 'Back' }}
                />
                <Stack.Screen
                  name="location"
                  options={{ title: 'Delivery location', headerBackTitle: 'Back' }}
                />
              </Stack>
            </CartProvider>
          </OrdersProvider>
        </FavoritesProvider>
      </LocationProvider>
    </ThemeProvider>
  );
}
