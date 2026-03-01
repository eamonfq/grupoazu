export const Colors = {
  primary: '#2056A6',
  primaryDark: '#163D7A',
  primaryLight: '#3A7BD5',
  secondary: '#F7A800',
  background: '#F5F7FA',
  surface: '#FFFFFF',
  textPrimary: '#0D1B2A',
  textSecondary: '#6B7280',
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
} as const;

export const ServiceColors = {
  seguros: '#2056A6',
  envios: '#E67E22',
  tienda: '#27AE60',
  repuestos: '#8E44AD',
  taxes: '#2C3E50',
  'courier-plus-cargo': '#0891B2',
  azutech: '#0EA5E9',
} as const;

export type ColorKey = keyof typeof Colors;
export type ServiceColorKey = keyof typeof ServiceColors;
