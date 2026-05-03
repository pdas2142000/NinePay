import { View, Text } from 'react-native';
import React from 'react';
import { splashScreenStyles as styles } from './styles';

const SplashScreen: React.FC = () => {
    return (
        <View style={styles.np_container}>
            <Text style={styles.np_text}>SplashScreen</Text>
        </View>
    );
};

export default SplashScreen;
