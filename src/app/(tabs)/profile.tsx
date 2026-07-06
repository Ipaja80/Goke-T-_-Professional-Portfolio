import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const MENU_ITEMS = [
  { emoji: '📦', label: 'Orders', detail: 'Track and reorder past meals' },
  { emoji: '💳', label: 'Payment methods', detail: 'Cards and wallets' },
  { emoji: '📍', label: 'Addresses', detail: 'Home, work and more' },
  { emoji: '🎁', label: 'Rewards', detail: 'Bites points and vouchers' },
  { emoji: '🛟', label: 'Help & support', detail: 'FAQs and live chat' },
];

export default function ProfileScreen() {
  const theme = useTheme();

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
            {MENU_ITEMS.map((item) => (
              <View
                key={item.label}
                style={[
                  styles.menuRow,
                  { backgroundColor: theme.backgroundElement, borderColor: theme.border },
                ]}>
                <ThemedText style={styles.menuEmoji}>{item.emoji}</ThemedText>
                <View style={styles.menuText}>
                  <ThemedText type="smallBold">{item.label}</ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {item.detail}
                  </ThemedText>
                </View>
                <ThemedText type="small" themeColor="textSecondary">
                  ›
                </ThemedText>
              </View>
            ))}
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
