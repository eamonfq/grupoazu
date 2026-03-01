import { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Pressable,
  Linking,
  Image,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { Colors } from '@/constants/Colors';
import { services, type Service } from '@/constants/services';
import { Radii, Spacing, Shadows, FontSizes, AnimationPresets } from '@/constants/Theme';
import { PressableScale } from '@/components/PressableScale';
import { SkeletonServiceGrid } from '@/components/Skeleton';
import { useHaptics } from '@/hooks/useHaptics';

const WHATSAPP_URL = 'https://wa.me/1XXXXXXXXXX';

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();
  const haptics = useHaptics();

  // Simulate initial load
  useState(() => {
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  });

  const filtered = search.trim()
    ? services.filter(
        (s) =>
          s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.shortDescription.toLowerCase().includes(search.toLowerCase()),
      )
    : services;

  const handlePress = useCallback(
    async (service: Service) => {
      haptics.light();
      if (service.type === 'external' && service.externalUrl) {
        await WebBrowser.openBrowserAsync(service.externalUrl);
      } else {
        router.push(`/servicio/${service.slug}` as any);
      }
    },
    [router, haptics],
  );

  const handleWhatsApp = useCallback(async () => {
    haptics.medium();
    await Linking.openURL(WHATSAPP_URL);
  }, [haptics]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: Spacing.xxxl }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[Colors.primary]}
            tintColor={Colors.primary}
          />
        }
      >
        {/* HERO HEADER */}
        <LinearGradient
          colors={[Colors.primaryDark, Colors.primary, Colors.primaryLight]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            paddingTop: 48,
            paddingBottom: 48,
            paddingHorizontal: Spacing.xxl,
            alignItems: 'center',
            borderBottomLeftRadius: Spacing.xxl,
            borderBottomRightRadius: Spacing.xxl,
          }}
        >
          <Animated.View entering={FadeIn.duration(600)}>
            <Image
              source={require('@/assets/images/logo.png')}
              style={{ width: 160, height: 100 }}
              resizeMode="contain"
              tintColor="#FFFFFF"
            />
          </Animated.View>
          <Text
            style={{
              fontSize: FontSizes.lg,
              color: 'rgba(255,255,255,0.85)',
              lineHeight: 22,
              textAlign: 'center',
              marginTop: Spacing.md,
              maxWidth: 280,
            }}
          >
            Todos los servicios que necesitas, en un solo lugar
          </Text>
        </LinearGradient>

        {/* SEARCH BAR */}
        <View style={{ paddingHorizontal: Spacing.xl, marginTop: -25 }}>
          <View
            style={{
              backgroundColor: Colors.surface,
              borderRadius: Radii.lg,
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: Spacing.lg,
              height: 52,
              ...Shadows.elevated,
            }}
          >
            <MaterialCommunityIcons
              name="magnify"
              size={22}
              color={Colors.textSecondary}
            />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="¿Qué servicio necesitas?"
              placeholderTextColor={Colors.textSecondary}
              style={{
                flex: 1,
                marginLeft: Spacing.md,
                fontSize: FontSizes.lg,
                color: Colors.textPrimary,
              }}
              accessibilityLabel="Buscar servicios"
            />
            {search.length > 0 && (
              <Pressable
                onPress={() => setSearch('')}
                accessibilityLabel="Limpiar búsqueda"
                accessibilityRole="button"
              >
                <MaterialCommunityIcons
                  name="close-circle"
                  size={20}
                  color={Colors.textSecondary}
                />
              </Pressable>
            )}
          </View>
        </View>

        {/* SERVICES GRID */}
        <View style={{ paddingHorizontal: Spacing.xl, marginTop: 28 }}>
          <Text
            style={{
              fontSize: FontSizes.xxl,
              fontWeight: '700',
              color: Colors.textPrimary,
              marginBottom: Spacing.lg,
            }}
          >
            Nuestros Servicios
          </Text>

          {isLoading ? (
            <SkeletonServiceGrid />
          ) : (
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
              }}
            >
              {filtered.map((service, index) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  index={index}
                  onPress={() => handlePress(service)}
                />
              ))}
            </View>
          )}

          {!isLoading && filtered.length === 0 && (
            <View
              style={{
                alignItems: 'center',
                paddingVertical: 40,
              }}
              accessibilityLabel="No se encontraron servicios"
            >
              <MaterialCommunityIcons
                name="magnify-close"
                size={48}
                color={Colors.textSecondary}
              />
              <Text
                style={{
                  fontSize: FontSizes.xl,
                  fontWeight: '600',
                  color: Colors.textPrimary,
                  marginTop: Spacing.md,
                }}
              >
                Sin resultados
              </Text>
              <Text
                style={{
                  fontSize: FontSizes.md,
                  color: Colors.textSecondary,
                  marginTop: Spacing.xs,
                }}
              >
                Intenta con otro término
              </Text>
            </View>
          )}
        </View>

        {/* WHATSAPP BANNER */}
        <View style={{ paddingHorizontal: Spacing.xl, marginTop: Spacing.xxxl }}>
          <View
            style={{
              backgroundColor: Colors.primaryLight + '15',
              borderRadius: Radii.xl,
              padding: Spacing.xxl,
              alignItems: 'center',
              borderWidth: 1,
              borderColor: Colors.primaryLight + '30',
            }}
          >
            <MaterialCommunityIcons
              name="help-circle-outline"
              size={32}
              color={Colors.primary}
            />
            <Text
              style={{
                fontSize: FontSizes.xl,
                fontWeight: '700',
                color: Colors.textPrimary,
                marginTop: Spacing.sm,
              }}
            >
              ¿Necesitas ayuda?
            </Text>
            <Text
              style={{
                fontSize: FontSizes.md,
                color: Colors.textSecondary,
                marginTop: Spacing.xs,
                textAlign: 'center',
              }}
            >
              Estamos listos para atenderte
            </Text>
            <PressableScale
              onPress={handleWhatsApp}
              haptic="medium"
              style={{
                backgroundColor: Colors.success,
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: Spacing.xxl,
                paddingVertical: 14,
                borderRadius: Radii.md,
                marginTop: Spacing.lg,
                gap: Spacing.sm,
              }}
              accessibilityLabel="Escríbenos por WhatsApp"
              accessibilityRole="button"
            >
              <MaterialCommunityIcons name="whatsapp" size={22} color="#FFFFFF" />
              <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: FontSizes.lg }}>
                Escríbenos por WhatsApp
              </Text>
            </PressableScale>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

/* ─── SERVICE CARD ─── */

function ServiceCard({
  service,
  index,
  onPress,
}: {
  service: Service;
  index: number;
  onPress: () => void;
}) {
  return (
    <Animated.View
      entering={FadeInDown.delay(index * AnimationPresets.cardDelay).springify()}
      style={{ width: '48%', marginBottom: Spacing.md }}
    >
      <PressableScale
        onPress={onPress}
        haptic="light"
        style={{
          backgroundColor: Colors.surface,
          borderRadius: Radii.lg,
          padding: Spacing.lg,
          borderLeftWidth: 4,
          borderLeftColor: service.color,
          ...Shadows.card,
          minHeight: 140,
        }}
        accessibilityLabel={`${service.name}: ${service.shortDescription}`}
        accessibilityRole="button"
      >
        {service.type === 'external' && (
          <View style={{ position: 'absolute', top: 10, right: 10 }}>
            <MaterialCommunityIcons
              name="open-in-new"
              size={14}
              color={Colors.textSecondary}
            />
          </View>
        )}

        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: service.color + '18',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: Spacing.md,
          }}
        >
          <MaterialCommunityIcons
            name={service.icon as any}
            size={24}
            color={service.color}
          />
        </View>

        <Text
          style={{
            fontSize: FontSizes.lg,
            fontWeight: '700',
            color: Colors.textPrimary,
            marginBottom: Spacing.xs,
          }}
        >
          {service.name}
        </Text>

        <Text
          numberOfLines={2}
          style={{
            fontSize: FontSizes.xs,
            color: Colors.textSecondary,
            lineHeight: 16,
          }}
        >
          {service.shortDescription}
        </Text>
      </PressableScale>
    </Animated.View>
  );
}
