/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { WalletScreenStyles as styles } from '../styles';
import { colors, IconProps } from '../../../../../theme';
import { formatWithCommas } from '../../../../../utils/formatWithCommas';

/**Icons*/
import WalletBalance from '@svgs/wallet/payout-balance.svg';
import RupeeIcon from '@svgs/rupee.svg';
import LockIcon from '@svgs/lock.svg';

/**Components */
import Pulse from '../../../../../components/common/pluse/Pluse';

/**Context */
import { useWallet } from '../../../../../context/wallet-context/WalletContext';

const ServiceCard: React.FC = () => {
    const { walletDetails } = useWallet();
    return (
        <View style={styles.np_services_box}>
            <View style={styles.np_box}>
                <View style={styles.np_icon_box}>
                    <WalletBalance
                        {...IconProps(17)}
                        fill={colors.np_green + 'CC'}
                    />
                </View>
                {/* Title */}

                <View
                    style={[
                        styles.np_reserved_amount_box,
                        styles.np_payin_left,
                    ]}
                >
                    <Pulse size={7} color={colors.np_green} />
                    <Text style={styles.np_reserved_amount_text}>
                        Wallet Balance
                    </Text>
                </View>
                {/* Amount */}
                <View style={styles.np_amount_box}>
                    <RupeeIcon {...IconProps(14)} fill={colors.np_text} />
                    <Text style={styles.np_service_amount}>
                        {formatWithCommas(
                            Number(walletDetails?.payInAvailableBalance ?? 0),
                        )}
                    </Text>
                </View>
            </View>
            <View style={styles.np_box}>
                <View style={[styles.np_icon_box, styles.np_payout_box]}>
                    <LockIcon {...IconProps(17)} fill={colors.np_orange} />
                </View>
                {/* Title */}
                <View
                    style={[
                        styles.np_reserved_amount_box,
                        styles.np_payout_text_box,
                    ]}
                >
                    <Pulse size={7} color={colors.np_orange} />
                    <Text
                        style={[
                            styles.np_reserved_amount_text,
                            styles.np_payout_text,
                        ]}
                    >
                        Reserved Balance
                    </Text>
                </View>
                {/* Amount */}
                <View style={styles.np_amount_box}>
                    <RupeeIcon {...IconProps(14)} fill={colors.np_text} />
                    <Text style={styles.np_service_amount}>
                        {formatWithCommas(
                            Number(walletDetails?.payInLockedBalance ?? 0),
                        )}
                    </Text>
                </View>
            </View>
        </View>
    );
};

export default ServiceCard;
