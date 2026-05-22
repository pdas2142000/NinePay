/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { WalletScreenStyles as styles } from '../styles';
import { colors, IconProps } from '../../../../../theme';

/**Icons*/
import PayoutBalance from '@svgs/payout-balance.svg';
import ServiceBalance from '@svgs/service-balance.svg';
import RupeeIcon from '@svgs/rupee.svg';

/**Components */
import Pulse from '../../../../../components/pluse/Pluse';
import { formatWithCommas } from '../../../../../utils/formatWithCommas';

const ServiceCard: React.FC = () => {
    return (
        <View style={styles.np_services_box}>
            <View style={styles.np_box}>
                <View style={styles.np_icon_box}>
                    <ServiceBalance
                        {...IconProps(17)}
                        fill={colors.np_primary}
                    />
                </View>
                <View style={styles.np_reserved_amount_box}>
                    <Pulse size={7} color={colors.np_primary} />
                    <Text style={styles.np_reserved_amount_text}>
                        Service balance
                    </Text>
                </View>
                <View style={styles.np_amount_box}>
                    <RupeeIcon {...IconProps(15)} fill={colors.np_text} />
                    <Text style={styles.np_service_amount}>
                        {formatWithCommas(8000)}
                    </Text>
                </View>
            </View>
            <View style={styles.np_box}>
                <View style={[styles.np_icon_box, styles.np_payout_box]}>
                    <PayoutBalance
                        {...IconProps(16)}
                        fill={colors.np_green + 'CC'}
                    />
                </View>
                <View
                    style={[
                        styles.np_reserved_amount_box,
                        styles.np_payout_text_box,
                    ]}
                >
                    <Pulse size={7} color={colors.np_green} />
                    <Text
                        style={[
                            styles.np_reserved_amount_text,
                            styles.np_payout_text,
                        ]}
                    >
                        Payout balance
                    </Text>
                </View>
                <View style={styles.np_amount_box}>
                    <RupeeIcon {...IconProps(15)} fill={colors.np_text} />
                    <Text style={styles.np_service_amount}>
                        {formatWithCommas(5000)}
                    </Text>
                </View>
            </View>
        </View>
    );
};

export default ServiceCard;
