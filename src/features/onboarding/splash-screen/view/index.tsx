/**React Imports */
import React from 'react';
import { View } from 'react-native';

/*Local Import*/
import Animated from 'react-native-reanimated';
import useSplashViewModel from '../viewmodel/useSplashViewModel';

/*Components*/
import ImageBox from '@comp/image-box/ImageBox';

/** Styles */
import { splashScreenStyles as styles } from './styles';

/*Main export*/
const SplashScreen: React.FC = () => {

    const { animatedLogoStyle, splashImage } = useSplashViewModel();

    return (
        <View style={styles.np_container}>
            <Animated.View style={[styles.np_logo_box, animatedLogoStyle]}>
                <ImageBox
                    source={splashImage?.url ?? require('@images/Logo.png')}
                    resizeMode="contain"
                />
            </Animated.View>
        </View>
    );
};

export default SplashScreen;
