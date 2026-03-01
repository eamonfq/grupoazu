import { Platform } from 'react-native';

export const Radii = {
  sm: 8,
  md: 12,
  lg: 14,
  xl: 16,
  pill: 9999,
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const FontSizes = {
  xs: 12,
  sm: 13,
  md: 14,
  lg: 15,
  xl: 17,
  xxl: 20,
  title: 22,
  hero: 28,
} as const;

export const Shadows = {
  card: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
    },
    android: {
      elevation: 3,
    },
    default: {},
  }) as Record<string, any>,
  elevated: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 12,
    },
    android: {
      elevation: 4,
    },
    default: {},
  }) as Record<string, any>,
} as const;

export const AnimationPresets = {
  pressScale: 0.97,
  cardDelay: 80,
  springConfig: { damping: 20, stiffness: 200 },
} as const;
