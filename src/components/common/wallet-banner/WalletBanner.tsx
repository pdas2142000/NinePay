import { View, Text } from 'react-native';
import React from 'react';
import { WalletBannerStyles as styles } from './styles';
import ImageBox from '../image-box/ImageBox';
import RuppeIcon from '@svgs/rupee.svg';
import { colors, IconProps } from '../../../theme';
import { useWallet } from '../../../context/wallet-context/WalletContext';
import { formatWithCommas } from '../../../utils/formatWithCommas';

interface WalletBannerProps {
    imageUri?: string;
    title?: string;
}

const WalletBanner: React.FC<WalletBannerProps> = ({ imageUri, title }) => {
    const defaultImage = require('@images/add-money.png');
    const defaultTitle = `Available balance for\nbank transfer.`;

    const { walletDetails } = useWallet();

    return (
        <View style={styles.np_header_banner}>
            <View style={styles.np_banner_left}>
                <Text style={styles.np_title}>Current Balance</Text>
                <Text style={styles.np_amount}>
                    <RuppeIcon {...IconProps(18)} fill={colors.np_primary} />
                    <Text style={styles.np_amount_value}>
                        {formatWithCommas(
                            walletDetails?.payInTotalBalance ?? 0,
                        )}
                    </Text>
                </Text>
                <Text style={styles.np_description}>
                    {title ?? defaultTitle}
                </Text>
            </View>
            <View style={styles.np_banner_right}>
                <ImageBox
                    {...{
                        source: imageUri ?? defaultImage,
                        resizeMode: 'stretch',
                    }}
                />
            </View>
        </View>
    );
};

export default WalletBanner;
