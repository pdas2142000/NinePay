/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';

/**Local Import */
import { WalletInfoCardStyle as styles } from './WalletInfoCardStyle';
import { colors, IconProps, ms } from '../../../../../theme';
import useWalletViewModel from '@viewmodels/content-viewmodels/useWalletViewModel';

/**Icons */
import MoneyIcon from '@svgs/shield-check.svg';
import ViewIcon from '@svgs/view.svg';
import ViewSlashIcon from '@svgs/view_slash.svg';
import RupeeIcon from '@svgs/rupee.svg';
// import AddIcon from '@svgs/wallet/add.svg';
// import WithdrawIcon from '@svgs/wallet/withdraw.svg';

/**Components */
import ServiceCardButton from '@comp/service-card-button/ServiceCardButton';

/**Main Export */
const WalletInfoCard: React.FC = () => {
    const { isBalanceVisible, handleToggleBalance, services, walletDetails } =
        useWalletViewModel();

    return (
        <View style={[styles.np_wallet_card_container]}>
            <View style={styles.np_card_header_box}>
                <View style={styles.np_wallet_card_header}>
                    <MoneyIcon {...IconProps(11)} fill={colors.np_primary} />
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
                        <ViewIcon {...IconProps(15)} fill={colors.np_primary} />
                    )}
                </TouchableOpacity>
            </View>
            <View style={{ gap: 15, marginTop: ms(10) }}>
                <View style={styles.np_wallet_card_amount_box}>
                    <RupeeIcon {...IconProps(25)} fill={colors.np_text} />
                    <Text style={styles.np_wallet_card_amount}>
                        {isBalanceVisible
                            ? Number(walletDetails?.payInTotalBalance ?? 0)
                                  .toFixed(2)
                                  .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
                            : '*****'}
                    </Text>
                </View>
                <View style={styles.np_services_box}>
                    <ServiceCardButton
                        {...{
                            data: services,
                        }}
                    />
                    {/* <View style={styles.np_action_button_box}>
                        <TouchableOpacity style={[styles.np_action_button]}>
                            <View style={styles.np_action_icon_box}>
                                <AddIcon
                                    {...IconProps(22)}
                                    fill={colors.np_primary}
                                />
                            </View>
                            <Text style={styles.np_action_button_text}>
                                Download Invoice
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.np_action_button}>
                            <View style={styles.np_action_icon_box}>
                                <WithdrawIcon
                                    {...IconProps(18)}
                                    fill={colors.np_primary}
                                />
                            </View>
                            <Text style={styles.np_action_button_text}>
                                Share Invoice
                            </Text>
                        </TouchableOpacity>
                    </View> */}
                </View>
            </View>
        </View>
    );
};

export default WalletInfoCard;
