/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';

/**Local Import */
import { colors, IconProps, ms } from '../../../../../theme';
import { HomeHeaderSwapperStyles as styles } from './HomeHeaderSwapperStyles';

/**Components */
import ImageBox from '../../../../../components/image-box/ImageBox';

/**Icons */
import RupeeIcon from '@svgs/rupee.svg';
import ViewIcon from '@svgs/view.svg';
import ViewSlashIcon from '@svgs/view_slash.svg';
import LanguageIcon from '@svgs/language.svg';
import NotificaltionIcon from '@svgs/bell.svg';
import ReservedIcon from '@svgs/reserved-balance.svg';
import RightIcon from '@svgs/right.svg';
import Pulse from '../../../../../components/pluse/Pluse';
import useWelcomeViewmodel from '../../../../../viewmodels/startup-viewmodels/useWelcomeViewmodel';
import Animated from 'react-native-reanimated';
import { navigate } from '../../../../../navigation/navigationService';
import AnimateView from '../../../../../components/animate-view/AnimateView';

/**Main Export */
const HomeHeaderSwapper: React.FC = () => {
    const [showAmount, setShowAmount] = useState<boolean>(true);
    const { arrowAnimatedStyle } = useWelcomeViewmodel();
    const toggleAmount = () => {
        setShowAmount(!showAmount);
    };

    const onNavigationScreen = () => {
        navigate('WalletScreen');
    };

    return (
        <View style={styles.np_container}>
            <ImageBox
                {...{
                    source: require('@images/banner.png'),
                    resizeMode: 'stretch',
                }}
            />
            <View style={styles.np_swapper_box}>
                <AnimateView
                    delay={200}
                    duration={500}
                    translateY={20}
                    opacityValue={1}
                >
                    <View style={styles.np_swapper_content}>
                        <View style={styles.np_swapper_header}>
                            <View style={styles.np_swapper_header_left}>
                                <RupeeIcon
                                    {...IconProps(26)}
                                    fill={colors.np_white}
                                />
                                <Text style={styles.np_swapper_header_text}>
                                    {showAmount ? '10,000' : '*****'}
                                </Text>
                            </View>
                            <View style={styles.np_swapper_header_icon_box}>
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    style={styles.np_btn_box}
                                    onPress={toggleAmount}
                                >
                                    {showAmount ? (
                                        <ViewSlashIcon
                                            {...IconProps(18)}
                                            fill={colors.np_white}
                                        />
                                    ) : (
                                        <ViewIcon
                                            {...IconProps(16)}
                                            fill={colors.np_white}
                                        />
                                    )}
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View style={styles.np_swapper_header_icon_box}>
                            <TouchableOpacity
                                activeOpacity={0.8}
                                style={styles.np_btn_box}
                            >
                                <LanguageIcon
                                    {...IconProps(16)}
                                    fill={colors.np_white}
                                />
                            </TouchableOpacity>
                            <TouchableOpacity
                                activeOpacity={0.8}
                                style={styles.np_btn_box}
                            >
                                <NotificaltionIcon
                                    {...IconProps(16)}
                                    fill={colors.np_white}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>
                </AnimateView>

                <AnimateView
                    delay={350}
                    duration={500}
                    translateY={20}
                    opacityValue={1}
                >
                    <View style={styles.np_user_info_container}>
                        <View style={styles.np_reserved_container}>
                            <ReservedIcon
                                {...IconProps(12)}
                                fill={colors.np_white}
                            />
                            <Text style={styles.np_reserved_text}>
                                Include Reserved Amount
                            </Text>
                        </View>
                        <View style={styles.np_line_box} />
                        <View style={styles.np_status_container}>
                            <Pulse
                                {...{
                                    size: 6,
                                    color: colors.np_green_light,
                                    duration: 1500,
                                }}
                            />
                            <Text style={styles.np_status_text}>Retailler</Text>
                        </View>
                    </View>
                </AnimateView>
                <AnimateView
                    delay={500}
                    duration={500}
                    translateY={25}
                    opacityValue={1}
                >
                    <View style={styles.np_text_container}>
                        <Text style={styles.np_info_text}>
                            Easy Cash Access with{'\n'}NinePay UPI
                        </Text>
                    </View>
                </AnimateView>
                <AnimateView
                    delay={650}
                    duration={500}
                    translateY={30}
                    opacityValue={1}
                    initialScale={0.9}
                >
                    <TouchableOpacity
                        activeOpacity={0.6}
                        style={styles.np_btn}
                        onPress={onNavigationScreen}
                    >
                        <Text style={styles.np_btn_text}>Recharge Wallet</Text>
                        <View style={styles.np_btn_icon}>
                            <Animated.View style={arrowAnimatedStyle}>
                                <RightIcon
                                    {...IconProps(ms(18))}
                                    fill={colors.np_white}
                                />
                            </Animated.View>
                        </View>
                    </TouchableOpacity>
                </AnimateView>
            </View>
        </View>
    );
};

export default HomeHeaderSwapper;
