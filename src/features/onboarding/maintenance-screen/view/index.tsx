/** React Imports */
import React from 'react';
import { StatusBar, Text, View } from 'react-native';

/** Components */
import AnimatedLottie from '@comp/animated-lottie';

/** Libraries */
import LinearGradient from 'react-native-linear-gradient';

/** Theme */
import { colors } from '@theme';

/** Local Imports */
import { styles } from './styles';

interface MaintenanceScreenProps {
    title: string;
    message: string;
}

const MaintenanceScreen: React.FC<MaintenanceScreenProps> = ({
    title,
    message,
}) => (
    <View style={styles.container}>
        <StatusBar
            barStyle="light-content"
            backgroundColor={colors.np_primary_dark}
        />
        <LinearGradient
            colors={['#303990', '#111A6A', '#070D50']}
            locations={[0, 0.48, 1]}
            style={styles.content}
        >
            <View style={styles.topGlow} />
            <View style={styles.sideGlow} />

            <View style={styles.brandBadge}>
                <View style={styles.brandDot} />
                <Text style={styles.brandText}>NINEPAY</Text>
            </View>

            <View style={styles.mainContent}>
                <View style={styles.animationContainer}>
                    <AnimatedLottie
                        source={require('../../../../assets/animations/maintenance.json')}
                    />
                </View>

                <View style={styles.infoCard}>
                    <View style={styles.statusBadge}>
                        <View style={styles.statusDot} />
                        <Text style={styles.statusText}>SERVICE UPDATE</Text>
                    </View>
                    <Text style={styles.title}>{title}</Text>
                    <View style={styles.titleAccent} />
                    <Text style={styles.message}>{message}</Text>
                </View>
            </View>

            <Text style={styles.footerText}>We will be back shortly</Text>
        </LinearGradient>
    </View>
);

export default MaintenanceScreen;
