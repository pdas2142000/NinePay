/**React Imports */
import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';

/*Icons*/
import RightIcon from '@svgs/right.svg';
import Animated from 'react-native-reanimated';
import ImageBox from '@comp/image-box/ImageBox';

/** Liabary*/
import LinearGradient from 'react-native-linear-gradient';

/*Local Import*/
import useWelcomeViewmodel from '../viewmodels/useWelcomeViewmodel';

/*Styles*/
import { WelcomeScreenStyles as styles } from './styles';
import { colors, IconProps, ms } from '../../../../theme';

/*Main export*/
const WelcomeScreen: React.FC = () => {
    const {
        arrowAnimatedStyle,
        onNavigationScreen,
        companyBrandingDetails,
        companyImage,
    } = useWelcomeViewmodel();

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
                    contentContainerStyle={{ flex: 1 }}
                >
                    <View style={styles.np_content_container}>
                        <View style={styles.np_image_box}>
                            <ImageBox
                                source={
                                    companyImage?.url ??
                                    require('@images/stater_screen.webp')
                                }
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
