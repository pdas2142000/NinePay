/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React, { useCallback, useState } from 'react';

/**Library */
import LinearGradient from 'react-native-linear-gradient';

/**Local Import */
import { WalletBannerProps } from '@features/retailer/tab-screen/wallet-screen/model/wallet.model';

/**Context */
import { useWallet } from '@store/wallet/wallet.selector';

/**Components */
import Pulse from '@comp/pulse';

/**Icons */
import RupeeIcon from '@svgs/rupee.svg';
import ViewIcon from '@svgs/view.svg';
import ViewSlashIcon from '@svgs/view-slash.svg';
import ShieldCheckIcon from '@svgs/shield-check.svg';
import LockIcon from '@svgs/lock.svg';
import DefaultWalletBannerImage from '@images/add-money.svg';

/**Styles */
import { WalletBannerStyles as styles } from './styles';
import { colors, IconProps } from '@theme';

const WalletBanner: React.FC<WalletBannerProps> = ({
    isShowInfo,
    ImageComponent,
}) => {
    const BannerImage = ImageComponent ?? DefaultWalletBannerImage;
    const [isBalanceVisible, setIsBalanceVisible] = useState<boolean>(true);
    const handleToggleBalance = useCallback(() => {
        setIsBalanceVisible((prev) => !prev);
    }, []);

    const { walletDetails } = useWallet();
    const isWalletBlocked = walletDetails?.payInWalletStatus === 'INACTIVE';

    return (
        <LinearGradient
            colors={[
                colors.np_primary_dark,
                colors.np_primary,
                colors.np_secondary,
            ]}
            locations={[0, 0.55, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.np_header_banner}
        >
            {/* Decorative Background */}
            <View style={styles.np_circle1} />
            <View style={styles.np_circle2} />
            <View style={styles.np_circle3} />
            {/* Shine Effect */}
            <LinearGradient
                colors={[
                    'rgba(255,255,255,0)',
                    'rgba(255,255,255,0.12)',
                    'rgba(255,255,255,0)',
                ]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.np_shine}
            />
            <View style={styles.np_content_overlay}>
                <View style={styles.np_banner_left}>
                    <View style={styles.np_description_box}>
                        <Text style={styles.np_title}>Available Balance</Text>
                        <TouchableOpacity
                            onPress={handleToggleBalance}
                            style={styles.np_balance_view}
                        >
                            {isBalanceVisible ? (
                                <ViewSlashIcon
                                    {...IconProps(17)}
                                    fill={colors.np_white}
                                />
                            ) : (
                                <ViewIcon
                                    {...IconProps(17)}
                                    fill={colors.np_white}
                                />
                            )}
                        </TouchableOpacity>
                    </View>
                    <View style={styles.np_amount}>
                        <RupeeIcon {...IconProps(19)} fill={colors.np_white} />
                        <Text
                            style={styles.np_amount_value}
                            numberOfLines={1}
                            adjustsFontSizeToFit
                            minimumFontScale={0.65}
                        >
                            {!isBalanceVisible
                                ? Number(
                                      walletDetails?.payInAvailableBalance ?? 0,
                                  ).toLocaleString('en-IN')
                                : '*****'}
                        </Text>
                    </View>
                    <View style={styles.np_available_box}>
                        {!isShowInfo ? (
                            <>
                                <ShieldCheckIcon
                                    {...IconProps(13)}
                                    fill={colors.np_white}
                                />
                                <Text style={styles.np_info_text}>
                                    100% Safe and Secure
                                </Text>
                            </>
                        ) : (
                            <>
                                {isWalletBlocked ? (
                                    <LockIcon
                                        {...IconProps(13)}
                                        fill="#FECDD3"
                                    />
                                ) : (
                                    <Pulse
                                        size={5}
                                        color={colors.np_green_light}
                                    />
                                )}
                                <Text
                                    style={[
                                        styles.np_available_text,
                                        isWalletBlocked &&
                                            styles.np_blocked_text,
                                    ]}
                                >
                                    {isWalletBlocked
                                        ? 'Wallet blocked'
                                        : 'Active'}
                                </Text>
                            </>
                        )}
                    </View>
                </View>
                <View style={styles.np_banner_right}>
                    <BannerImage width="95%" height="95%" />
                </View>
            </View>
        </LinearGradient>
    );
};

export default WalletBanner;
