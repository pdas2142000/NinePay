/** React Imports */
import { useEffect } from 'react';

/** Libraries */
import {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

/** Local Imports */
import { useCompanySplashImage } from '../api/splash.query';

/** Main Export */
const useSplashViewModel = () => {

    const { data } = useCompanySplashImage();

    const splashImage = data?.documents?.find((item) => item.documentType === 'ANDROID_SPLASH_LOGO');

    /**Animation Values*/
    const scale = useSharedValue(0.8);
    const opacity = useSharedValue(0);

    /** Smooth Fade + Scale Animation*/
    useEffect(() => {
        opacity.value = withTiming(1, {
            duration: 800,
            easing: Easing.out(Easing.ease),
        });
        scale.value = withTiming(1, {
            duration: 900,
            easing: Easing.out(Easing.exp),
        });
    }, [opacity, scale]);

    /**Animated Logo Style*/
    const animatedLogoStyle = useAnimatedStyle(() => {
        return {
            opacity: opacity.value,
            transform: [{ scale: scale.value }],
        };
    });

    return { animatedLogoStyle, splashImage };
};

export default useSplashViewModel;
