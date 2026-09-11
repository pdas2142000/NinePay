/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';

/**Local Import */
import { WalletInfoCardStyle as styles } from './styles';
import { navigate } from '@navigation/navigationService';

/**Context */
import { useWallet } from '@store/wallet/wallet.selector';

/**Icons */
import RupeeIcon from '@svgs/rupee.svg';
import AddIcon from '@svgs/wallet/add.svg';
import WithdrawIcon from '@svgs/wallet/withdraw.svg';
import WalletBalance from '@svgs/wallet/payout-balance.svg';
import LockIcon from '@svgs/lock.svg';
import AddMoneyImage from '@images/add-money.svg';

/**Components */
import WalletBanner from '@comp/wallet-banner';
import SectionHeader from '@comp/section-header';
import WalletBlockedNotice from '@comp/wallet-blocked-notice';

/**Styles */
import { colors, IconProps } from '@theme';

/**Main Export */
const WalletInfoCard: React.FC = () => {
    const { walletDetails } = useWallet();
    const isWalletBlocked = walletDetails?.payInWalletStatus === 'INACTIVE';

    return (
        <View style={[styles.np_wallet_card_container]}>
            {/* Amount banner */}
            <WalletBanner
                {...{
                    isShowInfo: true,
                    ImageComponent: AddMoneyImage,
                }}
            />

            {isWalletBlocked && (
                <View style={styles.np_blocked_notice}>
                    <WalletBlockedNotice />
                </View>
            )}

            {/* Action button */}
            <View style={styles.np_action_container}>
                {/* Add Money */}
                <TouchableOpacity
                    activeOpacity={0.9}
                    style={[
                        styles.np_action_wrapper,
                        isWalletBlocked && styles.np_action_disabled,
                    ]}
                    disabled={isWalletBlocked}
                    accessibilityRole="button"
                    accessibilityState={{ disabled: isWalletBlocked }}
                    onPress={() => {
                        navigate('WalletOptionsScreen', {
                            type: 'ADD_MONEY',
                        });
                    }}
                >
                    <View style={styles.np_action_card}>
                        <View style={styles.np_action_circle1} />
                        <View style={styles.np_action_circle2} />

                        <View style={styles.np_action_icon}>
                            <AddIcon
                                {...IconProps(20)}
                                fill={colors.np_primary}
                            />
                        </View>
                        <View style={styles.np_action_title_box}>
                            <Text style={styles.np_action_title}>
                                Add Money
                            </Text>
                            <Text style={styles.np_action_subtext}>
                                Add funds to wallet
                            </Text>
                        </View>
                    </View>
                </TouchableOpacity>

                {/* Withdraw Money */}
                <TouchableOpacity
                    activeOpacity={0.9}
                    style={[
                        styles.np_action_wrapper,
                        isWalletBlocked && styles.np_action_disabled,
                    ]}
                    disabled={isWalletBlocked}
                    accessibilityRole="button"
                    accessibilityState={{ disabled: isWalletBlocked }}
                    onPress={() => {
                        navigate('WalletOptionsScreen', {
                            type: 'WITHDRAW',
                        });
                    }}
                >
                    <View style={styles.np_action_card}>
                        <View style={styles.np_action_circle1} />
                        <View style={styles.np_action_circle2} />

                        <View style={styles.np_action_icon}>
                            <WithdrawIcon
                                {...IconProps(18)}
                                fill={colors.np_primary}
                            />
                        </View>

                        <View style={styles.np_action_title_box}>
                            <Text style={styles.np_action_title}>Withdraw</Text>
                            <Text style={styles.np_action_subtext}>
                                Transfer to bank
                            </Text>
                        </View>
                    </View>
                </TouchableOpacity>
            </View>

            {/* Balance Summary */}
            <View style={styles.np_summary_card}>
                <SectionHeader
                    title="Balance Summary"
                    subtitle="Available and reserved funds"
                    style={styles.np_summary_header}
                />
                <View style={styles.np_summary_container}>
                    <View style={styles.np_summary_row}>
                        <View style={styles.np_summary_amount_card}>
                            <View style={styles.np_amount_icon_box}>
                                <WalletBalance
                                    {...IconProps(17)}
                                    fill={colors.np_primary}
                                />
                            </View>
                            <View style={styles.np_summary_action_title_box}>
                                <Text style={styles.np_summary_amount_subtext}>
                                    Wallet balance
                                </Text>
                                <Text>
                                    <RupeeIcon
                                        {...IconProps(10)}
                                        fill={colors.np_primary}
                                    />
                                    <Text
                                        style={styles.np_summary_amount_title}
                                    >
                                        {walletDetails?.payInAvailableBalance ??
                                            0}
                                    </Text>
                                </Text>
                            </View>
                        </View>
                        <View style={styles.np_summary_amount_card}>
                            <View style={styles.np_amount_icon_box_locked}>
                                <LockIcon
                                    {...IconProps(17)}
                                    fill={colors.np_orange}
                                />
                            </View>
                            <View style={styles.np_summary_action_title_box}>
                                <Text style={styles.np_summary_amount_subtext}>
                                    Reserved balance
                                </Text>
                                <Text>
                                    <RupeeIcon
                                        {...IconProps(10)}
                                        fill={colors.np_orange}
                                    />
                                    <Text
                                        style={[
                                            styles.np_summary_amount_title,
                                            { color: colors.np_orange },
                                        ]}
                                    >
                                        {walletDetails?.payInLockedBalance ?? 0}
                                    </Text>
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
};

export default WalletInfoCard;
