import { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as MailComposer from 'expo-mail-composer';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Colors } from '@/constants/Colors';
import { Radii, Spacing, FontSizes } from '@/constants/Theme';
import { PressableScale } from '@/components/PressableScale';
import { FormInput } from '@/components/FormInput';
import { ResultModal } from '@/components/ResultModal';
import { useHaptics } from '@/hooks/useHaptics';

/* ─── SCHEMA ─── */

const solicitudSchema = z.object({
  nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
  cedula: z.string().min(5, 'Ingresa un número de identificación válido'),
  telefono: z
    .string()
    .regex(
      /^[+]?[\d\s()-]{7,20}$/,
      'Ingresa un número de teléfono válido',
    ),
  email: z.string().email('Ingresa un email válido'),
  mensaje: z.string().max(500, 'El mensaje no puede exceder 500 caracteres').optional(),
});

type SolicitudForm = z.infer<typeof solicitudSchema>;

/* ─── CONSTANTS ─── */

const DESTINATION_EMAIL = 'info@azugroup.com';

/* ─── SCREEN ─── */

export default function SolicitudScreen() {
  const params = useLocalSearchParams<{
    serviceName: string;
    subServiceName: string;
    serviceColor: string;
  }>();
  const router = useRouter();
  const haptics = useHaptics();

  const serviceName = params.serviceName ?? 'Servicio';
  const subServiceName = params.subServiceName ?? '';
  const serviceColor = params.serviceColor ?? Colors.primary;

  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<'success' | 'error' | null>(null);

  const cedulaRef = useRef<TextInput>(null);
  const telefonoRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);
  const mensajeRef = useRef<TextInput>(null);

  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<SolicitudForm>({
    resolver: zodResolver(solicitudSchema),
    mode: 'onTouched',
    defaultValues: {
      nombre: '',
      cedula: '',
      telefono: '',
      email: '',
      mensaje: '',
    },
  });

  const mensajeValue = watch('mensaje') ?? '';

  const onSubmit = async (data: SolicitudForm) => {
    setSending(true);
    try {
      const body = [
        `Servicio: ${serviceName}`,
        `Sub-servicio: ${subServiceName}`,
        '',
        `Nombre: ${data.nombre}`,
        `Cédula/ID: ${data.cedula}`,
        `Teléfono: ${data.telefono}`,
        `Email: ${data.email}`,
        data.mensaje ? `\nMensaje adicional:\n${data.mensaje}` : '',
      ].join('\n');

      const isAvailable = await MailComposer.isAvailableAsync();

      if (isAvailable) {
        await MailComposer.composeAsync({
          recipients: [DESTINATION_EMAIL],
          subject: `Solicitud: ${subServiceName} - ${data.nombre}`,
          body,
        });
      }

      haptics.success();
      setResult('success');
      reset();
    } catch {
      setResult('error');
    } finally {
      setSending(false);
    }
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
          {/* HEADER */}
          <LinearGradient
            colors={[serviceColor, serviceColor + 'CC']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              paddingTop: Platform.OS === 'ios' ? 56 : 44,
              paddingBottom: 28,
              paddingHorizontal: Spacing.xxl,
              borderBottomLeftRadius: Spacing.xxl,
              borderBottomRightRadius: Spacing.xxl,
            }}
          >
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
                marginBottom: Spacing.lg,
              }}
              accessibilityLabel="Volver atrás"
              accessibilityRole="button"
            >
              <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
            </PressableScale>

            <Text
              style={{
                fontSize: 24,
                fontWeight: '800',
                color: '#FFFFFF',
                marginBottom: Spacing.md,
              }}
            >
              Solicitud de Información
            </Text>

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm }}>
              <View
                style={{
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  paddingHorizontal: 14,
                  paddingVertical: 6,
                  borderRadius: Spacing.xl,
                }}
              >
                <Text style={{ color: '#FFFFFF', fontSize: FontSizes.sm, fontWeight: '600' }}>
                  {serviceName}
                </Text>
              </View>
              {subServiceName ? (
                <View
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    paddingHorizontal: 14,
                    paddingVertical: 6,
                    borderRadius: Spacing.xl,
                  }}
                >
                  <Text style={{ color: '#FFFFFF', fontSize: FontSizes.sm, fontWeight: '600' }}>
                    {subServiceName}
                  </Text>
                </View>
              ) : null}
            </View>
          </LinearGradient>

          {/* FORM */}
          <View style={{ paddingHorizontal: Spacing.xl, marginTop: Spacing.xxl }}>
            <Controller
              control={control}
              name="nombre"
              render={({ field: { onChange, onBlur, value } }) => (
                <Animated.View entering={FadeInDown.delay(0 * 80).springify()}>
                  <FormInput
                    label="Nombre Completo"
                    placeholder="Ej: Juan Pérez"
                    icon="account-outline"
                    error={errors.nombre?.message}
                    focusColor={serviceColor}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    autoCapitalize="words"
                    returnKeyType="next"
                    onSubmitEditing={() => cedulaRef.current?.focus()}
                  />
                </Animated.View>
              )}
            />

            <Controller
              control={control}
              name="cedula"
              render={({ field: { onChange, onBlur, value } }) => (
                <Animated.View entering={FadeInDown.delay(1 * 80).springify()}>
                  <FormInput
                    ref={cedulaRef}
                    label="Cédula / ID"
                    placeholder="Número de identificación"
                    icon="card-account-details-outline"
                    error={errors.cedula?.message}
                    focusColor={serviceColor}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    returnKeyType="next"
                    onSubmitEditing={() => telefonoRef.current?.focus()}
                  />
                </Animated.View>
              )}
            />

            <Controller
              control={control}
              name="telefono"
              render={({ field: { onChange, onBlur, value } }) => (
                <Animated.View entering={FadeInDown.delay(2 * 80).springify()}>
                  <FormInput
                    ref={telefonoRef}
                    label="Teléfono"
                    placeholder="Ej: (555) 123-4567"
                    icon="phone-outline"
                    error={errors.telefono?.message}
                    focusColor={serviceColor}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    keyboardType="phone-pad"
                    returnKeyType="next"
                    onSubmitEditing={() => emailRef.current?.focus()}
                  />
                </Animated.View>
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <Animated.View entering={FadeInDown.delay(3 * 80).springify()}>
                  <FormInput
                    ref={emailRef}
                    label="Correo Electrónico"
                    placeholder="correo@ejemplo.com"
                    icon="email-outline"
                    error={errors.email?.message}
                    focusColor={serviceColor}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    returnKeyType="next"
                    onSubmitEditing={() => mensajeRef.current?.focus()}
                  />
                </Animated.View>
              )}
            />

            {/* Mensaje (textarea) */}
            <Controller
              control={control}
              name="mensaje"
              render={({ field: { onChange, onBlur, value } }) => (
                <Animated.View entering={FadeInDown.delay(4 * 80).springify()}>
                  <Text
                    style={{
                      fontSize: FontSizes.md,
                      fontWeight: '600',
                      color: Colors.textPrimary,
                      marginBottom: 6,
                    }}
                  >
                    Mensaje Adicional{' '}
                    <Text style={{ fontWeight: '400', color: Colors.textSecondary }}>
                      (opcional)
                    </Text>
                  </Text>
                  <FormInput
                    ref={mensajeRef}
                    label=""
                    placeholder="Cuéntanos más sobre lo que necesitas..."
                    icon="message-text-outline"
                    error={errors.mensaje?.message}
                    focusColor={serviceColor}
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
                </Animated.View>
              )}
            />

            {/* SUBMIT BUTTON */}
            <Animated.View entering={FadeInDown.delay(5 * 80).springify()}>
              <PressableScale
                onPress={handleSubmit(onSubmit)}
                disabled={sending}
                haptic="medium"
                style={{
                  backgroundColor: serviceColor,
                  borderRadius: Radii.lg,
                  paddingVertical: Spacing.lg,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: 28,
                  opacity: sending ? 0.7 : 1,
                  flexDirection: 'row',
                  gap: 10,
                }}
                accessibilityLabel="Enviar solicitud"
                accessibilityRole="button"
              >
                {sending ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <>
                    <MaterialCommunityIcons name="send" size={20} color="#FFFFFF" />
                    <Text
                      style={{ color: '#FFFFFF', fontWeight: '700', fontSize: FontSizes.xl - 1 }}
                    >
                      Enviar Solicitud
                    </Text>
                  </>
                )}
              </PressableScale>
            </Animated.View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* RESULT MODAL */}
      {result !== null && (
        <ResultModal
          visible={result !== null}
          success={result === 'success'}
          title={result === 'success' ? '¡Solicitud enviada con éxito!' : 'No se pudo enviar'}
          message={
            result === 'success'
              ? 'Nos comunicaremos contigo pronto.'
              : 'Hubo un problema al enviar tu solicitud. Por favor intenta de nuevo.'
          }
          onClose={result === 'success' ? () => { setResult(null); router.replace('/'); } : () => setResult(null)}
          buttonLabel={result === 'success' ? 'Volver al inicio' : 'Reintentar'}
        />
      )}
    </View>
  );
}
