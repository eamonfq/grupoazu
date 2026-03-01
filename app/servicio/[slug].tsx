import { useCallback, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Linking,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, {
  FadeInDown,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  interpolate,
  Easing,
} from 'react-native-reanimated';
import { Colors } from '@/constants/Colors';
import { getServiceBySlug, type SubService } from '@/constants/services';
import { Radii, Spacing, Shadows, FontSizes, AnimationPresets } from '@/constants/Theme';
import { PressableScale } from '@/components/PressableScale';
import { useHaptics } from '@/hooks/useHaptics';

const PHONE_NUMBER = 'tel:+1XXXXXXXXXX';
const WHATSAPP_URL = 'https://wa.me/1XXXXXXXXXX';
const EMAIL_ADDRESS = 'mailto:info@azugroup.com';

function darkenColor(hex: string, amount: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.max(0, (num >> 16) - amount);
  const g = Math.max(0, ((num >> 8) & 0x00ff) - amount);
  const b = Math.max(0, (num & 0x0000ff) - amount);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

export default function ServiceDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const router = useRouter();
  const haptics = useHaptics();
  const service = getServiceBySlug(slug ?? '');
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  if (!service) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.background,
          alignItems: 'center',
          justifyContent: 'center',
          padding: Spacing.xxxl,
        }}
        accessibilityLabel="Servicio no encontrado"
      >
        <MaterialCommunityIcons
          name="alert-circle-outline"
          size={64}
          color={Colors.textSecondary}
        />
        <Text
          style={{
            fontSize: FontSizes.xxl,
            fontWeight: '700',
            color: Colors.textPrimary,
            marginTop: Spacing.lg,
          }}
        >
          Servicio no encontrado
        </Text>
        <Text
          style={{
            fontSize: FontSizes.lg,
            color: Colors.textSecondary,
            marginTop: Spacing.sm,
            textAlign: 'center',
          }}
        >
          El servicio que buscas no existe o no está disponible.
        </Text>
        <PressableScale
          onPress={() => router.replace('/')}
          haptic="light"
          style={{
            backgroundColor: Colors.primary,
            paddingHorizontal: 28,
            paddingVertical: 14,
            borderRadius: Radii.md,
            marginTop: Spacing.xxl,
          }}
          accessibilityLabel="Volver al inicio"
          accessibilityRole="button"
        >
          <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: FontSizes.lg }}>
            Volver al inicio
          </Text>
        </PressableScale>
      </View>
    );
  }

  const gradientDark = darkenColor(service.color, 40);

  const handleToggle = useCallback(
    (id: string) => {
      haptics.light();
      setOpenAccordion((prev) => (prev === id ? null : id));
    },
    [haptics],
  );

  const handleSolicitar = useCallback(
    (subServiceName: string) => {
      haptics.medium();
      router.push({
        pathname: '/servicio/solicitud' as any,
        params: {
          serviceName: service.name,
          subServiceName,
          serviceColor: service.color,
        },
      });
    },
    [router, service, haptics],
  );

  const handleCall = useCallback(() => {
    Linking.openURL(PHONE_NUMBER);
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* HEADER */}
        <LinearGradient
          colors={[gradientDark, service.color]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            paddingTop: Platform.OS === 'ios' ? 56 : 44,
            paddingBottom: Spacing.xxxl,
            paddingHorizontal: Spacing.xxl,
            borderBottomLeftRadius: 28,
            borderBottomRightRadius: 28,
          }}
        >
          {/* Back button */}
          <PressableScale
            onPress={() => router.back()}
            haptic="light"
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(255,255,255,0.15)',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: Spacing.xl,
            }}
            accessibilityLabel="Volver atrás"
            accessibilityRole="button"
          >
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
          </PressableScale>

          {/* Icon */}
          <View style={{ alignItems: 'center', marginBottom: Spacing.lg }}>
            <View
              style={{
                width: 80,
                height: 80,
                borderRadius: 40,
                backgroundColor: 'rgba(255,255,255,0.15)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <MaterialCommunityIcons
                name={service.icon as any}
                size={48}
                color="#FFFFFF"
              />
            </View>
          </View>

          {/* Title */}
          <Text
            style={{
              fontSize: FontSizes.hero,
              fontWeight: '800',
              color: '#FFFFFF',
              textAlign: 'center',
              marginBottom: Spacing.sm,
            }}
          >
            {service.name}
          </Text>
          <Text
            style={{
              fontSize: FontSizes.lg,
              color: 'rgba(255,255,255,0.85)',
              textAlign: 'center',
              lineHeight: 22,
              paddingHorizontal: Spacing.sm,
            }}
          >
            {service.longDescription}
          </Text>
        </LinearGradient>

        {/* SUB-SERVICES */}
        {service.subServices && service.subServices.length > 0 && (
          <View style={{ paddingHorizontal: Spacing.xl, marginTop: 28 }}>
            <Text
              style={{
                fontSize: FontSizes.xxl,
                fontWeight: '700',
                color: Colors.textPrimary,
                marginBottom: Spacing.lg,
              }}
            >
              Servicios disponibles
            </Text>

            {service.subServices.map((sub, index) => (
              <Animated.View
                key={sub.id}
                entering={FadeInDown.delay(index * AnimationPresets.cardDelay).springify()}
              >
                <AccordionItem
                  subService={sub}
                  serviceColor={service.color}
                  isOpen={openAccordion === sub.id}
                  onToggle={() => handleToggle(sub.id)}
                  onSolicitar={() => handleSolicitar(sub.name)}
                  onCall={handleCall}
                />
              </Animated.View>
            ))}
          </View>
        )}

        {/* CONTACT SECTION */}
        <View style={{ paddingHorizontal: Spacing.xl, marginTop: Spacing.xxxl }}>
          <View
            style={{
              backgroundColor: Colors.surface,
              borderRadius: Radii.xl,
              padding: Spacing.xxl,
              ...Shadows.card,
            }}
          >
            <Text
              style={{
                fontSize: FontSizes.xl,
                fontWeight: '700',
                color: Colors.textPrimary,
                marginBottom: Spacing.xs,
              }}
            >
              Contacto rápido
            </Text>
            <Text
              style={{
                fontSize: FontSizes.sm,
                color: Colors.textSecondary,
                marginBottom: Spacing.xl,
              }}
            >
              Comunícate con nosotros por el medio que prefieras
            </Text>

            <View style={{ flexDirection: 'row', gap: 10 }}>
              <ContactButton
                icon="whatsapp"
                label="WhatsApp"
                color={Colors.success}
                onPress={() => Linking.openURL(WHATSAPP_URL)}
              />
              <ContactButton
                icon="phone"
                label="Llamar"
                color={Colors.primary}
                onPress={handleCall}
              />
              <ContactButton
                icon="email-outline"
                label="Email"
                color={Colors.textSecondary}
                onPress={() => Linking.openURL(EMAIL_ADDRESS)}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

/* ─── ACCORDION ITEM ─── */

function AccordionItem({
  subService,
  serviceColor,
  isOpen,
  onToggle,
  onSolicitar,
  onCall,
}: {
  subService: SubService;
  serviceColor: string;
  isOpen: boolean;
  onToggle: () => void;
  onSolicitar: () => void;
  onCall: () => void;
}) {
  const progress = useSharedValue(isOpen ? 1 : 0);
  const contentHeight = useSharedValue(isOpen ? 1 : 0);

  if (isOpen && progress.value === 0) {
    progress.value = withSpring(1, AnimationPresets.springConfig);
    contentHeight.value = withTiming(1, { duration: 300, easing: Easing.out(Easing.cubic) });
  } else if (!isOpen && progress.value === 1) {
    progress.value = withSpring(0, AnimationPresets.springConfig);
    contentHeight.value = withTiming(0, { duration: 250, easing: Easing.in(Easing.cubic) });
  }

  const arrowStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${interpolate(progress.value, [0, 1], [0, 180])}deg` }],
  }));

  const bodyStyle = useAnimatedStyle(() => ({
    opacity: contentHeight.value,
    maxHeight: interpolate(contentHeight.value, [0, 1], [0, 800]),
    overflow: 'hidden' as const,
  }));

  return (
    <View
      style={{
        backgroundColor: Colors.surface,
        borderRadius: Radii.lg,
        marginBottom: Spacing.md,
        ...Shadows.card,
        borderLeftWidth: isOpen ? 4 : 0,
        borderLeftColor: serviceColor,
      }}
    >
      {/* Header */}
      <Pressable
        onPress={onToggle}
        accessibilityLabel={`${subService.name}, ${isOpen ? 'contraer' : 'expandir'}`}
        accessibilityRole="button"
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          padding: Spacing.lg,
          gap: 14,
        }}
      >
        <View
          style={{
            width: 42,
            height: 42,
            borderRadius: Radii.md,
            backgroundColor: serviceColor + '15',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <MaterialCommunityIcons
            name={subService.icon as any}
            size={22}
            color={serviceColor}
          />
        </View>
        <Text
          style={{
            flex: 1,
            fontSize: FontSizes.lg,
            fontWeight: '600',
            color: Colors.textPrimary,
          }}
        >
          {subService.name}
        </Text>
        <Animated.View style={arrowStyle}>
          <MaterialCommunityIcons
            name="chevron-down"
            size={24}
            color={Colors.textSecondary}
          />
        </Animated.View>
      </Pressable>

      {/* Body */}
      <Animated.View style={bodyStyle}>
        <View style={{ paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl }}>
          <Text
            style={{
              fontSize: FontSizes.md,
              color: Colors.textSecondary,
              lineHeight: 20,
              marginBottom: 18,
            }}
          >
            {subService.description}
          </Text>

          <Text
            style={{
              fontSize: FontSizes.md,
              fontWeight: '700',
              color: Colors.textPrimary,
              marginBottom: 10,
            }}
          >
            Beneficios
          </Text>
          {subService.benefits.map((benefit, i) => (
            <Animated.View
              key={i}
              entering={isOpen ? FadeInDown.delay(i * 60).springify() : undefined}
              style={{
                flexDirection: 'row',
                alignItems: 'flex-start',
                marginBottom: Spacing.sm,
                gap: 10,
              }}
            >
              <MaterialCommunityIcons
                name="check-circle"
                size={18}
                color={Colors.success}
                style={{ marginTop: 1 }}
              />
              <Text
                style={{
                  flex: 1,
                  fontSize: FontSizes.sm,
                  color: Colors.textPrimary,
                  lineHeight: 19,
                }}
              >
                {benefit}
              </Text>
            </Animated.View>
          ))}

          {subService.requirements && subService.requirements.length > 0 && (
            <>
              <Text
                style={{
                  fontSize: FontSizes.md,
                  fontWeight: '700',
                  color: Colors.textPrimary,
                  marginTop: 14,
                  marginBottom: 10,
                }}
              >
                Requisitos
              </Text>
              {subService.requirements.map((req, i) => (
                <Animated.View
                  key={i}
                  entering={
                    isOpen
                      ? FadeInDown.delay(
                          (subService.benefits.length + i) * 60,
                        ).springify()
                      : undefined
                  }
                  style={{
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    marginBottom: Spacing.sm,
                    gap: 10,
                  }}
                >
                  <MaterialCommunityIcons
                    name="file-document-outline"
                    size={18}
                    color={serviceColor}
                    style={{ marginTop: 1 }}
                  />
                  <Text
                    style={{
                      flex: 1,
                      fontSize: FontSizes.sm,
                      color: Colors.textPrimary,
                      lineHeight: 19,
                    }}
                  >
                    {req}
                  </Text>
                </Animated.View>
              ))}
            </>
          )}

          {/* Action Buttons */}
          <PressableScale
            onPress={onSolicitar}
            haptic="medium"
            style={{
              backgroundColor: serviceColor,
              borderRadius: Radii.md,
              paddingVertical: 14,
              alignItems: 'center',
              marginTop: 18,
            }}
            accessibilityLabel={`Solicitar información sobre ${subService.name}`}
            accessibilityRole="button"
          >
            <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: FontSizes.lg }}>
              Solicitar Información
            </Text>
          </PressableScale>

          <PressableScale
            onPress={onCall}
            haptic="light"
            style={{
              borderWidth: 1.5,
              borderColor: serviceColor,
              borderRadius: Radii.md,
              paddingVertical: 14,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: 10,
              gap: Spacing.sm,
            }}
            accessibilityLabel="Llamar ahora"
            accessibilityRole="button"
          >
            <MaterialCommunityIcons name="phone" size={18} color={serviceColor} />
            <Text style={{ color: serviceColor, fontWeight: '700', fontSize: FontSizes.lg }}>
              Llamar ahora
            </Text>
          </PressableScale>
        </View>
      </Animated.View>
    </View>
  );
}

/* ─── CONTACT BUTTON ─── */

function ContactButton({
  icon,
  label,
  color,
  onPress,
}: {
  icon: string;
  label: string;
  color: string;
  onPress: () => void;
}) {
  return (
    <PressableScale
      onPress={onPress}
      haptic="light"
      style={{
        flex: 1,
        backgroundColor: color + '12',
        borderRadius: Radii.md,
        paddingVertical: 14,
        alignItems: 'center',
        gap: 6,
      }}
      accessibilityLabel={`Contactar por ${label}`}
      accessibilityRole="button"
    >
      <MaterialCommunityIcons name={icon as any} size={22} color={color} />
      <Text style={{ fontSize: FontSizes.xs, fontWeight: '600', color }}>
        {label}
      </Text>
    </PressableScale>
  );
}
