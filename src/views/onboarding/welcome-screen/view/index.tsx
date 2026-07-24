/**React Imports */
import { View, Image, Text, ScrollView, Pressable } from 'react-native';
import React from 'react';

/*Local Import*/
import { WelcomeScreenStyles as styles } from './styles';
import { colors, IconProps, ms } from '../../../../theme';
import useWelcomeViewmodel from '../viewmodels/useWelcomeViewmodel';

/** Liabary*/
import LinearGradient from 'react-native-linear-gradient';

/*Icons*/
import RightIcon from '@svgs/right.svg';
import Animated from 'react-native-reanimated';

/*Main export*/
const WelcomeScreen: React.FC = () => {
    /**
     * Welcome ViewModel
     */
    const { arrowAnimatedStyle, onNavigationScreen, companyBrandingDetails } =
        useWelcomeViewmodel();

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
                        <View style={styles.np_image_box}>
                            <Image
                                source={require('@images/stater_screen.webp')}
                                style={styles.np_image}
                            />
                        </View>
                        <View style={styles.np_stater_text_container}>
                            <Text style={styles.np_stater_header}>
                                {companyBrandingDetails?.welcomeTitle
                                    ? ` ${companyBrandingDetails?.welcomeTitle}!`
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
