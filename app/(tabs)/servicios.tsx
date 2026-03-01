import { useState, useCallback } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Colors } from '@/constants/Colors';
import { services, type Service } from '@/constants/services';
import { Radii, Spacing, Shadows, FontSizes, AnimationPresets } from '@/constants/Theme';
import { PressableScale } from '@/components/PressableScale';
import { SkeletonServiceList } from '@/components/Skeleton';
import { useHaptics } from '@/hooks/useHaptics';

export default function ServiciosScreen() {
  const router = useRouter();
  const haptics = useHaptics();
  const [isLoading, setIsLoading] = useState(true);

  useState(() => {
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  });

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

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      <ScrollView
        contentContainerStyle={{ padding: Spacing.lg }}
        showsVerticalScrollIndicator={false}
      >
        <Text
          style={{
            fontSize: FontSizes.title,
            fontWeight: '700',
            color: Colors.primaryDark,
            marginBottom: Spacing.lg,
          }}
        >
          Nuestros Servicios
        </Text>

        {isLoading ? (
          <SkeletonServiceList />
        ) : services.length === 0 ? (
          <View
            style={{ alignItems: 'center', paddingVertical: 40 }}
            accessibilityLabel="No hay servicios disponibles"
          >
            <MaterialCommunityIcons
              name="briefcase-off-outline"
              size={48}
              color={Colors.textSecondary}
            />
            <Text
              style={{
                fontSize: FontSizes.lg,
                color: Colors.textSecondary,
                marginTop: Spacing.md,
              }}
            >
              No hay servicios disponibles
            </Text>
          </View>
        ) : (
          <View style={{ gap: Spacing.md }}>
            {services.map((service, index) => (
              <Animated.View
                key={service.id}
                entering={FadeInDown.delay(index * AnimationPresets.cardDelay).springify()}
              >
                <PressableScale
                  onPress={() => handlePress(service)}
                  haptic="light"
                  style={{
                    backgroundColor: Colors.surface,
                    borderRadius: Radii.md,
                    padding: Spacing.xl,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: Spacing.lg,
                    ...Shadows.card,
                  }}
                  accessibilityLabel={`${service.name}: ${service.shortDescription}`}
                  accessibilityRole="button"
                >
                  <View
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: Radii.md,
                      backgroundColor: service.color + '15',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <MaterialCommunityIcons
                      name={service.icon as any}
                      size={22}
                      color={service.color}
                    />
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        fontSize: FontSizes.xl,
                        fontWeight: '600',
                        color: Colors.textPrimary,
                      }}
                    >
                      {service.name}
                    </Text>
                    <Text
                      numberOfLines={1}
                      style={{
                        fontSize: FontSizes.sm,
                        color: Colors.textSecondary,
                        marginTop: 2,
                      }}
                    >
                      {service.shortDescription}
                    </Text>
                  </View>

                  <MaterialCommunityIcons
                    name={service.type === 'external' ? 'open-in-new' : 'chevron-right'}
                    size={20}
                    color={Colors.textSecondary}
                  />
                </PressableScale>
              </Animated.View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
