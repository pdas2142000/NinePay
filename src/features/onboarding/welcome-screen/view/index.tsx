/** React Imports */
import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';

/** Libraries */
import Animated from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';

/** Components */
import ImageBox from '@comp/image-box';

/** Icons */
import RightIcon from '@svgs/right.svg';

/** Local Imports */
import { WelcomeScreenStyles as styles } from './styles';
import useWelcomeViewModel from '../viewmodel/useWelcomeViewModel';

/** Theme */
import { colors, IconProps, ms, useResponsive } from '@theme';

/** Main Export */
const WelcomeScreen: React.FC = () => {
    const { hp, select } = useResponsive();

    const {
        arrowAnimatedStyle,
        onNavigationScreen,
        companyBrandingDetails,
        companyImage,
    } = useWelcomeViewModel();

    const imageBoxStyle = {
        height: select({
            smallPhone: hp(42),
            phone: hp(58),
            tablet: hp(48),
            largeTablet: hp(44),
        }),
        marginTop: select({
            smallPhone: ms(8),
            phone: ms(20),
            tablet: ms(24),
        }),
    };

    return (
        <View style={styles.np_container}>
            <LinearGradient
                colors={['#242A73', '#040A56']}
                locations={[0, 1]}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.np_content}
            >
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.np_scroll_content}
                >
                    <View style={styles.np_content_container}>
                        <View style={[styles.np_image_box, imageBoxStyle]}>
                            <ImageBox
                                source={
                                    companyImage?.url ??
                                    require('@images/starter-screen.webp')
                                }
                                resizeMode="contain"
                            />
                        </View>
                        <View>
                            <Text style={styles.np_stater_header}>
                                {companyBrandingDetails?.welcomeTitle
                                    ? `${companyBrandingDetails?.welcomeTitle}!`
                                    : 'Welcome To NinePay!'}
                            </Text>
                            <Text style={styles.np_stater_text}>
                                {companyBrandingDetails?.welcomeSubText
                                    ? `${companyBrandingDetails?.welcomeSubText}`
                                    : 'India’s PIN-based fintech super app enabling partners to earn stable, scalable B2B income easily.'}
                            </Text>
                            <Pressable
                                style={styles.np_btn}
                                onPress={onNavigationScreen}
                            >
                                <Text style={styles.np_btn_text}>
                                    Get Started
                                </Text>
                                <View style={styles.np_btn_icon}>
                                    <Animated.View style={arrowAnimatedStyle}>
                                        <RightIcon
                                            {...IconProps(ms(20))}
                                            fill={colors.np_white}
                                        />
                                    </Animated.View>
                                </View>
                            </Pressable>
                        </View>
                    </View>
                </ScrollView>
                <View style={styles.np_footer_box}>
                    <Text style={styles.np_footer_text}>
                        {companyBrandingDetails?.copyrightText
                            ? ` ${companyBrandingDetails?.copyrightText}`
                            : '© 2026 Ninetech Digital Services Pvt. Ltd.'}
                        {'\n'}
                        {companyBrandingDetails?.reservedText
                            ? ` ${companyBrandingDetails?.reservedText}`
                            : 'All Reserved.'}
                    </Text>
                </View>
            </LinearGradient>
        </View>
    );
};

export default WelcomeScreen;
