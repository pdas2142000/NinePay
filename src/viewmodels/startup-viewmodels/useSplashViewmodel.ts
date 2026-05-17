import { useEffect } from 'react';
import {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

const useSplashViewmodel = () => {
    /**
     * Animation Values
     */
    const scale = useSharedValue(0.8);
    const opacity = useSharedValue(0);

    useEffect(() => {
        /**
         * Smooth Fade + Scale Animation
         */
        opacity.value = withTiming(1, {
            duration: 800,
            easing: Easing.out(Easing.ease),
        });

        scale.value = withTiming(1, {
            duration: 900,
            easing: Easing.out(Easing.exp),
        });
    }, [opacity, scale]);

    /**
     * Animated Logo Style
     */
    const animatedLogoStyle = useAnimatedStyle(() => {
        return {
            opacity: opacity.value,
            transform: [{ scale: scale.value }],
        };
    });
    return { animatedLogoStyle };
};

export default useSplashViewmodel;
