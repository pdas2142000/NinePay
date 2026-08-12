/** React Imports */
import React from 'react';
import { StatusBar, Text, View } from 'react-native';

/** Components */
import AnimatedLottie from '@comp/animated-lottie';

/** Theme */
import { colors } from '@theme';

/** Local Imports */
import { styles } from './styles';

const UnsupportedAndroidScreen: React.FC = () => {
    return (
        <View style={styles.container}>
            <StatusBar
                barStyle="light-content"
                backgroundColor={colors.np_primary_dark}
            />

            <View style={styles.content}>
                <View style={styles.animationContainer}>
                    <AnimatedLottie
                        source={require('../../../../assets/animations/error.json')}
                    />
                </View>

                <Text style={styles.title}>Device not supported</Text>
                <Text style={styles.description}>
                    NinePay requires Android 10 or a newer version. Please
                    update your device software or use NinePay on a supported
                    device.
                </Text>

                <View style={styles.requirementContainer}>
                    <Text style={styles.requirementLabel}>
                        Minimum requirement
                    </Text>
                    <Text style={styles.requirementValue}>Android 10</Text>
                </View>
            </View>
        </View>
    );
};

export default UnsupportedAndroidScreen;
