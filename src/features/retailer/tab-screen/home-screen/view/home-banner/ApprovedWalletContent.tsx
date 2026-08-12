import React, { useCallback, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import { HomeBannerStyles as styles } from './styles';
import { colors, IconProps } from '@theme';
import { navigate } from '@navigation/navigationService';
import { useWallet } from '@store/wallet/wallet.selector';
import { useAuth } from '@store/auth-session/authSession.selector';
import { useToast } from '@store/toast/toast.selector';

import AnimateView from '@comp/animate-view';
import ImageBox from '@comp/image-box';
import Pulse from '@comp/pulse';

import RupeeIcon from '@svgs/rupee.svg';
import ViewIcon from '@svgs/view.svg';
import ViewSlashIcon from '@svgs/view-slash.svg';
import LanguageIcon from '@svgs/language.svg';
import NotificationIcon from '@svgs/bell.svg';
import ReservedIcon from '@svgs/reserved-balance.svg';
import ShieldCheckIcon from '@svgs/shield-check.svg';
import PlusIcon from '@svgs/plus-small.svg';

interface ApprovedWalletContentProps {
    shouldAnimate: boolean;
}

const ApprovedWalletContent: React.FC<ApprovedWalletContentProps> = ({
    shouldAnimate,
}) => {
    const { walletDetails } = useWallet();
    const { Role } = useAuth();
    const { showToast } = useToast();
    const [showAmount, setShowAmount] = useState(true);

    const toggleAmount = useCallback(() => {
        setShowAmount((isVisible) => !isVisible);
    }, []);

    return (
        <View style={styles.np_wallet_content}>
            <AnimateView
                delay={shouldAnimate ? 120 : 0}
                duration={shouldAnimate ? 400 : 0}
                translateY={shouldAnimate ? 10 : 0}
                opacityValue={1}
            >
                <View style={styles.np_banner_header}>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={styles.np_icon_button}
                        onPress={() =>
                            showToast(
                                'info',
                                'Language selection is coming soon',
                            )
                        }
                        accessibilityRole="button"
                        accessibilityLabel="Change language"
                    >
                        <LanguageIcon
                            {...IconProps(18)}
                            fill={colors.np_white}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={styles.np_icon_button}
                        onPress={() => navigate('NotificationScreen')}
                        accessibilityRole="button"
                        accessibilityLabel="Notifications"
                    >
                        <NotificationIcon
                            {...IconProps(18)}
                            fill={colors.np_white}
                        />
                    </TouchableOpacity>
                </View>
            </AnimateView>

            <AnimateView
                delay={shouldAnimate ? 280 : 0}
                duration={shouldAnimate ? 450 : 0}
                translateY={shouldAnimate ? 14 : 0}
                opacityValue={1}
                style={styles.np_balance_section}
            >
                <View style={styles.np_balance_copy}>
                    <View style={styles.np_balance_label_row}>
                        <ShieldCheckIcon {...IconProps(13)} fill="#A7F3D0" />
                        <Text style={styles.np_balance_label}>
                            Total wallet balance
                        </Text>
                    </View>
                    <View style={styles.np_balance_row}>
                        <RupeeIcon {...IconProps(21)} fill={colors.np_white} />
                        <Text style={styles.np_balance_amount}>
                            {showAmount
                                ? Number(
                                      walletDetails?.payInTotalBalance ?? 0,
                                  ).toLocaleString('en-IN')
                                : '*****'}
                        </Text>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            style={styles.np_balance_visibility}
                            onPress={toggleAmount}
                            accessibilityRole="button"
                            accessibilityLabel={
                                showAmount ? 'Hide balance' : 'Show balance'
                            }
                        >
                            {showAmount ? (
                                <ViewSlashIcon
                                    {...IconProps(16)}
                                    fill={colors.np_white}
                                />
                            ) : (
                                <ViewIcon
                                    {...IconProps(16)}
                                    fill={colors.np_white}
                                />
                            )}
                        </TouchableOpacity>
                    </View>
                    <View style={styles.np_reserved_badge}>
                        <ReservedIcon
                            {...IconProps(13)}
                            fill={colors.np_white}
                        />
                        <Text style={styles.np_reserved_text}>
                            Including Reserved Amount
                        </Text>
                    </View>
                </View>
                <View style={styles.np_wallet_artwork} pointerEvents="none">
                    <ImageBox
                        source={require('@images/add-money.png')}
                        resizeMode="contain"
                    />
                </View>
            </AnimateView>

            <AnimateView
                delay={shouldAnimate ? 460 : 0}
                duration={shouldAnimate ? 400 : 0}
                translateY={shouldAnimate ? 12 : 0}
                opacityValue={1}
                initialScale={shouldAnimate ? 0.97 : 1}
                style={styles.np_footer_action}
            >
                <View style={styles.np_footer_row}>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={styles.np_primary_action}
                        onPress={() => navigate('AddMoneyOptionsScreen')}
                        accessibilityRole="button"
                        accessibilityLabel="Add money"
                    >
                        <Text style={styles.np_primary_action_text}>
                            Add Money
                        </Text>
                        <View style={styles.np_primary_action_icon}>
                            <PlusIcon
                                {...IconProps(18)}
                                fill={colors.np_white}
                            />
                        </View>
                    </TouchableOpacity>
                    <View style={styles.np_role_badge}>
                        <Pulse size={5} color="#7CFF9B" duration={1500} />
                        <Text style={styles.np_role_text}>
                            {Role?.toLocaleLowerCase()}
                        </Text>
                    </View>
                </View>
            </AnimateView>
        </View>
    );
};

export default ApprovedWalletContent;
