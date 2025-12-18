import { Image, ImageContentFit } from 'expo-image';
import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  ImageStyle,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import AppView, { AppViewProps } from '../AppView/AppView';

import Animated from 'react-native-reanimated';
import { UI_VALUES } from '../../../../../constants/Constants';
import { COLORS } from '../../../constants/colors';

const FIGMA_SCREEN_WIDTH = 360;

const AnimatedImage = Animated.createAnimatedComponent(Image);

interface AppImageProps extends AppViewProps {
  source: { uri: string } | number | string;
  imageStyle?: StyleProp<ImageStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  contentFit?: ImageContentFit;
  loaderColor?: string;
  placeholder?: { uri: string } | number | string;
  fallbackSource?: { uri: string } | number | string;
  children?: React.ReactNode;
  baseWidth?: number; // defaults to 360
  actualWidth?: number;
  actualHeight?: number;
}

const AppImage: React.FC<AppImageProps> = ({
  source,
  imageStyle,
  containerStyle,
  contentFit = 'cover',
  loaderColor = '#999',
  placeholder,
  fallbackSource,
  children,
  baseWidth = UI_VALUES.screenWid,
  actualWidth,
  actualHeight,
  ...rest
}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const isRemote = typeof source === 'object' && 'uri' in source;
  const imageSource = error && fallbackSource ? fallbackSource : source;

  const onLoadStart = useCallback(() => setLoading(true), []);
  const onLoadEnd = useCallback(() => setLoading(false), []);
  const onError = useCallback(() => setError(true), []);

  const scaleFactor = baseWidth / FIGMA_SCREEN_WIDTH;
  const showProportionalImage = actualWidth && actualHeight;

  const getProportionalDimensions = () => {
    if (showProportionalImage) {
      return {
        width: actualWidth * scaleFactor,
        height: actualHeight * scaleFactor,
      };
    }
  };

  const imageStyles = useMemo(
    () => [styles.image, showProportionalImage && getProportionalDimensions(), imageStyle],
    [imageStyle, baseWidth]
  );

  return (
    <AppView style={[styles.container, StyleSheet.flatten(containerStyle)]} {...rest}>
      {isRemote && loading && (
        <View style={styles.loader}>
          <ActivityIndicator size="small" color={loaderColor} />
        </View>
      )}
      <AnimatedImage
        style={imageStyles as any}
        source={imageSource}
        contentFit={contentFit}
        onLoadStart={onLoadStart}
        onLoad={onLoadEnd}
        onError={onError}
        placeholder={placeholder}
      />
    </AppView>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  loader: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background.background_F5F5F5,
  },
});

export default AppImage;
