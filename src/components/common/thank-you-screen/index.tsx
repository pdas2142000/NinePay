/**React Imports */
import { View, Text, BackHandler } from 'react-native';
import React, { useCallback } from 'react';

/**Library */
import LottieView from 'lottie-react-native';
import { useFocusEffect } from '@react-navigation/native';

/**Local Import */
import { useAuthStore } from '../../../store/auth/auth.store';

/**Components */
import Button from '@comp/button';
import AnimateView from '@comp/animate-view';
import AnimatedLottie from '@comp/animated-lottie';

/**Icons */
import ShieldIcon from '@svgs/shield.svg';
import CheckedIcon from '@svgs/check-circle.svg';

/**Styles */
import { colors, IconProps } from '@theme';
import { ThankYouScreenStyles as styles } from './styles';

/**Types */
interface ThankYouScreenProps {
    route: {
        params: {
            title: string;
            subtext: string;
            screenName?: string;
            buttonName?: string;
            onNavigate?: any;
            type?: string;
        };
    };
}

/*Main Export*/
const ThankYouScreen: React.FC<ThankYouScreenProps> = ({ route }) => {
    const { title, subtext, buttonName, onNavigate, type } = route.params || {};
    const { formData } = useAuthStore();
    const handleNavigate = useCallback(() => onNavigate?.(), [onNavigate]);

    useFocusEffect(
        useCallback(() => {
            if (
                (type !== 'register' && type !== 'help-center' && type !== 'payment-service') ||
                !onNavigate
            ) {
                return;
            }

            const backHandler = BackHandler.addEventListener(
                'hardwareBackPress',
                () => {
                    handleNavigate();
                    return true;
                },
            );

            return () => backHandler.remove();
        }, [handleNavigate, onNavigate, type]),
    );

    return (
        <View style={styles.np_container}>
            <View style={styles.np_content}>
                <AnimateView delay={100} initialScale={0.7} scale={1}>
                    {type === 'pan' ? (
                        <>
                            <View
                                style={[
                                    styles.np_icon_box,
                                    {
                                        backgroundColor: colors.np_green + '0D',
                                        borderColor: colors.np_green + '0D',
                                    },
                                ]}
                            >
                                <ShieldIcon
                                    {...IconProps(40)}
                                    fill={colors.np_green}
                                />
                                <View style={styles.np_overlay}>
                                    <CheckedIcon
                                        {...IconProps(17)}
                                        fill={colors.np_green}
                                    />
                                </View>
                            </View>
                            <View style={styles.np_verifacation_box}>
                                <Text style={styles.np_verifacation_text}>
                                    {formData?.pan_number?.panNumber}
                                </Text>
                                <View style={styles.np_overflow_box}>
                                    <View
                                        style={[
                                            styles.np_anim_box_pan,
                                            styles.np_naim_left,
                                        ]}
                                    >
                                        <AnimatedLottie
                                            {...{
                                                source: require('../../../assets/animations/verify-badge.json'),
                                            }}
                                        />
                                    </View>
                                    <View
                                        style={[
                                            styles.np_anim_box_pan,
                                            styles.np_naim_right,
                                        ]}
                                    >
                                        <AnimatedLottie
                                            {...{
                                                source: require('../../../assets/animations/verify-badge.json'),
                                            }}
                                        />
                                    </View>
                                </View>
                            </View>
                        </>
                    ) : (
                        <View style={styles.np_anim_box}>
                            {type === 'register' ? (
                                <LottieView
                                    source={require('../../../assets/animations/verified.json')}
                                    autoPlay
                                    loop
                                    style={styles.np_animation}
                                />
                            ) : (
                                <LottieView
                                    source={require('../../../assets/animations/check.json')}
                                    autoPlay
                                    loop
                                    style={styles.np_animation}
                                />
                            )}
                        </View>
                    )}
                </AnimateView>
                <AnimateView delay={300} translateY={25}>
                    <View style={styles.np_text_box}>
                        <Text style={styles.np_text}>🎉 {title}</Text>
                        <Text style={styles.np_sub_text}>{subtext}</Text>
                    </View>
                </AnimateView>
            </View>
            <AnimateView delay={500} initialScale={0.9}>
                <Button
                    {...{
                        title: buttonName || 'Continue',
                        onPress: handleNavigate,
                        loading: false,
                        disabled: false,
                    }}
                />
            </AnimateView>
        </View>
    );
};

export default ThankYouScreen;
