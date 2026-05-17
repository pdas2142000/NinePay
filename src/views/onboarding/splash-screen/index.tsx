/**React Imports */
import { ActivityIndicator, Image, View } from 'react-native';
import React from 'react';

/*Local Import*/
import { splashScreenStyles as styles } from './styles';
import Animated from 'react-native-reanimated';
import { colors } from '../../../theme';
import useSplashViewmodel from '../../../viewmodels/startup-viewmodels/useSplashViewmodel';

/*Main export*/
const SplashScreen: React.FC = () => {
    const { animatedLogoStyle } = useSplashViewmodel();

    return (
        <View style={styles.np_container}>
            <Animated.View style={[styles.np_logo_box, animatedLogoStyle]}>
                <Image
                    source={require('@images/Logo.png')}
                    style={styles.np_image}
                    resizeMode="contain"
                />
            </Animated.View>
            <ActivityIndicator size={20} color={colors.np_primary} />
        </View>
    );
};

export default SplashScreen;
