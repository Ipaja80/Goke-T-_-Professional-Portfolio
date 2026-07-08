import { Link, type Href } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useOrders } from '@/context/orders-context';
import { useTheme } from '@/hooks/use-theme';

type MenuItem = { emoji: string; label: string; detail: string; href?: Href };

const MENU_ITEMS: MenuItem[] = [
  { emoji: '💳', label: 'Payment methods', detail: 'Cards and wallets' },
  { emoji: '📍', label: 'Delivery location', detail: 'GPS, IP or manual', href: '/location' },
  { emoji: '🎁', label: 'Rewards', detail: 'Bites points and vouchers' },
  { emoji: '🛟', label: 'Help & support', detail: 'FAQs and live chat' },
];

export default function ProfileScreen() {
  const theme = useTheme();
  const { orders } = useOrders();

  const menuItems: MenuItem[] = [
    {
      emoji: '📦',
      label: 'Orders',
      detail:
        orders.length === 0
          ? 'Track and reorder past meals'
          : `${orders.length} past order${orders.length === 1 ? '' : 's'} · tap to reorder`,
      href: '/orders',
    },
    ...MENU_ITEMS,
  ];

  return (
    <ThemedView style={styles.flex}>
      <SafeAreaView style={styles.flex} edges={['top']}>
        <View style={styles.content}>
          <ThemedText type="subtitle" style={styles.heading}>
            Profile
          </ThemedText>

          <View
            style={[
              styles.card,
              { backgroundColor: theme.backgroundElement, borderColor: theme.border },
            ]}>
            <View style={[styles.avatar, { backgroundColor: theme.tintSoft }]}>
              <ThemedText style={styles.avatarEmoji}>😋</ThemedText>
            </View>
            <View style={styles.identity}>
              <ThemedText type="smallBold" style={styles.name}>
                Goke T.
              </ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                goke_t@outlook.com
              </ThemedText>
              <ThemedText type="small" themeColor="tint">
                ⭐ Gold Biter · 1,240 points
              </ThemedText>
            </View>
          </View>

          <View style={styles.menu}>
            {menuItems.map((item) => {
              const row = (
                <View style={styles.menuText}>
                  <ThemedText type="smallBold">{item.label}</ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {item.detail}
                  </ThemedText>
                </View>
              );
              const rowStyle = [
                styles.menuRow,
                { backgroundColor: theme.backgroundElement, borderColor: theme.border },
              ];
              if (item.href) {
                return (
                  <Link key={item.label} href={item.href} asChild>
                    <Pressable style={({ pressed }) => [...rowStyle, pressed && styles.pressed]}>
                      <ThemedText style={styles.menuEmoji}>{item.emoji}</ThemedText>
                      {row}
                      <ThemedText type="small" themeColor="textSecondary">
                        ›
                      </ThemedText>
                    </Pressable>
                  </Link>
                );
              }
              return (
                <View key={item.label} style={rowStyle}>
                  <ThemedText style={styles.menuEmoji}>{item.emoji}</ThemedText>
                  {row}
                  <ThemedText type="small" themeColor="textSecondary">
                    ›
                  </ThemedText>
                </View>
              );
            })}
          </View>

          <ThemedText type="small" themeColor="textSecondary" style={styles.version}>
            GlobalBite Mobile · v1.0.0
          </ThemedText>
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
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: Spacing.three,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: {
    fontSize: 28,
    lineHeight: 36,
  },
  identity: {
    gap: Spacing.half,
  },
  name: {
    fontSize: 17,
  },
  menu: {
    gap: Spacing.two,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
  },
  pressed: {
    opacity: 0.8,
  },
  menuEmoji: {
    fontSize: 20,
    lineHeight: 26,
  },
  menuText: {
    flex: 1,
    gap: Spacing.half,
  },
  version: {
    textAlign: 'center',
    marginTop: 'auto',
  },
});
