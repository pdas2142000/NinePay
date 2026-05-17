import { useCallback, useEffect } from 'react';
import {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';

const useWelcomeViewmodel = () => {
    const Navigation = useNavigation<any>();

    /**
     * Button Arrow Animation
     */
    const arrowTranslateX = useSharedValue(0);

    useEffect(() => {
        /**
         * Arrow Infinite Animation
         */
        arrowTranslateX.value = withRepeat(
            withSequence(
                withTiming(4, {
                    duration: 600,
                    easing: Easing.inOut(Easing.ease),
                }),
                withTiming(0, {
                    duration: 600,
                    easing: Easing.inOut(Easing.ease),
                }),
            ),
            -1,
            true,
        );
    }, [arrowTranslateX]);

    /**
     * Arrow Animated Style
     */
    const arrowAnimatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                {
                    translateX: arrowTranslateX.value,
                },
            ],
        };
    });

    const onNavigationScreen = useCallback(() => {
        Navigation.navigate('LoginScreen');
    }, [Navigation]);

    return { arrowAnimatedStyle, onNavigationScreen };
};

export default useWelcomeViewmodel;
