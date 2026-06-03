/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';

/**Local Import */
import { WalletInfoCardStyle as styles } from './WalletInfoCardStyle';
import { colors, IconProps, ms } from '../../../../../theme';
import useWalletViewModel from '../../../../../viewmodels/content-viewmodels/useWalletViewModel';
import { formatWithCommas } from '../../../../../utils/formatWithCommas';

/**Icons */
import MoneyIcon from '@svgs/shield-check.svg';
import ViewIcon from '@svgs/view.svg';
import ViewSlashIcon from '@svgs/view_slash.svg';
import RupeeIcon from '@svgs/rupee.svg';

/**Components */
import AnimateView from '../../../../../components/common/animate-view/AnimateView';
import ServiceCardButton from '../../../../../components/common/service-card-button/ServiceCardButton';
import { WalletDetailsResponse } from '../../../../../models/content-models/home-model/home.model';

interface WalletInfoCardProps {
    walletStatusData?: WalletDetailsResponse;
}

/**Main Export */
const WalletInfoCard: React.FC<WalletInfoCardProps> = ({
    walletStatusData,
}) => {
    const { isBalanceVisible, handleToggleBalance, services } =
        useWalletViewModel();

    return (
        <View style={[styles.np_wallet_card_container]}>
            <AnimateView
                {...{
                    delay: 0,
                    duration: 400,
                    translateY: 15,
                }}
            >
                <View style={styles.np_card_header_box}>
                    <View style={styles.np_wallet_card_header}>
                        <MoneyIcon
                            {...IconProps(11)}
                            fill={colors.np_primary}
                        />
                        <Text style={styles.np_wallet_card_text}>
                            Total Balance
                        </Text>
                    </View>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={handleToggleBalance}
                        style={styles.np_balance_view}
                    >
                        {isBalanceVisible ? (
                            <ViewSlashIcon
                                {...IconProps(18)}
                                fill={colors.np_primary}
                            />
                        ) : (
                            <ViewIcon
                                {...IconProps(15)}
                                fill={colors.np_primary}
                            />
                        )}
                    </TouchableOpacity>
                </View>
            </AnimateView>
            <View style={{ gap: 15, marginTop: ms(10) }}>
                <AnimateView
                    {...{
                        delay: 100,
                        duration: 450,
                        translateY: 20,
                    }}
                >
                    <View style={styles.np_wallet_card_amount_box}>
                        <RupeeIcon {...IconProps(25)} fill={colors.np_text} />
                        <Text style={styles.np_wallet_card_amount}>
                            {isBalanceVisible
                                ? Number(
                                      walletStatusData?.payInAvailableBalance ??
                                          0,
                                  )
                                      .toFixed(2)
                                      .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
                                : '*****'}
                        </Text>
                    </View>
                </AnimateView>
                {Number(walletStatusData?.payInLockedBalance ?? 0) > 0 && (
                    <View style={styles.np_reserved_amount_box}>
                        <Text style={styles.np_reserved_amount_text}>
                            Reserved amount:{' '}
                            {formatWithCommas(
                                Number(walletStatusData?.payInLockedBalance),
                            )}
                            /-
                        </Text>
                    </View>
                )}
                <AnimateView
                    {...{
                        delay: 200,
                        duration: 500,
                        translateY: 25,
                        style: styles.np_services_box,
                    }}
                >
                    <ServiceCardButton
                        {...{
                            data: services,
                        }}
                    />
                </AnimateView>
            </View>
        </View>
    );
};

export default WalletInfoCard;
