import { forwardRef } from 'react';
import { View, Text, TextInput, type TextInputProps } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Colors } from '@/constants/Colors';
import { Radii } from '@/constants/Theme';

interface FormInputProps extends Omit<TextInputProps, 'style'> {
  label: string;
  error?: string;
  icon?: string;
  multiline?: boolean;
  focusColor?: string;
}

export const FormInput = forwardRef<TextInput, FormInputProps>(
  ({ label, error, icon, multiline, focusColor = Colors.primary, ...rest }, ref) => {
    return (
      <View style={{ marginBottom: 16 }}>
        <Text
          style={{
            fontSize: 14,
            fontWeight: '600',
            color: Colors.textPrimary,
            marginBottom: 6,
          }}
        >
          {label}
        </Text>

        <View
          style={{
            backgroundColor: multiline ? Colors.background : Colors.background,
            borderRadius: Radii.md,
            borderWidth: 1.5,
            borderColor: error ? Colors.error : '#E5E7EB',
            flexDirection: multiline ? 'column' : 'row',
            alignItems: multiline ? 'stretch' : 'center',
            paddingHorizontal: 14,
            ...(multiline
              ? { paddingTop: 12, paddingBottom: 8, minHeight: 110 }
              : { height: 50 }),
          }}
        >
          {multiline ? (
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
              {icon && (
                <MaterialCommunityIcons
                  name={icon as any}
                  size={20}
                  color={error ? Colors.error : Colors.textSecondary}
                  style={{ marginTop: 2 }}
                />
              )}
              <TextInput
                ref={ref}
                multiline
                textAlignVertical="top"
                placeholderTextColor={Colors.textSecondary + '80'}
                style={{
                  flex: 1,
                  fontSize: 15,
                  color: Colors.textPrimary,
                  minHeight: 72,
                }}
                accessibilityLabel={label}
                {...rest}
              />
            </View>
          ) : (
            <>
              {icon && (
                <MaterialCommunityIcons
                  name={icon as any}
                  size={20}
                  color={error ? Colors.error : Colors.textSecondary}
                />
              )}
              <TextInput
                ref={ref}
                placeholderTextColor={Colors.textSecondary + '80'}
                style={{
                  flex: 1,
                  marginLeft: icon ? 12 : 0,
                  fontSize: 15,
                  color: Colors.textPrimary,
                }}
                accessibilityLabel={label}
                {...rest}
              />
            </>
          )}
        </View>

        {error && (
          <Animated.Text
            entering={FadeIn.duration(200)}
            style={{ fontSize: 12, color: Colors.error, marginTop: 4, marginLeft: 4 }}
          >
            {error}
          </Animated.Text>
        )}
      </View>
    );
  },
);
