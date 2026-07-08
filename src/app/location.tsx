import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useDeliveryLocation } from '@/context/location-context';
import { useTheme } from '@/hooks/use-theme';

const SOURCE_LABELS = {
  gps: 'Detected via GPS',
  ip: 'Estimated from your IP address',
  manual: 'Set manually',
} as const;

export default function LocationScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { location, detecting, error, detectViaGps, detectViaIp, setManualLocation } =
    useDeliveryLocation();
  const [manual, setManual] = useState('');

  const saveManual = () => {
    if (!manual.trim()) {
      return;
    }
    setManualLocation(manual);
    router.back();
  };

  return (
    <ThemedView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View
          style={[
            styles.card,
            { backgroundColor: theme.backgroundElement, borderColor: theme.border },
          ]}>
          <ThemedText type="small" themeColor="textSecondary">
            Delivering to
          </ThemedText>
          <ThemedText type="smallBold" style={styles.currentLabel}>
            📍 {location ? location.label : detecting ? 'Detecting…' : 'Not set yet'}
          </ThemedText>
          {location ? (
            <ThemedText type="small" themeColor="textSecondary">
              {SOURCE_LABELS[location.source]}
            </ThemedText>
          ) : null}
        </View>

        {error ? (
          <ThemedText type="small" style={{ color: '#C92A2A' }}>
            {error}
          </ThemedText>
        ) : null}

        <View style={styles.actions}>
          <Pressable
            onPress={detectViaGps}
            style={[styles.primaryButton, { backgroundColor: theme.tint }]}>
            {detecting === 'gps' ? (
              <ActivityIndicator color="#ffffff" size="small" />
            ) : (
              <Ionicons name="locate" size={18} color="#ffffff" />
            )}
            <ThemedText type="smallBold" style={styles.primaryLabel}>
              Use my current location (GPS)
            </ThemedText>
          </Pressable>

          <Pressable
            onPress={detectViaIp}
            style={[styles.secondaryButton, { backgroundColor: theme.tintSoft }]}>
            {detecting === 'ip' ? (
              <ActivityIndicator color={theme.tint} size="small" />
            ) : (
              <Ionicons name="globe-outline" size={18} color={theme.tint} />
            )}
            <ThemedText type="smallBold" themeColor="tint">
              Detect from my IP address
            </ThemedText>
          </Pressable>
        </View>

        <View style={styles.manualBlock}>
          <ThemedText type="smallBold" style={styles.manualTitle}>
            Or enter it yourself
          </ThemedText>
          <TextInput
            value={manual}
            onChangeText={setManual}
            onSubmitEditing={saveManual}
            placeholder="e.g. Peckham, London"
            placeholderTextColor={theme.textSecondary}
            autoCorrect={false}
            returnKeyType="done"
            style={[
              styles.input,
              {
                backgroundColor: theme.backgroundElement,
                borderColor: theme.border,
                color: theme.text,
              },
            ]}
          />
          <Pressable
            disabled={!manual.trim()}
            onPress={saveManual}
            style={[
              styles.secondaryButton,
              { backgroundColor: theme.tintSoft, opacity: manual.trim() ? 1 : 0.5 },
            ]}>
            <Ionicons name="checkmark" size={18} color={theme.tint} />
            <ThemedText type="smallBold" themeColor="tint">
              Save this location
            </ThemedText>
          </Pressable>
        </View>

        <ThemedText type="small" themeColor="textSecondary">
          GPS gives the most accurate results and is only used while the app is open. IP detection
          is approximate — it can be off by a whole city, especially on VPNs or mobile data.
        </ThemedText>
      </ScrollView>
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
  },
  card: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: Spacing.three,
    gap: Spacing.half,
  },
  currentLabel: {
    fontSize: 17,
  },
  actions: {
    gap: Spacing.two,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    borderRadius: 12,
    paddingVertical: Spacing.three,
  },
  primaryLabel: {
    color: '#ffffff',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    borderRadius: 12,
    paddingVertical: Spacing.three,
  },
  manualBlock: {
    gap: Spacing.two,
  },
  manualTitle: {
    fontSize: 15,
  },
  input: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    fontSize: 15,
  },
});
