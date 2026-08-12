/** React Imports */
import { useCallback, useEffect } from 'react';

/** Libraries */
import {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
} from 'react-native-reanimated';

/** Navigation */
import { navigate } from '@navigation/navigationService';

/** Local Imports */
import {
    useCompanyBrandingDetails,
    useCompanyBrandingImage,
} from '../api/welcome.query';

const useWelcomeViewModel = () => {
    /**
     * service
     */
    const { data: companyBrandingImage } = useCompanyBrandingImage();
    const { data: companyBrandingDetails } = useCompanyBrandingDetails();

    const companyImage = companyBrandingImage?.documents?.find((item) => item.documentType === 'ANDROID_WELCOME_IMAGE');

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
        navigate('LoginScreen');
    }, []);

    return {
        arrowAnimatedStyle,
        onNavigationScreen,
        companyBrandingDetails,
        companyBrandingImage,
        companyImage
    };
};

export default useWelcomeViewModel;
