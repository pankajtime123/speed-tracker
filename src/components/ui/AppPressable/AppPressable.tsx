import React from 'react';
import { ActivityIndicator, Pressable, PressableProps, ViewStyle } from 'react-native';
import Animated, {
  AnimatedProps,
  Easing,
  EasingFunction,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { COLORS } from '../../../constants/colors';

const APressable = Animated.createAnimatedComponent(Pressable);

export interface AppPressableProps extends AnimatedProps<PressableProps> {
  animationEnabled?: boolean;
  animationType?: 'fade' | 'scale' | 'slide';
  animationDuration?: number;
  animationEasing?: EasingFunction;
  mt?: number;
  mb?: number;
  ml?: number;
  mr?: number;
  m?: number;
  p?: number;
  mx?: number;
  my?: number;
  px?: number;
  py?: number;
  pt?: number;
  pb?: number;
  gap?: number;
  style?: ViewStyle | ViewStyle[];
  center?: boolean;
  disabledAnimation?: boolean;
  loader?: boolean;
  loaderColor?: string;
  loaderSize?: number;
}

const AppPressable: React.FC<AppPressableProps> = ({
  children,
  disabledAnimation,
  animationEasing = Easing.ease,
  onPress,
  mt,
  mb,
  ml,
  mr,
  m,
  p,
  mx,
  my,
  px,
  py,
  pt,
  pb,
  gap,
  style,
  center = false,
  loader,
  loaderColor = COLORS.common.white,
  loaderSize = 25,
  ...rest
}) => {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const dynamicStyle: ViewStyle = {
    marginTop: mt,
    marginBottom: mb,
    marginLeft: ml,
    marginRight: mr,
    margin: m,
    padding: p,
    marginHorizontal: mx,
    marginVertical: my,
    paddingHorizontal: px,
    paddingVertical: py,
    paddingBottom: pb,
    paddingTop: pt,
    alignSelf: 'center',
    gap,
  };

  const centerStyle: ViewStyle = center ? { justifyContent: 'center', alignItems: 'center' } : {};
  return (
    <APressable
      onPressIn={() =>
        !disabledAnimation && (scale.value = withSpring(0.95, { damping: 10, stiffness: 200 }))
      }
      onPressOut={() =>
        !disabledAnimation && (scale.value = withSpring(1, { damping: 10, stiffness: 200 }))
      }
      style={[centerStyle, dynamicStyle, animatedStyle, style]}
      onPress={onPress}
      {...rest}
    >
      {loader ? <ActivityIndicator color={loaderColor} size={loaderSize} /> : children}
    </APressable>
  );
};

export default AppPressable;
