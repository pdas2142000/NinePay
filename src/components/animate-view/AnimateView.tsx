import React, { memo, useCallback } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withDelay,
    Easing,
} from 'react-native-reanimated';

import { useFocusEffect } from '@react-navigation/native';

interface AnimateViewProps {
    children: React.ReactNode;
    delay?: number;
    duration?: number;
    translateY?: number;
    translateX?: number;
    scale?: number;
    opacityValue?: number;
    style?: StyleProp<ViewStyle>;
    initialScale?: number;
}

const AnimateView: React.FC<AnimateViewProps> = ({
    children,
    delay = 0,
    duration = 500,
    translateY = 20,
    translateX = 0,
    scale = 1,
    opacityValue = 1,
    style,
    initialScale = 0.96,
}) => {
    /**
     * Shared Values
     */
    const opacity = useSharedValue(0);
    const positionY = useSharedValue(translateY);
    const positionX = useSharedValue(translateX);
    const scaleValue = useSharedValue(initialScale);

    /**
     * Screen Focus Animation
     */
    useFocusEffect(
        useCallback(() => {
            /**
             * Reset Values
             */
            opacity.value = 0;
            positionY.value = translateY;
            positionX.value = translateX;
            scaleValue.value = initialScale;

            /**
             * Start Animation
             */
            opacity.value = withDelay(
                delay,
                withTiming(opacityValue, {
                    duration,
                    easing: Easing.out(Easing.ease),
                }),
            );

            positionY.value = withDelay(
                delay,
                withTiming(0, {
                    duration,
                    easing: Easing.out(Easing.cubic),
                }),
            );

            positionX.value = withDelay(
                delay,
                withTiming(0, {
                    duration,
                    easing: Easing.out(Easing.cubic),
                }),
            );

            scaleValue.value = withDelay(
                delay,
                withTiming(scale, {
                    duration,
                    easing: Easing.out(Easing.ease),
                }),
            );
        }, [
            delay,
            duration,
            initialScale,
            opacityValue,
            scale,
            translateX,
            translateY,
            opacity,
            positionX,
            positionY,
            scaleValue,
        ]),
    );

    /**
     * Animated Styles
     */
    const animatedStyle = useAnimatedStyle(() => {
        return {
            opacity: opacity.value,
            transform: [
                { translateY: positionY.value },
                { translateX: positionX.value },
                { scale: scaleValue.value },
            ],
        };
    });

    return (
        <Animated.View style={[animatedStyle, style]}>{children}</Animated.View>
    );
};

export default memo(AnimateView);
