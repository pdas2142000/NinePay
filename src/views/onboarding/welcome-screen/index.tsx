/**React Imports */
import { View, Image, Text, TouchableOpacity, ScrollView } from 'react-native';
import React from 'react';

/*Local Import*/
import { WelcomeScreenStyles as styles } from './styles';
import { colors, IconProps, ms } from '../../../theme';

import useWelcomeViewmodel from '../../../viewmodels/startup-viewmodels/useWelcomeViewmodel';
/** Liabary*/
import LinearGradient from 'react-native-linear-gradient';

/*Icons*/
import RightIcon from '@svgs/right.svg';
import Animated from 'react-native-reanimated';
import AnimateView from '../../../components/common/animate-view/AnimateView';

/*Main export*/
const WelcomeScreen: React.FC = () => {
    /**
     * Welcome ViewModel
     */
    const { arrowAnimatedStyle, onNavigationScreen } = useWelcomeViewmodel();

    return (
        <View style={styles.np_container}>
            <LinearGradient
                colors={['#2F3790', '#41489A', '#2A3285']}
                locations={[0, 0.5, 1]}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.np_content}
            >
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ flex: 1 }}
                >
                    <View style={styles.np_content_container}>
                        <AnimateView
                            {...{
                                delay: 100,
                                style: styles.np_image_box,
                            }}
                        >
                            <Image
                                source={require('@images/stater_screen.webp')}
                                style={styles.np_image}
                            />
                        </AnimateView>
                        <View style={styles.np_stater_text_container}>
                            <AnimateView delay={250}>
                                <Text style={styles.np_stater_header}>
                                    Welcome To NinePay!
                                </Text>
                            </AnimateView>
                            <AnimateView delay={400}>
                                <Text style={styles.np_stater_text}>
                                    India’s PIN-based fintech super app enabling
                                    partners to earn stable, scalable B2B income
                                    easily.
                                </Text>
                            </AnimateView>
                            <AnimateView
                                {...{
                                    delay: 550,
                                    initialScale: 0.85,
                                    scale: 1,
                                }}
                            >
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    style={styles.np_btn}
                                    onPress={onNavigationScreen}
                                >
                                    <Text style={styles.np_btn_text}>
                                        Get Started
                                    </Text>
                                    <View style={styles.np_btn_icon}>
                                        <Animated.View
                                            style={arrowAnimatedStyle}
                                        >
                                            <RightIcon
                                                {...IconProps(ms(20))}
                                                fill={colors.np_white}
                                            />
                                        </Animated.View>
                                    </View>
                                </TouchableOpacity>
                            </AnimateView>
                        </View>
                    </View>
                    <View style={styles.np_footer_box}>
                        <Text style={styles.np_footer_text}>
                            Copyright © 2026 Ninetech Digital Services Pvt. Ltd.{' '}
                            {'\n'}All Rights Reserved.
                        </Text>
                    </View>
                </ScrollView>
            </LinearGradient>
        </View>
    );
};

export default WelcomeScreen;
