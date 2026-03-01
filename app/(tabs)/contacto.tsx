import { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  Linking,
  Image,
  KeyboardAvoidingView,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as MailComposer from 'expo-mail-composer';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Animated, { FadeIn, FadeInDown, FadeInRight } from 'react-native-reanimated';
import { Colors } from '@/constants/Colors';
import { Radii, Spacing, Shadows, FontSizes } from '@/constants/Theme';
import { PressableScale } from '@/components/PressableScale';
import { FormInput } from '@/components/FormInput';
import { ResultModal } from '@/components/ResultModal';
import { useHaptics } from '@/hooks/useHaptics';

/* ─── CONSTANTS ─── */

const PHONE_NUMBER = '+1XXXXXXXXXX';
const WHATSAPP_URL = 'https://wa.me/1XXXXXXXXXX';
const EMAIL_ADDRESS = 'info@azugroup.com';
const ADDRESS = 'Tu dirección aquí';
const MAPS_URL = 'https://maps.google.com/?q=Tu+direccion+aqui';
const INSTAGRAM_URL = 'https://instagram.com/azugroup';
const FACEBOOK_URL = 'https://facebook.com/azugroup';
const TIKTOK_URL = 'https://tiktok.com/@azugroup';

const ASUNTO_OPTIONS = [
  'Consulta general',
  'Seguros',
  'Envíos',
  'Tienda',
  'Repuestos',
  'Taxes',
  'Courier Plus Cargo',
  'AzuTech',
  'Otro',
] as const;

/* ─── SCHEMA ─── */

const contactSchema = z.object({
  nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
  email: z.string().email('Ingresa un email válido'),
  asunto: z.string().min(1, 'Selecciona un asunto'),
  mensaje: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres').max(500),
});

type ContactForm = z.infer<typeof contactSchema>;

/* ─── SCREEN ─── */

export default function ContactoScreen() {
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<'success' | 'error' | null>(null);
  const [showAsuntoDropdown, setShowAsuntoDropdown] = useState(false);
  const haptics = useHaptics();

  const emailRef = useRef<TextInput>(null);
  const mensajeRef = useRef<TextInput>(null);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
    defaultValues: { nombre: '', email: '', asunto: '', mensaje: '' },
  });

  const mensajeValue = watch('mensaje') ?? '';
  const asuntoValue = watch('asunto');

  const onSubmit = async (data: ContactForm) => {
    setSending(true);
    try {
      const body = [
        `Nombre: ${data.nombre}`,
        `Email: ${data.email}`,
        `Asunto: ${data.asunto}`,
        '',
        `Mensaje:`,
        data.mensaje,
      ].join('\n');

      const isAvailable = await MailComposer.isAvailableAsync();
      if (isAvailable) {
        await MailComposer.composeAsync({
          recipients: [EMAIL_ADDRESS],
          subject: `Contacto AzuGroup: ${data.asunto} - ${data.nombre}`,
          body,
        });
      }

      haptics.success();
      setResult('success');
    } catch {
      setResult('error');
    } finally {
      setSending(false);
    }
  };

  const handleSuccessClose = () => {
    setResult(null);
    reset();
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* ─── HEADER ─── */}
          <LinearGradient
            colors={[Colors.primaryDark, Colors.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              paddingTop: 40,
              paddingBottom: Spacing.xxxl,
              paddingHorizontal: Spacing.xxl,
              alignItems: 'center',
              borderBottomLeftRadius: Spacing.xxl,
              borderBottomRightRadius: Spacing.xxl,
            }}
          >
            <Image
              source={require('@/assets/images/logo.png')}
              style={{ width: 80, height: 50, marginBottom: Spacing.md }}
              resizeMode="contain"
              tintColor="rgba(255,255,255,0.25)"
            />
            <Text
              style={{
                fontSize: FontSizes.hero,
                fontWeight: '800',
                color: '#FFFFFF',
                marginBottom: 6,
              }}
            >
              Contáctanos
            </Text>
            <Text style={{ fontSize: FontSizes.lg, color: 'rgba(255,255,255,0.8)', lineHeight: 22 }}>
              Estamos aquí para ayudarte
            </Text>
          </LinearGradient>

          {/* ─── QUICK ACTIONS ─── */}
          <View style={{ marginTop: -20, paddingHorizontal: Spacing.xl }}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: Spacing.md }}
            >
              <QuickAction
                icon="phone"
                label="Llamar"
                color={Colors.primary}
                onPress={() => Linking.openURL(`tel:${PHONE_NUMBER}`)}
                index={0}
              />
              <QuickAction
                icon="whatsapp"
                label="WhatsApp"
                color={Colors.success}
                onPress={() => Linking.openURL(WHATSAPP_URL)}
                index={1}
              />
              <QuickAction
                icon="email-outline"
                label="Email"
                color={Colors.secondary}
                onPress={() => Linking.openURL(`mailto:${EMAIL_ADDRESS}`)}
                index={2}
              />
            </ScrollView>
          </View>

          {/* ─── CONTACT INFO ─── */}
          <View style={{ paddingHorizontal: Spacing.xl, marginTop: 28 }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: '700',
                color: Colors.textPrimary,
                marginBottom: 14,
              }}
            >
              Información de Contacto
            </Text>

            <View
              style={{
                backgroundColor: Colors.surface,
                borderRadius: Radii.xl,
                ...Shadows.card,
                overflow: 'hidden',
              }}
            >
              <InfoRow
                icon="map-marker-outline"
                label="Dirección"
                value={ADDRESS}
                onPress={() => Linking.openURL(MAPS_URL)}
                index={0}
              />
              <Divider />
              <InfoRow
                icon="phone-outline"
                label="Teléfono"
                value={PHONE_NUMBER}
                onPress={() => Linking.openURL(`tel:${PHONE_NUMBER}`)}
                index={1}
              />
              <Divider />
              <InfoRow
                icon="email-outline"
                label="Email"
                value={EMAIL_ADDRESS}
                onPress={() => Linking.openURL(`mailto:${EMAIL_ADDRESS}`)}
                index={2}
              />
              <Divider />
              <InfoRow
                icon="clock-outline"
                label="Horario"
                value={'Lun - Vie: 9AM - 6PM\nSáb: 9AM - 2PM'}
                index={3}
              />
            </View>
          </View>

          {/* ─── SOCIAL MEDIA ─── */}
          <View style={{ paddingHorizontal: Spacing.xl, marginTop: 28 }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: '700',
                color: Colors.textPrimary,
                marginBottom: 14,
              }}
            >
              Síguenos
            </Text>
            <View style={{ flexDirection: 'row', gap: Spacing.lg }}>
              <SocialButton
                icon="instagram"
                label="Instagram"
                color="#E1306C"
                onPress={() => Linking.openURL(INSTAGRAM_URL)}
                index={0}
              />
              <SocialButton
                icon="facebook"
                label="Facebook"
                color="#1877F2"
                onPress={() => Linking.openURL(FACEBOOK_URL)}
                index={1}
              />
              <SocialButton
                icon="music-note"
                label="TikTok"
                color="#000000"
                onPress={() => Linking.openURL(TIKTOK_URL)}
                index={2}
              />
            </View>
          </View>

          {/* ─── CONTACT FORM ─── */}
          <View style={{ paddingHorizontal: Spacing.xl, marginTop: Spacing.xxxl }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: '700',
                color: Colors.textPrimary,
                marginBottom: 14,
              }}
            >
              Envíanos un mensaje
            </Text>

            <View
              style={{
                backgroundColor: Colors.surface,
                borderRadius: Radii.xl,
                padding: Spacing.xl,
                ...Shadows.card,
              }}
            >
              {/* Nombre */}
              <Controller
                control={control}
                name="nombre"
                render={({ field: { onChange, onBlur, value } }) => (
                  <FormInput
                    label="Nombre"
                    placeholder="Tu nombre completo"
                    icon="account-outline"
                    error={errors.nombre?.message}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    returnKeyType="next"
                    onSubmitEditing={() => emailRef.current?.focus()}
                  />
                )}
              />

              {/* Email */}
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <FormInput
                    ref={emailRef}
                    label="Email"
                    placeholder="correo@ejemplo.com"
                    icon="email-outline"
                    error={errors.email?.message}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    returnKeyType="next"
                    onSubmitEditing={() => mensajeRef.current?.focus()}
                  />
                )}
              />

              {/* Asunto (Dropdown) */}
              <Animated.View
                entering={FadeInDown.delay(2 * 70).springify()}
                style={{ marginBottom: Spacing.lg }}
              >
                <Text
                  style={{
                    fontSize: FontSizes.md,
                    fontWeight: '600',
                    color: Colors.textPrimary,
                    marginBottom: 6,
                  }}
                >
                  Asunto
                </Text>
                <Pressable
                  onPress={() => setShowAsuntoDropdown(!showAsuntoDropdown)}
                  accessibilityLabel="Seleccionar asunto"
                  accessibilityRole="button"
                  style={{
                    backgroundColor: Colors.background,
                    borderRadius: Radii.md,
                    borderWidth: 1.5,
                    borderColor: errors.asunto
                      ? Colors.error
                      : showAsuntoDropdown
                        ? Colors.primary
                        : '#E5E7EB',
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingHorizontal: 14,
                    height: 50,
                  }}
                >
                  <MaterialCommunityIcons
                    name="tag-outline"
                    size={20}
                    color={Colors.textSecondary}
                  />
                  <Text
                    style={{
                      flex: 1,
                      marginLeft: Spacing.md,
                      fontSize: FontSizes.lg,
                      color: asuntoValue ? Colors.textPrimary : Colors.textSecondary + '80',
                    }}
                  >
                    {asuntoValue || 'Selecciona un asunto'}
                  </Text>
                  <MaterialCommunityIcons
                    name={showAsuntoDropdown ? 'chevron-up' : 'chevron-down'}
                    size={22}
                    color={Colors.textSecondary}
                  />
                </Pressable>

                {showAsuntoDropdown && (
                  <Animated.View
                    entering={FadeIn.duration(200)}
                    style={{
                      backgroundColor: Colors.surface,
                      borderRadius: Radii.md,
                      marginTop: Spacing.xs,
                      borderWidth: 1,
                      borderColor: '#E5E7EB',
                      ...Shadows.elevated,
                      overflow: 'hidden',
                    }}
                  >
                    {ASUNTO_OPTIONS.map((option) => (
                      <Pressable
                        key={option}
                        onPress={() => {
                          setValue('asunto', option, { shouldValidate: true });
                          setShowAsuntoDropdown(false);
                        }}
                        accessibilityLabel={`Asunto: ${option}`}
                        accessibilityRole="button"
                        style={{
                          paddingHorizontal: Spacing.lg,
                          paddingVertical: Spacing.md,
                          backgroundColor:
                            asuntoValue === option ? Colors.primary + '10' : 'transparent',
                          borderBottomWidth: 0.5,
                          borderBottomColor: '#F0F0F0',
                        }}
                      >
                        <Text
                          style={{
                            fontSize: FontSizes.md,
                            color:
                              asuntoValue === option ? Colors.primary : Colors.textPrimary,
                            fontWeight: asuntoValue === option ? '600' : '400',
                          }}
                        >
                          {option}
                        </Text>
                      </Pressable>
                    ))}
                  </Animated.View>
                )}

                {errors.asunto?.message && (
                  <Animated.Text
                    entering={FadeIn.duration(200)}
                    style={{ fontSize: FontSizes.xs, color: Colors.error, marginTop: Spacing.xs, marginLeft: Spacing.xs }}
                  >
                    {errors.asunto.message}
                  </Animated.Text>
                )}
              </Animated.View>

              {/* Mensaje */}
              <Controller
                control={control}
                name="mensaje"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View style={{ marginBottom: Spacing.lg }}>
                    <FormInput
                      ref={mensajeRef}
                      label="Mensaje"
                      placeholder="Escribe tu mensaje..."
                      icon="message-text-outline"
                      error={errors.mensaje?.message}
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      multiline
                      maxLength={500}
                    />
                    <Text
                      style={{
                        fontSize: FontSizes.xs,
                        color: Colors.textSecondary,
                        textAlign: 'right',
                        marginTop: -12,
                      }}
                    >
                      {mensajeValue.length}/500
                    </Text>
                  </View>
                )}
              />

              {/* Submit */}
              <PressableScale
                onPress={handleSubmit(onSubmit)}
                disabled={sending}
                haptic="medium"
                style={{
                  backgroundColor: Colors.primary,
                  borderRadius: Radii.lg,
                  paddingVertical: Spacing.lg,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: Spacing.sm,
                  opacity: sending ? 0.7 : 1,
                  flexDirection: 'row',
                  gap: 10,
                }}
                accessibilityLabel="Enviar mensaje"
                accessibilityRole="button"
              >
                {sending ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <>
                    <MaterialCommunityIcons name="send" size={20} color="#FFFFFF" />
                    <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: FontSizes.xl - 1 }}>
                      Enviar Mensaje
                    </Text>
                  </>
                )}
              </PressableScale>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* RESULT MODAL */}
      {result !== null && (
        <ResultModal
          visible={result !== null}
          success={result === 'success'}
          title={result === 'success' ? '¡Mensaje enviado!' : 'No se pudo enviar'}
          message={
            result === 'success'
              ? 'Nos comunicaremos contigo pronto.'
              : 'Hubo un problema. Por favor intenta de nuevo.'
          }
          onClose={result === 'success' ? handleSuccessClose : () => setResult(null)}
          buttonLabel={result === 'success' ? 'Aceptar' : 'Reintentar'}
        />
      )}
    </View>
  );
}

/* ─── QUICK ACTION CARD ─── */

function QuickAction({
  icon,
  label,
  color,
  onPress,
  index,
}: {
  icon: string;
  label: string;
  color: string;
  onPress: () => void;
  index: number;
}) {
  return (
    <Animated.View entering={FadeInRight.delay(index * 100).springify()}>
      <PressableScale
        onPress={onPress}
        haptic="light"
        style={{
          backgroundColor: Colors.surface,
          borderRadius: Radii.xl,
          paddingVertical: Spacing.xl,
          paddingHorizontal: 28,
          alignItems: 'center',
          gap: 10,
          ...Shadows.card,
          minWidth: 105,
        }}
        accessibilityLabel={label}
        accessibilityRole="button"
      >
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 24,
            backgroundColor: color + '15',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <MaterialCommunityIcons name={icon as any} size={26} color={color} />
        </View>
        <Text style={{ fontSize: FontSizes.sm, fontWeight: '600', color: Colors.textPrimary }}>
          {label}
        </Text>
      </PressableScale>
    </Animated.View>
  );
}

/* ─── INFO ROW ─── */

function InfoRow({
  icon,
  label,
  value,
  onPress,
  index,
}: {
  icon: string;
  label: string;
  value: string;
  onPress?: () => void;
  index: number;
}) {
  return (
    <Animated.View entering={FadeInDown.delay(index * 70).springify()}>
      <Pressable
        onPress={onPress}
        disabled={!onPress}
        accessibilityLabel={`${label}: ${value}`}
        accessibilityRole={onPress ? 'button' : 'text'}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 18,
          paddingVertical: Spacing.lg,
          gap: 14,
        }}
      >
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: Radii.md,
            backgroundColor: Colors.primary + '12',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <MaterialCommunityIcons name={icon as any} size={20} color={Colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: FontSizes.xs, color: Colors.textSecondary, marginBottom: 2 }}>
            {label}
          </Text>
          <Text style={{ fontSize: FontSizes.md, fontWeight: '600', color: Colors.textPrimary, lineHeight: 20 }}>
            {value}
          </Text>
        </View>
        {onPress && (
          <MaterialCommunityIcons name="chevron-right" size={20} color={Colors.textSecondary} />
        )}
      </Pressable>
    </Animated.View>
  );
}

/* ─── DIVIDER ─── */

function Divider() {
  return (
    <View style={{ height: 0.5, backgroundColor: '#F0F0F0', marginHorizontal: 18 }} />
  );
}

/* ─── SOCIAL BUTTON ─── */

function SocialButton({
  icon,
  label,
  color,
  onPress,
  index,
}: {
  icon: string;
  label: string;
  color: string;
  onPress: () => void;
  index: number;
}) {
  return (
    <Animated.View entering={FadeInDown.delay(index * 100).springify()}>
      <PressableScale
        onPress={onPress}
        haptic="light"
        style={{
          width: 52,
          height: 52,
          borderRadius: 26,
          backgroundColor: color,
          alignItems: 'center',
          justifyContent: 'center',
          shadowColor: color,
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.3,
          shadowRadius: 6,
          elevation: 4,
        }}
        accessibilityLabel={`Síguenos en ${label}`}
        accessibilityRole="button"
      >
        <MaterialCommunityIcons name={icon as any} size={26} color="#FFFFFF" />
      </PressableScale>
    </Animated.View>
  );
}
