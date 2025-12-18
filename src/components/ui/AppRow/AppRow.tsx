import React from 'react';
import { DimensionValue, StyleSheet, View, ViewProps, ViewStyle } from 'react-native';
import Animated, { AnimatedProps } from 'react-native-reanimated';

export interface AppRowProps extends AnimatedProps<ViewProps> {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  alignSelf?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  alignItems?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  justifyContent?:
    | 'flex-start'
    | 'center'
    | 'flex-end'
    | 'space-between'
    | 'space-around'
    | 'space-evenly';
  padding?: number;
  backgroundColor?: string;
  borderRadius?: number;
  gap?: number;
  center?: boolean;
  width?: number;
  p?: number;
  px?: number;
  py?: number;
  pt?: number;
  pb?: number;
  m?: number;
  mx?: number;
  my?: number;
  mt?: number;
  ml?: number;
  mr?: number;
  mb?: number;
  w?: DimensionValue;
  h?: number;
  pr?: number;
  pl?: number;
}

const AppRow: React.FC<AppRowProps> = ({
    children,
    style,
    alignSelf,
    alignItems = 'center',
    justifyContent = 'flex-start',
    backgroundColor,
    borderRadius = 0,
    gap = 0,
    center,
    w,
    h,
    px,
    py,
    pt,
    pb,
    mx,
    my,
    mt,
    mb,
    p,
    m,
    mr,
    ml, 
    pr, 
    pl,
    ...rest
}) => {
    const centerStyle: ViewStyle = center ? {
        justifyContent: 'center' as const,
        alignItems: 'center' as const
    } : {};

    const constructedStyle: ViewStyle = {
        paddingHorizontal: px,
        paddingVertical: py,
        paddingTop: pt,
        paddingBottom: pb,
        padding: p,
        margin: m,
        marginHorizontal: mx,
        marginVertical: my,
        marginTop: mt,
        marginBottom: mb,
        width: w,
        height: h,
        alignSelf, 
        marginRight: mr, 
        marginLeft: ml, 
        paddingRight: pr, 
        paddingLeft:pl
    }

    return (
        <Animated.View
        style={[
            styles.row,
            {
                alignItems,
                justifyContent,
                backgroundColor,
                borderRadius,
                gap,
            },
            constructedStyle,
            centerStyle,
            style,
        ]}
            {...rest}
    >
        {children}
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
    },
});

export default AppRow;
