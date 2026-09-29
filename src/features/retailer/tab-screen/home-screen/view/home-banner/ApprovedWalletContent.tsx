/**React Imports */
import React, { useCallback, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/**Local Import */
import { HomeBannerStyles as styles } from './styles';
import { navigate } from '@navigation/navigationService';
import { useUserKycDetails } from '@features/retailer/tab-screen/profile-screen/api/profile.query';
import { combineLoading } from '@utils';

/**Context */
import { useWallet } from '@store/wallet/wallet.selector';
import { useAuth } from '@store/auth-session/authSession.selector';

/**Components */
import AnimateView from '@comp/animate-view';
import ImageBox from '@comp/image-box';
import Pulse from '@comp/pulse';
import Spinner from '@comp/spinner';
import WalletBlockedNotice from '@comp/wallet-blocked-notice';

/**Icons */
import RupeeIcon from '@svgs/rupee.svg';
import ViewIcon from '@svgs/view.svg';
import ViewSlashIcon from '@svgs/view-slash.svg';
import NotificationIcon from '@svgs/bell-notification.svg';
import ReservedIcon from '@svgs/reserved-balance.svg';
import ShieldCheckIcon from '@svgs/shield-check.svg';
import PlusIcon from '@svgs/plus-small.svg';
import AddMoneyImage from '@images/add-money.svg';
import UserImage from '@images/user.svg';

/**Styles */
import { colors, IconProps } from '@theme';
import { useGetSingleDocument } from '@features/retailer/stack-screen/account-details-screen/api/details.query';
import { useUnreadNotificationCount } from '@features/retailer/shared/api/retailerShared.query';

interface ApprovedWalletContentProps {
    shouldAnimate: boolean;
}

const ApprovedWalletContent: React.FC<ApprovedWalletContentProps> = ({
    shouldAnimate,
}) => {
    const { walletDetails } = useWallet();
    const isWalletBlocked = walletDetails?.payInWalletStatus === 'INACTIVE';
    const { Role, userId } = useAuth();
    const [showAmount, setShowAmount] = useState(true);

    const { data: userKycDetails, isLoading: kycLoading } =
        useUserKycDetails(userId);

    const profileDocumentId = userKycDetails?.documents?.find(
        (document) => document.documentType === 'SELFIE',
    )?.documentId;

    const { data: profileImage, isLoading: profileImageLoading } =
        useGetSingleDocument(profileDocumentId ?? '');
    const { data: unreadNotificationData } =
        useUnreadNotificationCount(userId);
    const unreadNotificationCount = unreadNotificationData?.unreadCount ?? 0;

    const isProfileImageLoading = combineLoading(
        kycLoading,
        profileImageLoading,
    );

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
                        style={styles.np_banner_profile_button}
                        onPress={() => navigate('ProfileScreen')}
                        accessibilityRole="button"
                        accessibilityLabel="Open profile"
                    >
                        <View style={styles.np_banner_profile_image}>
                            {isProfileImageLoading ? (
                                <Spinner size={16} />
                            ) : (
                                <ImageBox
                                    source={profileImage}
                                    resizeMode="cover"
                                    FallbackIcon={UserImage}
                                    fallbackIconSize={36}
                                />
                            )}
                        </View>
                        <View style={styles.np_banner_profile_status} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={styles.np_icon_button}
                        onPress={() => navigate('NotificationScreen')}
                        accessibilityRole="button"
                        accessibilityLabel={
                            unreadNotificationCount > 0
                                ? `Notifications, ${unreadNotificationCount} unread`
                                : 'Notifications'
                        }
                    >
                        <NotificationIcon
                            {...IconProps(18)}
                            fill={colors.np_white}
                        />
                        {unreadNotificationCount > 0 && (
                            <View style={styles.np_notification_badge}>
                                <Text
                                    numberOfLines={1}
                                    style={styles.np_notification_badge_text}
                                >
                                    {unreadNotificationCount}
                                </Text>
                            </View>
                        )}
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
                        <RupeeIcon {...IconProps(19)} fill={colors.np_white} />
                        <Text
                            style={styles.np_balance_amount}
                            numberOfLines={1}
                            adjustsFontSizeToFit
                            minimumFontScale={0.65}
                        >
                            {!showAmount
                                ? Number(
                                      walletDetails?.payInAvailableBalance ?? 0,
                                  ).toLocaleString('en-IN')
                                : '*****'}
                        </Text>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            style={styles.np_balance_visibility}
                            onPress={toggleAmount}
                            accessibilityRole="button"
                            accessibilityLabel={
                                !showAmount ? 'Hide balance' : 'Show balance'
                            }
                        >
                            {!showAmount ? (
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
                    <AddMoneyImage width="100%" height="100%" />
                </View>
            </AnimateView>

            <AnimateView
                delay={shouldAnimate ? 460 : 0}
                duration={shouldAnimate ? 400 : 0}
                translateY={shouldAnimate ? 12 : 0}
                opacityValue={1}
                initialScale={shouldAnimate ? 0.97 : 1}
                style={[
                    styles.np_footer_action,
                    isWalletBlocked && styles.np_blocked_footer,
                ]}
            >
                {isWalletBlocked ? (
                    <WalletBlockedNotice />
                ) : (
                    <View style={styles.np_footer_row}>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            style={styles.np_primary_action}
                            onPress={() =>
                                navigate('WalletOptionsScreen', {
                                    type: 'ADD_MONEY',
                                })
                            }
                            accessibilityRole="button"
                            accessibilityLabel="Add money"
                        >
                            <Text style={styles.np_primary_action_text}>
                                Add Money
                            </Text>
                            <View style={styles.np_primary_action_icon}>
                                <PlusIcon
                                    {...IconProps(22)}
                                    fill={colors.np_white}
                                />
                            </View>
                        </TouchableOpacity>
                        <View style={styles.np_role_badge}>
                            <Pulse
                                size={5}
                                color={colors.np_green_light}
                                duration={1500}
                            />
                            <Text style={styles.np_role_text}>
                                {Role?.toLocaleLowerCase()}
                            </Text>
                        </View>
                    </View>
                )}
            </AnimateView>
        </View>
    );
};

export default ApprovedWalletContent;
