import { View, Text, Modal } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { Colors } from '@/constants/Colors';
import { PressableScale } from './PressableScale';

interface ResultModalProps {
  visible: boolean;
  success: boolean;
  title: string;
  message: string;
  onClose: () => void;
  buttonLabel?: string;
}

export function ResultModal({
  visible,
  success,
  title,
  message,
  onClose,
  buttonLabel,
}: ResultModalProps) {
  return (
    <Modal transparent animationType="fade" visible={visible}>
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.5)',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 32,
        }}
      >
        <Animated.View
          entering={ZoomIn.springify()}
          style={{
            backgroundColor: Colors.surface,
            borderRadius: 20,
            padding: 32,
            alignItems: 'center',
            width: '100%',
            maxWidth: 340,
          }}
        >
          <View
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              backgroundColor: success ? Colors.success + '18' : Colors.error + '18',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 20,
            }}
          >
            <MaterialCommunityIcons
              name={success ? 'check-circle' : 'close-circle'}
              size={48}
              color={success ? Colors.success : Colors.error}
            />
          </View>

          <Text
            style={{
              fontSize: 20,
              fontWeight: '700',
              color: Colors.textPrimary,
              textAlign: 'center',
              marginBottom: 8,
            }}
          >
            {title}
          </Text>

          <Text
            style={{
              fontSize: 14,
              color: Colors.textSecondary,
              textAlign: 'center',
              lineHeight: 20,
              marginBottom: 24,
            }}
          >
            {message}
          </Text>

          <PressableScale
            onPress={onClose}
            haptic="light"
            style={{
              backgroundColor: success ? Colors.success : Colors.primary,
              borderRadius: 12,
              paddingVertical: 14,
              paddingHorizontal: 32,
              width: '100%',
              alignItems: 'center',
            }}
            accessibilityRole="button"
            accessibilityLabel={buttonLabel ?? (success ? 'Aceptar' : 'Reintentar')}
          >
            <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: 15 }}>
              {buttonLabel ?? (success ? 'Aceptar' : 'Reintentar')}
            </Text>
          </PressableScale>
        </Animated.View>
      </View>
    </Modal>
  );
}
