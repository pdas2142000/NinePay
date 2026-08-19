/**React Imports */
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

/**Libraries */
import LinearGradient from 'react-native-linear-gradient';

/**Local Import */
import { navigate } from '@navigation/navigationService';
import { BbpsServiceBannerStyles as styles } from './styles';

/**Main Export */
const BbpsServiceBanner: React.FC = () => {
    return (
        <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="View Bharat Connect bill payment services"
            activeOpacity={0.75}
            style={styles.np_container}
            onPress={() => navigate('ServicesScreen')}
        >
            <LinearGradient
                colors={['#F7F8FF', '#E8ECFF', '#DEE5FF']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.np_gradient}
            >
                <View style={styles.np_content}>
                    <Text style={styles.np_title}>
                        Pay all your bills{'\n'}instantly with
                    </Text>
                    <View>
                        <Text style={styles.np_brand}>Bharat Connect</Text>
                        <Text style={styles.np_caption}>
                            Trusted • Secure • Reliable
                        </Text>
                    </View>
                </View>
                <Image
                    resizeMode="contain"
                    source={require('@images/bbps-banner.png')}
                    style={styles.np_image}
                />
            </LinearGradient>
        </TouchableOpacity>
    );
};

export default BbpsServiceBanner;
