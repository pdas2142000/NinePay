/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';

/**Local Import */
import { WalletInfoCardStyle as styles } from './WalletInfoCardStyle';
import useWalletViewModel from '@viewmodels/content-viewmodels/useWalletViewModel';
import { colors, IconProps } from '../../../../../theme';
import { navigate } from '../../../../../navigation/navigationService';

/**Icons */
import ViewIcon from '@svgs/view.svg';
import ViewSlashIcon from '@svgs/view_slash.svg';
import RupeeIcon from '@svgs/rupee.svg';
import AddIcon from '@svgs/wallet/add.svg';
import WithdrawIcon from '@svgs/wallet/withdraw.svg';
import InfoIcon from '@svgs/info.svg';
import WalletBalance from '@svgs/wallet/payout-balance.svg';
import LockIcon from '@svgs/lock.svg';

/**Liabary */
import LinearGradient from 'react-native-linear-gradient';

/**Components */
import ImageBox from '@comp/image-box/ImageBox';
import Pulse from '@comp/pluse/Pluse';
import { useToast } from '@context/toast-context/ToastContext';

/**Main Export */
const WalletInfoCard: React.FC = () => {
    const { isBalanceVisible, handleToggleBalance, walletDetails } =
        useWalletViewModel();
    const { showToast } = useToast();
    console.log('object', walletDetails?.payInLockedBalance);

    return (
        <View style={[styles.np_wallet_card_container]}>
            {/* Amount banner */}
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
                        <Pulse size={5} color="#7CFF9B" />
                        <Text style={styles.np_available_text}>Active</Text>
                    </View>
                </View>
                <View style={styles.np_banner_right}>
                    <ImageBox
                        source={require('@images/add-money.png')}
                        resizeMode="contain"
                    />
                </View>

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
            </LinearGradient>

            {/* Action button */}
            <View style={styles.np_action_container}>
                {/* Add Money */}
                <TouchableOpacity
                    activeOpacity={0.9}
                    style={styles.np_action_wrapper}
                    onPress={() => {
                        navigate('AddMoneyOptionsScreen');
                    }}
                >
                    <LinearGradient
                        colors={[
                            colors.np_primary_dark,
                            colors.np_primary,
                            colors.np_secondary,
                        ]}
                        locations={[0, 0.55, 1]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.np_action_card}
                    >
                        <View style={styles.np_action_circle1} />
                        <View style={styles.np_action_circle2} />

                        <View style={styles.np_action_icon}>
                            <AddIcon
                                {...IconProps(20)}
                                fill={colors.np_white}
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
                    </LinearGradient>
                </TouchableOpacity>

                {/* Withdraw Money */}
                <TouchableOpacity
                    activeOpacity={0.9}
                    style={styles.np_action_wrapper}
                    onPress={() => {
                        // navigate('WalletFundsScreen');
                        showToast('info', 'Work in progress');
                    }}
                >
                    <LinearGradient
                        colors={[
                            colors.np_primary_dark,
                            colors.np_primary,
                            colors.np_secondary,
                        ]}
                        locations={[0, 0.55, 1]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.np_action_card}
                    >
                        <View style={styles.np_action_circle1} />
                        <View style={styles.np_action_circle2} />

                        <View style={styles.np_action_icon}>
                            <WithdrawIcon
                                {...IconProps(20)}
                                fill={colors.np_white}
                            />
                        </View>

                        <View style={styles.np_action_title_box}>
                            <Text style={styles.np_action_title}>Withdraw</Text>
                            <Text style={styles.np_action_subtext}>
                                Transfer to bank
                            </Text>
                        </View>
                    </LinearGradient>
                </TouchableOpacity>
            </View>

            {/* Balance Summary */}
            <View style={styles.np_summary_card}>
                <View style={styles.np_summary_header}>
                    <Text style={styles.np_summary_title}>Balance Summary</Text>
                </View>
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

                    <View style={styles.np_summary_note}>
                        <InfoIcon
                            {...IconProps(15)}
                            fill={colors.np_secondary}
                        />
                        <Text style={styles.np_summary_note_text}>
                            Locked balance can be unlocked anytime before
                            investing.
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );
};

export default WalletInfoCard;
