import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import 'react-native-reanimated';

import '../global.css';
import { Colors } from '@/constants/Colors';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

const MINIMUM_SPLASH_MS = 2000;

export default function RootLayout() {
  const [loaded, error] = useFonts({
    ...FontAwesome.font,
  });
  const [splashReady, setSplashReady] = useState(false);

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (!loaded) return;

    const splashStart = Date.now();
    const elapsed = Date.now() - splashStart;
    const remaining = Math.max(0, MINIMUM_SPLASH_MS - elapsed);

    const timer = setTimeout(() => {
      SplashScreen.hideAsync();
      setSplashReady(true);
    }, remaining);

    return () => clearTimeout(timer);
  }, [loaded]);

  if (!loaded || !splashReady) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <StatusBar
        style="light"
        backgroundColor={Colors.primaryDark}
        translucent={false}
      />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="servicio/[slug]" />
        <Stack.Screen name="servicio/solicitud" />
        <Stack.Screen name="+not-found" />
      </Stack>
    </SafeAreaProvider>
  );
}
