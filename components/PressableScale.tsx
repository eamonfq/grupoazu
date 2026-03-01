import { type ReactNode } from 'react';
import { Pressable, type PressableProps, type ViewStyle, type StyleProp } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { useHaptics } from '@/hooks/useHaptics';
import { AnimationPresets } from '@/constants/Theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface PressableScaleProps extends Omit<PressableProps, 'style'> {
  children: ReactNode;
  haptic?: 'light' | 'medium';
  scaleValue?: number;
  style?: StyleProp<ViewStyle>;
}

export function PressableScale({
  children,
  onPress,
  haptic,
  scaleValue = AnimationPresets.pressScale,
  style,
  ...rest
}: PressableScaleProps) {
  const scale = useSharedValue(1);
  const { light, medium } = useHaptics();

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(scaleValue, AnimationPresets.springConfig);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationPresets.springConfig);
  };

  const handlePress: PressableProps['onPress'] = (e) => {
    if (haptic === 'light') light();
    else if (haptic === 'medium') medium();
    onPress?.(e);
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[animatedStyle, style]}
      {...rest}
    >
      {children}
    </AnimatedPressable>
  );
}
