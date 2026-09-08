/** React Imports */
import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';

/** Libraries */
import Animated from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import DeviceInfo from 'react-native-device-info';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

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
    const insets = useSafeAreaInsets();
    const {
        arrowAnimatedStyle,
        onNavigationScreen,
        companyBrandingDetails,
        companyImage,
    } = useWelcomeViewModel();

    const imageBoxStyle = {
        height: select({
            smallPhone: hp(39),
            phone: hp(46),
            tablet: hp(45),
            largeTablet: hp(43),
        }),
    };

    return (
        <View style={styles.np_container}>
            <LinearGradient
                colors={['#303990', '#111A6A', '#070D50']}
                locations={[0, 0.48, 1]}
                style={styles.np_content}
            >
                <View style={styles.np_top_glow} />
                <View style={styles.np_side_glow} />
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                    contentContainerStyle={[
                        styles.np_scroll_content,
                        {
                            paddingTop: insets.top,
                            paddingBottom: Math.max(insets.bottom, ms(12)),
                        },
                    ]}
                >
                    <View style={styles.np_hero_box}>
                        <View style={styles.np_hero_halo} />
                        <View style={[styles.np_image_box, imageBoxStyle]}>
                            <ImageBox
                                source={
                                    companyImage?.url ??
                                    require('@images/starter-screen.webp')
                                }
                                resizeMode="stretch"
                                imageStyle={styles.np_hero_image}
                            />
                        </View>
                        <View style={styles.np_hero_base} />
                    </View>
                    <LinearGradient
                        colors={['#FFFFFF1F', '#27317AC7', '#10175ED9']}
                        locations={[0, 0.32, 1]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.np_intro_box}
                    >
                        <View style={styles.np_intro_badge}>
                            <View style={styles.np_badge_dot} />
                            <Text style={styles.np_badge_text}>
                                SAFE • SIMPLE • RELIABLE
                            </Text>
                        </View>
                        <View style={styles.np_title_row}>
                            <Text style={styles.np_stater_header}>
                                {companyBrandingDetails?.welcomeTitle
                                    ? `${companyBrandingDetails.welcomeTitle}!`
                                    : 'Welcome To NinePay!'}
                            </Text>
                            <View style={styles.np_title_accent} />
                        </View>
                        <Text style={styles.np_stater_text}>
                            {companyBrandingDetails?.welcomeSubText ||
                                "India's PIN-based fintech super app enabling partners to earn stable, scalable B2B income easily."}
                        </Text>

                        <Pressable
                            style={styles.np_btn_pressable}
                            onPress={onNavigationScreen}
                            accessibilityRole="button"
                            accessibilityLabel="Get started with NinePay"
                        >
                            <LinearGradient
                                colors={['#4655D8', '#25318F']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.np_btn}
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
                            </LinearGradient>
                        </Pressable>
                        <Text style={styles.np_footer_text}>
                            App Version: {DeviceInfo.getVersion().split('-')[0]}
                        </Text>
                        <Text style={styles.np_footer_text}>
                            {companyBrandingDetails?.copyrightText ||
                                '© 2026 Ninetech Digital Services Pvt. Ltd.'}
                            {'\n'}
                            {companyBrandingDetails?.reservedText ||
                                'All Rights Reserved.'}
                        </Text>
                    </LinearGradient>
                </ScrollView>
            </LinearGradient>
        </View>
    );
};

export default WelcomeScreen;
