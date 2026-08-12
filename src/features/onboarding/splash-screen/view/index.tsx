/** React Imports */
import React from 'react';
import { View } from 'react-native';

/** Libraries */
import Animated from 'react-native-reanimated';

/** Components */
import ImageBox from '@comp/image-box';

/** Local Imports */
import useSplashViewModel from '../viewmodel/useSplashViewModel';
import { splashScreenStyles as styles } from './styles';

/** Main Export */
const SplashScreen: React.FC = () => {

    const { animatedLogoStyle, splashImage } = useSplashViewModel();

    return (
        <View style={styles.np_container}>
            <Animated.View style={[styles.np_logo_box, animatedLogoStyle]}>
                <ImageBox
                    source={splashImage?.url ?? require('@images/logo.png')}
                    resizeMode="contain"
                />
            </Animated.View>
        </View>
    );
};

export default SplashScreen;
