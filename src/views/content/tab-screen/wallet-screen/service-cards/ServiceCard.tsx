/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { WalletScreenStyles as styles } from '../styles';
import { colors, IconProps } from '../../../../../theme';
import { formatWithCommas } from '../../../../../utils/formatWithCommas';

/**Icons*/
import PayoutBalance from '@svgs/wallet/payout-balance.svg';
import ServiceBalance from '@svgs/wallet/service-balance.svg';
import RupeeIcon from '@svgs/rupee.svg';

/**Components */
import Pulse from '../../../../../components/common/pluse/Pluse';
import AnimateView from '../../../../../components/common/animate-view/AnimateView';
import LottieView from 'lottie-react-native';

/**Types */
import { WalletDetailsResponse } from '../../../../../models/content-models/home-model/home.model';

interface ServiceCardProps {
    walletStatusData?: WalletDetailsResponse;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ walletStatusData }) => {
    return (
        <View style={styles.np_services_box}>
            <AnimateView
                {...{
                    translateY: 20,
                    translateX: -15,
                    duration: 500,
                    delay: 200,
                    initialScale: 0.94,
                    style: styles.np_box,
                }}
            >
                <AnimateView
                    {...{
                        scale: 1,
                        initialScale: 0.7,
                        duration: 400,
                        delay: 420,
                    }}
                >
                    <View style={styles.np_icon_box}>
                        <ServiceBalance
                            {...IconProps(17)}
                            fill={colors.np_primary}
                        />
                    </View>
                </AnimateView>
                {/* Title */}
                <AnimateView
                    {...{
                        translateY: 10,
                        duration: 400,
                        delay: 500,
                    }}
                >
                    <View
                        style={[
                            styles.np_reserved_amount_box,
                            styles.np_payin_left,
                        ]}
                    >
                        <Pulse size={7} color={colors.np_primary} />
                        <Text style={styles.np_reserved_amount_text}>
                            Payin balance
                        </Text>
                    </View>
                </AnimateView>
                {/* Amount */}
                <AnimateView
                    {...{
                        translateY: 10,
                        duration: 400,
                        delay: 580,
                    }}
                >
                    <View style={styles.np_amount_box}>
                        <RupeeIcon {...IconProps(14)} fill={colors.np_text} />
                        <Text style={styles.np_service_amount}>
                            {formatWithCommas(
                                Number(
                                    walletStatusData?.payInAvailableBalance ??
                                        0,
                                ),
                            )}
                        </Text>
                    </View>
                </AnimateView>
            </AnimateView>
            <AnimateView
                {...{
                    translateY: 20,
                    translateX: -15,
                    duration: 500,
                    delay: 200,
                    initialScale: 0.94,
                    style: styles.np_box,
                }}
            >
                <AnimateView
                    {...{
                        scale: 1,
                        initialScale: 0.7,
                        duration: 400,
                        delay: 500,
                    }}
                >
                    <View style={[styles.np_icon_box, styles.np_payout_box]}>
                        <PayoutBalance
                            {...IconProps(16)}
                            fill={colors.np_green + 'CC'}
                        />
                    </View>
                </AnimateView>
                {/* Title */}
                <AnimateView
                    {...{
                        translateY: 10,
                        duration: 400,
                        delay: 580,
                    }}
                >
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
                </AnimateView>
                {/* Amount */}
                <AnimateView
                    {...{
                        translateY: 10,
                        duration: 400,
                        delay: 660,
                    }}
                >
                    <View style={styles.np_amount_box}>
                        <RupeeIcon {...IconProps(14)} fill={colors.np_text} />
                        <Text style={styles.np_service_amount}>
                            {formatWithCommas(
                                Number(
                                    walletStatusData?.payOutAvailableBalance ??
                                        0,
                                ),
                            )}
                        </Text>
                    </View>
                </AnimateView>
                {Number(walletStatusData?.payOutAvailableBalance ?? 0) > 0 && (
                    <View style={styles.np_celebration_box}>
                        <LottieView
                            source={require('../../../../../assets/animation/celebration3.json')}
                            autoPlay
                            loop
                            style={styles.np_celebration}
                        />
                    </View>
                )}
            </AnimateView>
        </View>
    );
};

export default ServiceCard;
