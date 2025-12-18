import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetProps,
} from '@gorhom/bottom-sheet';
import React, { useCallback } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { COLORS } from '../../../constants/colors';
import normalize from '../../../Utils/GenralUtils';
import PostionAbsoluteWrapper from '../../common/wrapper/PostionAbsoluteWrapper';
import AppPressable from '../AppPressable/AppPressable';
import CloseCircleIconSVG from '../../../Screens/CartScreen/Components/CloseCircleIconSVG';

type BottomSheetType = 'normal' | 'modal';

interface AppBottomSheetProps {
  type?: BottomSheetType;
  showBackdrop?: boolean;
  closeOnBackdropPress?: boolean;
  backdropOpacity?: number;
  children: React.ReactNode;
  onClose?: () => void;
  enablePanDownToClose?: boolean;
  enableDynamicSizing?: boolean;
  handleBackgroundColor?: string;
  backgroundStyle?: StyleProp<ViewStyle>;
  showCloseButton?: boolean;
}

type CommonBottomSheetProps = Omit<
  BottomSheetProps,
  'backdropComponent' | 'children' | 'onClose' | 'ref'
>;

const AppBottomSheet = React.forwardRef<
  BottomSheet | BottomSheetModal,
  AppBottomSheetProps & CommonBottomSheetProps
>(
  (
    {
      type = 'modal',
      enablePanDownToClose = true,
      enableDynamicSizing = false,
      showBackdrop = true,
      closeOnBackdropPress = true,
      backdropOpacity = 0.5,
      onClose,
      children,
      handleComponent,
      handleBackgroundColor = COLORS.common.white,
      backgroundStyle,
      ...rest
    },
    ref
  ) => {
    const handleBackdropPress = useCallback(() => {
      if (closeOnBackdropPress && onClose) {
        onClose();
      }
    }, [closeOnBackdropPress, onClose]);

    const renderBackdrop = useCallback(
      (props: any) => {
        if (!showBackdrop) {
          return null;
        }
        return (
          <BottomSheetBackdrop
            {...props}
            disappearsOnIndex={-1}
            appearsOnIndex={0}
            opacity={backdropOpacity}
            pressBehavior={closeOnBackdropPress ? 'close' : 'none'}
            onPress={closeOnBackdropPress ? handleBackdropPress : undefined}
          />
        );
      },
      [showBackdrop, backdropOpacity, closeOnBackdropPress, handleBackdropPress]
    );

    const BottomSheetComponent = type === 'normal' ? BottomSheet : BottomSheetModal;

    // For BottomSheetModal, remove index prop as present() controls the visibility
    // For normal BottomSheet, keep index prop
    const propsForModal =
      type === 'modal'
        ? (() => {
            const { index, ...restProps } = rest;
            return { ...restProps, onDismiss: onClose };
          })()
        : { ...rest, onClose };

    return (
      <BottomSheetComponent
        {...propsForModal}
        ref={ref as any}
        backdropComponent={showBackdrop ? renderBackdrop : undefined}
        enablePanDownToClose={enablePanDownToClose}
        enableDynamicSizing={enableDynamicSizing}
        backgroundStyle={[styles.backgroundComponent, backgroundStyle]}
        handleComponent={
          handleComponent ||
          (() => (
            <View style={[styles.handleComponent, { backgroundColor: handleBackgroundColor }]} />
          ))
        }
      >
        {rest?.showCloseButton && (
          <PostionAbsoluteWrapper right={normalize(12)}>
            <AppPressable hitSlop={10} onPress={() => (ref as any)?.current?.dismiss()}>
              <CloseCircleIconSVG
                width={normalize(26)}
                height={normalize(26)}
                color={COLORS.text.text_9A9A9A}
              />
            </AppPressable>
          </PostionAbsoluteWrapper>
        )}
        {children}
      </BottomSheetComponent>
    );
  }
);

AppBottomSheet.displayName = 'AppBottomSheet';

export default AppBottomSheet;
export { BottomSheetScrollView } from '@gorhom/bottom-sheet';

const styles = StyleSheet.create({
  handleComponent: {
    height: normalize(12),
    width: '100%',
    borderTopLeftRadius: normalize(12),
    borderTopRightRadius: normalize(12),
  },
  handleIndicatorComponent: {
    backgroundColor: 'blue',
    width: '100%',
    height: normalize(0),
  },
  backgroundComponent: {
    overflow: 'hidden',
    borderTopLeftRadius: normalize(12),
    borderTopRightRadius: normalize(12),
  },
});
