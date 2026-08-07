/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React, { useCallback, useState } from 'react';

/**Local Import */
import { WalletBannerStyles as styles } from './styles';
import { useWallet } from '../../../context/wallet-context/WalletContext';
import { WalletBannerProps } from '../../../models/content-models/wallet/wallet.model';
import { colors, IconProps } from '../../../theme';

/**Components */
import ImageBox from '../image-box/ImageBox';

import LinearGradient from 'react-native-linear-gradient';
/**Icons */
import RupeeIcon from '@svgs/rupee.svg';
import Pulse from '@comp/pluse/Pluse';
import ViewIcon from '@svgs/view.svg';
import ViewSlashIcon from '@svgs/view_slash.svg';
import ShildCheck from '@svgs/shield-check.svg';

const WalletBanner: React.FC<WalletBannerProps> = ({
    imageUri,
    isShowInfo,
}) => {
    const defaultImage = require('@images/add-money.png');

    const [isBalanceVisible, setIsBalanceVisible] = useState<boolean>(true);
    const handleToggleBalance = useCallback(() => {
        setIsBalanceVisible((prev) => !prev);
    }, []);

    const { walletDetails } = useWallet();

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
                    <Text style={styles.np_amount}>
                        <RupeeIcon {...IconProps(19)} fill={colors.np_white} />
                        <Text style={styles.np_amount_value}>
                            {isBalanceVisible
                                ? Number(walletDetails?.payInTotalBalance ?? 0)
                                      .toFixed(2)
                                      .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
                                : '*****'}
                        </Text>
                    </Text>
                    <View style={styles.np_available_box}>
                        {!isShowInfo ? (
                            <>
                                <ShildCheck
                                    {...IconProps(13)}
                                    fill={colors.np_white}
                                />
                                <Text style={styles.np_info_text}>
                                    100% Safe and Secure
                                </Text>
                            </>
                        ) : (
                            <>
                                <Pulse size={5} color="#7CFF9B" />
                                <Text style={styles.np_available_text}>
                                    Active
                                </Text>
                            </>
                        )}
                    </View>
                </View>
                <View style={styles.np_banner_right}>
                    <ImageBox
                        source={imageUri || defaultImage}
                        resizeMode="contain"
                    />
                </View>
            </View>
        </LinearGradient>
    );
};

export default WalletBanner;
