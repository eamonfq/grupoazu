import { useEffect } from 'react';
import { View, type ViewStyle, type StyleProp } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { Colors } from '@/constants/Colors';
import { Radii, Spacing } from '@/constants/Theme';

interface SkeletonProps {
  width: number | `${number}%`;
  height: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
}

export function Skeleton({
  width,
  height,
  borderRadius = Radii.md,
  style,
}: SkeletonProps) {
  const shimmer = useSharedValue(0);

  useEffect(() => {
    shimmer.value = withRepeat(withTiming(1, { duration: 1200 }), -1, true);
  }, [shimmer]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(shimmer.value, [0, 1], [0.4, 0.7]),
  }));

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: '#E5E7EB',
        },
        animatedStyle,
        style,
      ]}
    />
  );
}

export function SkeletonCard() {
  return (
    <View
      style={{
        width: '48%',
        backgroundColor: Colors.surface,
        borderRadius: Radii.lg,
        padding: Spacing.lg,
        marginBottom: Spacing.md,
        minHeight: 140,
        borderLeftWidth: 4,
        borderLeftColor: '#E5E7EB',
      }}
    >
      <Skeleton width={44} height={44} borderRadius={22} />
      <Skeleton
        width="70%"
        height={14}
        style={{ marginTop: Spacing.md }}
      />
      <Skeleton
        width="90%"
        height={10}
        style={{ marginTop: Spacing.sm }}
      />
    </View>
  );
}

export function SkeletonServiceGrid() {
  return (
    <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
      }}
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </View>
  );
}

export function SkeletonServiceList() {
  return (
    <View style={{ gap: Spacing.md }}>
      {Array.from({ length: 6 }).map((_, i) => (
        <View
          key={i}
          style={{
            backgroundColor: Colors.surface,
            borderRadius: Radii.md,
            padding: Spacing.xl,
            flexDirection: 'row',
            alignItems: 'center',
            gap: Spacing.lg,
          }}
        >
          <Skeleton width={48} height={48} borderRadius={Radii.md} />
          <View style={{ flex: 1 }}>
            <Skeleton width="50%" height={16} />
            <Skeleton width="80%" height={12} style={{ marginTop: Spacing.sm }} />
          </View>
        </View>
      ))}
    </View>
  );
}
