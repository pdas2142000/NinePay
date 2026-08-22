/** React Imports */
import React, { useEffect } from 'react';
import { StatusBar, Text, View } from 'react-native';

/** Libraries */
import LinearGradient from 'react-native-linear-gradient';

/** Components */
import AnimateView from '@comp/animate-view';
import ImageBox from '@comp/image-box';
import Pulse from '@comp/pulse';

/** Theme */
import { colors } from '@theme';

/** Local Imports */
import useSplashViewModel from '../viewmodel/useSplashViewModel';
import { splashScreenStyles as styles } from './styles';

/** Main Export */
interface SplashScreenProps {
    isAuthenticated?: boolean;
    onContentReady?: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({
    isAuthenticated = false,
    onContentReady,
}) => {
    const { splashImage, isPending, isError } = useSplashViewModel();

    const message = isAuthenticated
        ? {
              title: 'Welcome back',
              subtitle: 'Preparing your dashboard and services securely',
              loadingText: 'Getting things ready...',
          }
        : {
              title: 'Welcome to ninePay',
              subtitle: 'Simple and secure payments, all in one place',
              loadingText: 'Opening ninePay...',
          };

    useEffect(() => {
        /** No remote splash exists (or the API failed), so the local logo is ready. */
        if (!isPending && (isError || !splashImage)) {
            onContentReady?.();
        }
    }, [isError, isPending, onContentReady, splashImage]);

    return (
        <LinearGradient
            colors={['#040A56', '#262C73', '#5558E8']}
            locations={[0, 0.58, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.np_container}
        >
            <StatusBar
                translucent
                backgroundColor="transparent"
                barStyle="light-content"
            />

            <View style={styles.np_decor_circle_top} />
            <View style={styles.np_decor_circle_bottom} />
            <View style={styles.np_decor_orbit}>
                <View style={styles.np_decor_orbit_inner} />
            </View>
            <View style={styles.np_decor_dots}>
                {Array.from({ length: 12 }, (_, index) => (
                    <View key={index} style={styles.np_decor_dot} />
                ))}
            </View>

            <View style={styles.np_content}>
                <AnimateView
                    duration={700}
                    translateY={24}
                    initialScale={0.9}
                    style={styles.np_branding_wrapper}
                >
                    <View style={styles.np_logo_glow} />
                    <View style={styles.np_logo_card}>
                        <View style={styles.np_logo_box}>
                            <ImageBox
                                source={require('@images/logo.png')}
                                // fallbackSource={require('@images/logo.png')}
                                resizeMode="contain"
                                onLoad={() => {
                                    if (!isPending) onContentReady?.();
                                }}
                            />
                        </View>
                    </View>
                </AnimateView>

                <AnimateView
                    delay={180}
                    duration={620}
                    translateY={18}
                    style={styles.np_message_container}
                >
                    <Text style={styles.np_title}>{message.title}</Text>
                    <Text style={styles.np_subtitle}>{message.subtitle}</Text>
                </AnimateView>

                <AnimateView
                    delay={340}
                    duration={560}
                    translateY={12}
                    style={styles.np_loading_pill}
                >
                    <View style={styles.np_pulse_wrapper}>
                        <View style={styles.np_pulse_core} />
                        <Pulse
                            size={6}
                            color={colors.np_green_light}
                            duration={1300}
                        />
                    </View>
                    <Text style={styles.np_loading_text}>
                        {message.loadingText}
                    </Text>
                </AnimateView>
            </View>

            <AnimateView
                delay={500}
                duration={500}
                translateY={10}
                style={styles.np_footer}
            >
                <View style={styles.np_footer_line} />
                <Text style={styles.np_footer_text}>
                    Simple • Secure • Seamless
                </Text>
                <View style={styles.np_footer_line} />
            </AnimateView>
        </LinearGradient>
    );
};

export default SplashScreen;
