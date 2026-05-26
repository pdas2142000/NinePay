/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';

/**Liabary */
import Animated from 'react-native-reanimated';

/**Local Import */
import { colors, IconProps, ms } from '../../../../../theme';
import { HomeHeaderSwapperStyles as styles } from './HomeHeaderSwapperStyles';
import useWelcomeViewmodel from '../../../../../viewmodels/startup-viewmodels/useWelcomeViewmodel';

/**Components */
import AnimateView from '../../../../../components/animate-view/AnimateView';
import ImageBox from '../../../../../components/image-box/ImageBox';
import Pulse from '../../../../../components/pluse/Pluse';

/**Services */
import { navigate } from '../../../../../navigation/navigationService';

/**Icons */
import RupeeIcon from '@svgs/rupee.svg';
import ViewIcon from '@svgs/view.svg';
import ViewSlashIcon from '@svgs/view_slash.svg';
import LanguageIcon from '@svgs/language.svg';
import NotificaltionIcon from '@svgs/bell.svg';
import ReservedIcon from '@svgs/reserved-balance.svg';
import RightIcon from '@svgs/right.svg';
import { formatWithCommas } from '../../../../../utils/formatWithCommas';

export interface HomeHeaderSwapperProps {
    WalletStatus: 'PENDING' | 'DOCUMENT_SUBMITED' | 'UNDER_REVIEW' | 'APPROVED';
}

/**Main Export */
const HomeHeaderSwapper: React.FC<HomeHeaderSwapperProps> = ({
    WalletStatus,
}) => {
    const [showAmount, setShowAmount] = useState<boolean>(true);
    const { arrowAnimatedStyle } = useWelcomeViewmodel();
    const toggleAmount = () => {
        setShowAmount(!showAmount);
    };

    const onNavigationScreen = () => {
        navigate(
            WalletStatus === 'APPROVED' ? 'WalletScreen' : 'SetupYourWallet',
        );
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
                {WalletStatus === 'APPROVED' ? (
                    <>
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
                                            {...IconProps(21)}
                                            fill={colors.np_white}
                                        />
                                        <Text
                                            style={
                                                styles.np_swapper_header_text
                                            }
                                        >
                                            {showAmount
                                                ? formatWithCommas(10000)
                                                : '*****'}
                                        </Text>
                                    </View>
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
                                <View style={styles.np_swapper_header_icon_box}>
                                    <TouchableOpacity
                                        activeOpacity={0.8}
                                        style={styles.np_btn_box}
                                    >
                                        <LanguageIcon
                                            {...IconProps(18)}
                                            fill={colors.np_white}
                                        />
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        activeOpacity={0.8}
                                        style={styles.np_btn_box}
                                    >
                                        <NotificaltionIcon
                                            {...IconProps(18)}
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
                            style={{ marginTop: ms(10) }}
                        >
                            <View style={styles.np_reserved_container}>
                                <ReservedIcon
                                    {...IconProps(14)}
                                    fill={colors.np_white}
                                />
                                <Text style={styles.np_reserved_text}>
                                    Include Reserved Amount
                                </Text>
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
                            style={styles.np_btn_container}
                        >
                            <TouchableOpacity
                                activeOpacity={0.6}
                                style={styles.np_btn}
                                onPress={onNavigationScreen}
                            >
                                <Text style={styles.np_btn_text}>
                                    Recharge Wallet
                                </Text>
                                <View style={styles.np_btn_icon}>
                                    <Animated.View style={arrowAnimatedStyle}>
                                        <RightIcon
                                            {...IconProps(ms(18))}
                                            fill={colors.np_white}
                                        />
                                    </Animated.View>
                                </View>
                            </TouchableOpacity>
                            <View style={styles.np_status_container}>
                                <Pulse
                                    {...{
                                        size: 6,
                                        color: colors.np_green_light,
                                        duration: 1500,
                                    }}
                                />
                                <Text style={styles.np_status_text}>
                                    Retailler
                                </Text>
                            </View>
                        </AnimateView>
                    </>
                ) : (
                    <>
                        <View style={styles.np_wallet_not_active}>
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
                        <View style={styles.np_wallet_create_info}>
                            <Text
                                style={[styles.np_info_text, styles.np_center]}
                            >
                                Set Up Your Wallet to Send and{'\n'}Receive
                                Money.
                            </Text>
                            <AnimateView
                                delay={650}
                                duration={500}
                                translateY={30}
                                opacityValue={1}
                                initialScale={0.9}
                                style={styles.np_start_btn}
                            >
                                <TouchableOpacity
                                    activeOpacity={0.6}
                                    style={styles.np_btn}
                                    onPress={onNavigationScreen}
                                >
                                    <Text style={styles.np_btn_text}>
                                        Set Up Your Wallet
                                    </Text>
                                    <View style={styles.np_btn_icon}>
                                        <Animated.View
                                            style={arrowAnimatedStyle}
                                        >
                                            <RightIcon
                                                {...IconProps(ms(18))}
                                                fill={colors.np_white}
                                            />
                                        </Animated.View>
                                    </View>
                                </TouchableOpacity>
                            </AnimateView>
                        </View>
                    </>
                )}
            </View>
        </View>
    );
};

export default HomeHeaderSwapper;
