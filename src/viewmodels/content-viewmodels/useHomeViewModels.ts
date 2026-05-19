import { useCallback } from 'react';
import { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import {
    Extrapolation,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

const useHomeViewModels = () => {
    /**
     * Shared Values
     *
     * Stores current vertical scroll position.
     * This updates on UI thread for smooth animation performance.
     */
    const scrollY = useSharedValue(0);

    /**
     * Functions
     */

    /**
     * Handles Scroll Event
     *
     * Updates scrollY shared value whenever user scrolls.
     * Used to animate header shadow/elevation dynamically.
     */
    const handleScroll = useCallback(
        (event: NativeSyntheticEvent<NativeScrollEvent>) => {
            scrollY.value = event.nativeEvent.contentOffset.y;
        },
        [scrollY],
    );

    /**
     * Animated Header Shadow Style
     *
     * Adds smooth shadow & elevation animation
     * when user scrolls down from top.
     *
     * Animation Flow:
     * - At top (0): no shadow
     * - After scroll (~20px): visible shadow
     *
     * interpolate():
     * Maps scroll distance into elevation/shadow values.
     *
     * withTiming():
     * Smoothly animates shadow transition.
     */
    const animatedStyle = useAnimatedStyle(() => {
        /**
         * Android Shadow
         */
        const elevation = interpolate(
            scrollY.value,
            [0, 20],
            [0, 4],
            Extrapolation.CLAMP,
        );

        /**
         * iOS Shadow Opacity
         */
        const shadowOpacity = interpolate(
            scrollY.value,
            [0, 20],
            [0, 0.12],
            Extrapolation.CLAMP,
        );

        return {
            /**
             * Android Elevation Animation
             */
            elevation: withTiming(elevation, {
                duration: 180,
            }),

            /**
             * iOS Shadow Animation
             */
            shadowOpacity: withTiming(shadowOpacity, {
                duration: 180,
            }),
        };
    });

    return { scrollY, handleScroll, animatedStyle };
};

export default useHomeViewModels;
