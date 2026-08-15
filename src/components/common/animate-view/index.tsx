/**React Imports */
import React, { memo, useCallback } from 'react';
import { StyleProp, ViewStyle } from 'react-native';

/**Library */
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withDelay,
    Easing,
} from 'react-native-reanimated';
import { useFocusEffect } from '@react-navigation/native';

/**Types */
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

/**
 * AnimateView Component
 *
 * Reusable animation wrapper component using React Native Reanimated.
 *
 * Features:
 * - Fade Animation
 * - TranslateY Animation
 * - TranslateX Animation
 * - Scale Animation
 * - Screen Focus Re-animation
 * - Delay Support
 * - Smooth Native Performance (UI Thread Animation)
 *
 * Common Use Cases:
 * - Screen Entry Animation
 * - Card Animation
 * - List Item Animation
 * - Bottom Sheet Content Animation
 * - Stagger Animation
 * - Smooth UI Transitions
 */

const AnimateView: React.FC<AnimateViewProps> = ({
    children,

    /**
     * Delay before animation starts
     *
     * Example:
     * delay={200}
     *
     * Useful for:
     * - Stagger animations
     * - Sequential animations
     */
    delay = 0,

    /**
     * Total animation duration
     *
     * Example:
     * duration={500}
     */
    duration = 500,

    /**
     * Initial vertical position
     *
     * Example:
     * translateY={20}
     *
     * Component starts 20px below
     * and animates to original position.
     */
    translateY = 20,

    /**
     * Initial horizontal position
     *
     * Example:
     * translateX={-20}
     *
     * Component starts from left/right
     * and animates to original position.
     */
    translateX = 0,

    /**
     * Final scale value
     *
     * Example:
     * scale={1}
     */
    scale = 1,

    /**
     * Final opacity value
     *
     * Example:
     * opacityValue={1}
     */
    opacityValue = 1,

    /**
     * Additional custom styles
     */
    style,

    /**
     * Initial scale before animation starts
     *
     * Example:
     * initialScale={0.96}
     *
     * Creates subtle zoom-in effect.
     */
    initialScale = 0.96,
}) => {
    /**
     * Shared Values
     *
     * Shared values are managed on UI thread.
     * This provides smooth animations without JS thread blocking.
     */

    /**
     * Opacity Shared Value
     *
     * Initial Value:
     * 0 = fully transparent
     */
    const opacity = useSharedValue(0);

    /**
     * Vertical Position Shared Value
     *
     * Starts from translateY position
     * and animates to 0.
     */
    const positionY = useSharedValue(translateY);

    /**
     * Horizontal Position Shared Value
     *
     * Starts from translateX position
     * and animates to 0.
     */
    const positionX = useSharedValue(translateX);

    /**
     * Scale Shared Value
     *
     * Starts from initialScale
     * and animates to scale.
     */
    const scaleValue = useSharedValue(initialScale);

    /**
     * Screen Focus Animation
     *
     * useFocusEffect runs every time:
     * - Screen opens
     * - Screen comes back into focus
     *
     * This ensures animation replays
     * whenever user revisits screen.
     */
    useFocusEffect(
        useCallback(() => {
            /**
             * Reset Animation Values
             *
             * Important:
             * Resets all shared values before
             * starting new animation cycle.
             *
             * Prevents animation glitches
             * when screen refocuses.
             */
            opacity.value = 0;
            positionY.value = translateY;
            positionX.value = translateX;
            scaleValue.value = initialScale;

            /**
             * Start Opacity Animation
             *
             * Animation Flow:
             * 0 -> opacityValue
             *
             * withDelay():
             * Adds optional delay before animation.
             *
             * withTiming():
             * Smooth timing-based animation.
             *
             * Easing.out(Easing.ease):
             * Smooth natural fade animation.
             */
            opacity.value = withDelay(
                delay,
                withTiming(opacityValue, {
                    duration,
                    easing: Easing.out(Easing.ease),
                }),
            );

            /**
             * Start Vertical Translate Animation
             *
             * Animation Flow:
             * translateY -> 0
             *
             * Example:
             * 20 -> 0
             *
             * Creates smooth slide-up effect.
             */
            positionY.value = withDelay(
                delay,
                withTiming(0, {
                    duration,
                    easing: Easing.out(Easing.cubic),
                }),
            );

            /**
             * Start Horizontal Translate Animation
             *
             * Animation Flow:
             * translateX -> 0
             *
             * Example:
             * -20 -> 0
             *
             * Creates smooth slide-in effect.
             */
            positionX.value = withDelay(
                delay,
                withTiming(0, {
                    duration,
                    easing: Easing.out(Easing.cubic),
                }),
            );

            /**
             * Start Scale Animation
             *
             * Animation Flow:
             * initialScale -> scale
             *
             * Example:
             * 0.96 -> 1
             *
             * Creates subtle zoom animation.
             */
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
     *
     * useAnimatedStyle automatically updates UI
     * whenever shared values change.
     *
     * Runs on UI thread for maximum performance.
     */
    const animatedStyle = useAnimatedStyle(() => {
        return {
            /**
             * Fade Animation
             */
            opacity: opacity.value,

            /**
             * Transform Animations
             *
             * Order matters:
             * 1. translateY
             * 2. translateX
             * 3. scale
             */
            transform: [
                {
                    translateY: positionY.value,
                },
                {
                    translateX: positionX.value,
                },
                {
                    scale: scaleValue.value,
                },
            ],
        };
    });

    /**
     * Render Animated View
     *
     * Combines:
     * - Animated styles
     * - Custom styles
     */
    return (
        <Animated.View style={[animatedStyle, style]}>{children}</Animated.View>
    );
};

/**
 * memo()
 *
 * Prevents unnecessary re-renders
 * if props remain unchanged.
 *
 * Improves overall performance.
 */
export default memo(AnimateView);
