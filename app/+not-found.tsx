import { Link, Stack } from 'expo-router';
import { View, Text } from 'react-native';
import { Colors } from '@/constants/Colors';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'No encontrado' }} />
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
          backgroundColor: Colors.background,
        }}
      >
        <Text style={{ fontSize: 20, fontWeight: 'bold', color: Colors.textPrimary }}>
          Esta pantalla no existe.
        </Text>
        <Link href="/" style={{ marginTop: 15, paddingVertical: 15 }}>
          <Text style={{ fontSize: 14, color: Colors.primary }}>Ir al inicio</Text>
        </Link>
      </View>
    </>
  );
}
