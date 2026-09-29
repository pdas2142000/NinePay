/**React Imports */
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/**Local Import */
import { HomeBannerStyles as styles } from './styles';
import { navigate } from '@navigation/navigationService';
import { PendingWalletContentProps } from '../../model/home.model';

/**Context */
import { useWallet } from '@store/wallet/wallet.selector';
import { useAuth } from '@store/auth-session/authSession.selector';
// import { useToast } from '@store/toast/toast.selector';

/**Components */
import AnimateView from '@comp/animate-view';
import { useUnreadNotificationCount } from '@features/retailer/shared/api/retailerShared.query';

/**Icons */
// import LanguageIcon from '@svgs/language.svg';
import NotificationIcon from '@svgs/bell-notification.svg';
import WalletIcon from '@svgs/wallet.svg';
import UploadDocumentIcon from '@svgs/document-fill.svg';
import PendingIcon from '@svgs/pending.svg';
import ErrorIcon from '@svgs/error-cross.svg';

/**Styles */
import { colors, IconProps } from '@theme';

const PendingWalletContent: React.FC<PendingWalletContentProps> = ({
    shouldAnimate,
    WalletStatus,
}) => {
    const { walletDetails } = useWallet();
    const { userId } = useAuth();
    const { data: unreadNotificationData } =
        useUnreadNotificationCount(userId);
    const unreadNotificationCount = unreadNotificationData?.unreadCount ?? 0;
    // const { showToast } = useToast();
    const status = walletDetails?.walletUserStatus ?? WalletStatus;

    const isDetailsSubmitted = status === 'DETAILS_SUBMITTED';
    const isUnderReview = status === 'UNDER_REVIEW';
    const isRejected = status === 'REJECTED';
    const isError = !status || isRejected;

    const content = isDetailsSubmitted
        ? {
              label: 'ACTION REQUIRED',
              title: 'Complete your verification',
              description:
                  'Upload your KYC documents to activate your wallet securely.',
              action: 'Upload documents',
          }
        : isUnderReview
        ? {
              label: 'VERIFICATION IN PROGRESS',
              title: 'Your wallet is under review',
              description:
                  'We are verifying your details. You will be notified once your wallet is ready.',
              action: undefined,
          }
        : isRejected
        ? {
              label: 'VERIFICATION REJECTED',
              title: 'Your wallet verification was rejected',
              description:
                  'Please contact support for help with your wallet verification.',
              action: 'Activate wallet',
          }
        : isError
        ? {
              label: 'TEMPORARILY UNAVAILABLE',
              title: 'We could not load your wallet',
              description:
                  'Please try again in a few moments. Your account details are safe.',
              action: undefined,
          }
        : {
              label: 'GET STARTED',
              title: 'Activate your digital wallet',
              description:
                  'Set up your secure wallet to add money and make payments instantly.',
              action: 'Activate wallet',
          };

    return (
        <>
            <View style={styles.np_wallet_not_active}>
                {/* <TouchableOpacity
                    activeOpacity={0.8}
                    style={styles.np_btn_box}
                    onPress={() =>
                        showToast('info', 'Language selection is coming soon')
                    }
                    accessibilityRole="button"
                    accessibilityLabel="Change language"
                >
                    <LanguageIcon {...IconProps(18)} fill={colors.np_white} />
                </TouchableOpacity> */}
                <TouchableOpacity
                    onPress={() => navigate('NotificationScreen')}
                    activeOpacity={0.8}
                    style={styles.np_btn_box}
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

            <AnimateView
                delay={shouldAnimate ? 350 : 0}
                duration={shouldAnimate ? 500 : 0}
                translateY={shouldAnimate ? 20 : 0}
                opacityValue={1}
                style={styles.np_pending_content}
            >
                <View style={styles.np_pending_card}>
                    <View style={styles.np_pending_status_row}>
                        <View
                            style={[
                                styles.np_pending_status_icon,
                                isError && styles.np_pending_status_icon_error,
                            ]}
                        >
                            {isError ? (
                                <ErrorIcon
                                    {...IconProps(12)}
                                    fill={colors.np_white}
                                />
                            ) : (
                                <PendingIcon
                                    {...IconProps(12)}
                                    fill={colors.np_white}
                                />
                            )}
                        </View>
                        <Text style={styles.np_pending_status_label}>
                            {content.label}
                        </Text>
                    </View>

                    <Text style={styles.np_pending_title}>{content.title}</Text>
                    <Text style={styles.np_pending_description}>
                        {content.description}
                    </Text>

                    {content.action && (
                        <TouchableOpacity
                            activeOpacity={0.75}
                            style={styles.np_pending_action}
                            onPress={() => navigate('SetupYourWalletScreen')}
                            accessibilityRole="button"
                            accessibilityLabel={content.action}
                        >
                            <Text style={styles.np_pending_action_text}>
                                {content.action}
                            </Text>
                            <View style={styles.np_pending_action_icon}>
                                {isDetailsSubmitted ? (
                                    <UploadDocumentIcon
                                        {...IconProps(15)}
                                        fill={colors.np_white}
                                    />
                                ) : (
                                    <WalletIcon
                                        {...IconProps(15)}
                                        fill={colors.np_white}
                                    />
                                )}
                            </View>
                        </TouchableOpacity>
                    )}
                </View>
            </AnimateView>
        </>
    );
};

export default PendingWalletContent;
