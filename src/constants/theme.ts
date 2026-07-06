/**
 * GlobalBite design tokens — colors are defined for light and dark mode.
 */

import '@/global.css';

import { Platform } from 'react-native';

/** Brand palette shared by both color schemes. */
export const Brand = {
  primary: '#E8590C',
  primarySoft: '#FFF0E6',
  accent: '#2B8A3E',
  star: '#F5A623',
} as const;

export const Colors = {
  light: {
    text: '#1A1A1A',
    background: '#ffffff',
    backgroundElement: '#F6F5F2',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
    tint: Brand.primary,
    tintSoft: Brand.primarySoft,
    border: '#ECEBE8',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#1C1C1E',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
    tint: '#FF7A33',
    tintSoft: '#33210F',
    border: '#2A2A2C',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const MaxContentWidth = 800;
