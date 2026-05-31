/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/**Local Import */
import { HomeBannerStyles as styles } from './HomeBannerStyles';
import { colors, IconProps } from '../../../../../theme';
import { navigate } from '../../../../../navigation/navigationService';

/**Components */
import AnimateView from '../../../../../components/common/animate-view/AnimateView';

/**Icons */
import LanguageIcon from '@svgs/language.svg';
import NotificaltionIcon from '@svgs/bell.svg';
import WalletIcon from '@svgs/wallet.svg';

interface PendingWalletContentProps {
    shouldAnimate: boolean;
}

/**Main Export */
const PendingWalletContent: React.FC<PendingWalletContentProps> = ({
    shouldAnimate,
}) => {
    const onNavigationScreen = () => {
        navigate('SetupYourWallet');
    };
    return (
        <>
            <View style={styles.np_wallet_not_active}>
                <TouchableOpacity activeOpacity={0.8} style={styles.np_btn_box}>
                    <LanguageIcon {...IconProps(18)} fill={colors.np_white} />
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.8} style={styles.np_btn_box}>
                    <NotificaltionIcon
                        {...IconProps(18)}
                        fill={colors.np_white}
                    />
                </TouchableOpacity>
            </View>
            <View style={styles.np_wallet_create_info}>
                <Text style={[styles.np_info_text, styles.np_center]}>
                    Create your wallet to{'\n'}get started.
                </Text>
                <AnimateView
                    delay={shouldAnimate ? 650 : 0}
                    duration={shouldAnimate ? 500 : 0}
                    translateY={shouldAnimate ? 30 : 0}
                    opacityValue={1}
                    initialScale={shouldAnimate ? 0.9 : 1}
                    style={styles.np_start_btn}
                >
                    <TouchableOpacity
                        activeOpacity={0.6}
                        style={styles.np_btn}
                        onPress={onNavigationScreen}
                    >
                        <Text style={styles.np_btn_text}>Activate Wallet</Text>
                        <View style={styles.np_btn_icon}>
                            <WalletIcon
                                {...IconProps(16)}
                                fill={colors.np_white}
                            />
                        </View>
                    </TouchableOpacity>
                </AnimateView>
            </View>
        </>
    );
};

export default PendingWalletContent;
