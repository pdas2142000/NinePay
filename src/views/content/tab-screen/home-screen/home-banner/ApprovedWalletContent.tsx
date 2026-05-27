/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';

/**Local Import */
import { HomeBannerStyles as styles } from './HomeBannerStyles';
import { colors, IconProps, ms } from '../../../../../theme';
import { formatWithCommas } from '../../../../../utils/formatWithCommas';
import { navigate } from '../../../../../navigation/navigationService';
import useWelcomeViewmodel from '../../../../../viewmodels/startup-viewmodels/useWelcomeViewmodel';

/**Components */
import Pulse from '../../../../../components/pluse/Pluse';
import AnimateView from '../../../../../components/animate-view/AnimateView';

/**Liabary */
import Animated from 'react-native-reanimated';

/**Icons */
import RupeeIcon from '@svgs/rupee.svg';
import ViewIcon from '@svgs/view.svg';
import ViewSlashIcon from '@svgs/view_slash.svg';
import LanguageIcon from '@svgs/language.svg';
import NotificaltionIcon from '@svgs/bell.svg';
import RightIcon from '@svgs/right.svg';
import ReservedIcon from '@svgs/reserved-balance.svg';

interface ApprovedWalletContentProps {
    shouldAnimate: boolean;
}

const ApprovedWalletContent: React.FC<ApprovedWalletContentProps> = ({
    shouldAnimate,
}) => {
    const [showAmount, setShowAmount] = useState<boolean>(true);
    const { arrowAnimatedStyle } = useWelcomeViewmodel();
    const toggleAmount = () => {
        setShowAmount(!showAmount);
    };

    const onNavigationScreen = () => {
        navigate('WalletScreen');
    };
    return (
        <>
            <View style={{ flexGrow: 1 }}>
                <AnimateView
                    delay={shouldAnimate ? 200 : 0}
                    duration={shouldAnimate ? 500 : 0}
                    translateY={shouldAnimate ? 20 : 0}
                    opacityValue={1}
                >
                    <View style={styles.np_swapper_content}>
                        <View style={styles.np_swapper_header}>
                            {/* <View style={styles.np_swapper_header_left}>
                                <RupeeIcon
                                    {...IconProps(21)}
                                    fill={colors.np_white}
                                />
                                <Text style={styles.np_swapper_header_text}>
                                    {showAmount
                                        ? formatWithCommas(10000)
                                        : '*****'}
                                </Text>
                            </View> */}
                            <TouchableOpacity
                                activeOpacity={0.8}
                                style={styles.np_btn_box}
                            >
                                <LanguageIcon
                                    {...IconProps(18)}
                                    fill={colors.np_white}
                                />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.np_swapper_header_icon_box}>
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
                {/* <AnimateView
                    delay={shouldAnimate ? 350 : 0}
                    duration={shouldAnimate ? 500 : 0}
                    translateY={shouldAnimate ? 20 : 0}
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
                </AnimateView> */}
            </View>
            <AnimateView
                delay={shouldAnimate ? 500 : 0}
                duration={shouldAnimate ? 500 : 0}
                translateY={shouldAnimate ? 25 : 0}
                opacityValue={1}
                style={{
                    marginBottom: ms(30),
                }}
            >
                {/* <View style={styles.np_text_container}>
                    <Text style={styles.np_info_text}>
                        Easy Cash Access with{'\n'}NinePay UPI
                    </Text>
                </View> */}
                <View
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: ms(10),
                    }}
                >
                    <View style={styles.np_swapper_header_left}>
                        <RupeeIcon {...IconProps(21)} fill={colors.np_white} />
                        <Text style={styles.np_swapper_header_text}>
                            {showAmount ? formatWithCommas(10000) : '*****'}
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
                <View style={styles.np_reserved_container}>
                    <ReservedIcon {...IconProps(14)} fill={colors.np_white} />
                    <Text style={styles.np_reserved_text}>
                        Include Reserved Amount
                    </Text>
                </View>
            </AnimateView>
            <AnimateView
                delay={shouldAnimate ? 650 : 0}
                duration={shouldAnimate ? 500 : 0}
                translateY={shouldAnimate ? 30 : 0}
                opacityValue={1}
                initialScale={shouldAnimate ? 0.9 : 1}
                style={styles.np_btn_container}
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
                                {...IconProps(18)}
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
                    <Text style={styles.np_status_text}>Retailler</Text>
                </View>
            </AnimateView>
        </>
    );
};

export default ApprovedWalletContent;
