/**React Imports */
import { ActivityIndicator, Image, View } from 'react-native';
import React from 'react';

/*Local Import*/
import { splashScreenStyles as styles } from './styles';
import { colors, ms } from '../../../theme';

/*Main export*/
const SplashScreen: React.FC = () => {
    return (
        <View style={styles.np_container}>
            <View style={styles.np_logo_box}>
                <Image
                    source={require('@images/Logo.png')}
                    style={styles.np_image}
                />
            </View>
            <ActivityIndicator size={ms(20)} color={colors.np_primary} />
        </View>
    );
};

export default SplashScreen;
