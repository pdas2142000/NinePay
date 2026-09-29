/**React Imports */
import React from 'react';
import { Pressable, Text, TouchableOpacity, View } from 'react-native';
import { Pressable as GesturePressable } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**Local Import */
import { HomeHeaderStyles as styles } from './styles';
import { navigate } from '@navigation/navigationService';
import { useUserKycDetails } from '@features/retailer/tab-screen/profile-screen/api/profile.query';
import { combineLoading } from '@utils';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';

/**Components */
import ImageBox from '@comp/image-box';
import Spinner from '@comp/spinner';

/**Icons */
import SupportIcon from '@svgs/support.svg';
import BellIcon from '@svgs/bell.svg';
import UserImage from '@images/user.svg';

/**Styles */
import { colors, IconProps, ms } from '@theme';
import { useGetSingleDocument } from '@features/retailer/stack-screen/account-details-screen/api/details.query';
import { useUnreadNotificationCount } from '@features/retailer/shared/api/retailerShared.query';

/**Main Export */
const HomeHeader: React.FC = () => {
    const insets = useSafeAreaInsets();
    const { extractUserData, userId } = useAuth();
    const Name = extractUserData()?.name;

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

    return (
        <View
            style={[
                styles.np_header_container,
                {
                    minHeight: ms(62) + insets.top,
                    paddingTop: insets.top + ms(9),
                },
            ]}
        >
            <Pressable
                style={styles.np_profile_button}
                onPress={() => navigate('ProfileScreen')}
                accessibilityRole="button"
                accessibilityLabel="Open profile"
            >
                <View style={styles.np_image_frame}>
                    <View style={styles.np_image_box}>
                        {isProfileImageLoading ? (
                            <Spinner size={18} />
                        ) : (
                            <ImageBox
                                source={profileImage}
                                resizeMode="cover"
                                FallbackIcon={UserImage}
                                fallbackIconSize={36}
                            />
                        )}
                    </View>
                    <View style={styles.np_online_dot} />
                </View>
                <View style={styles.np_greeting_box}>
                    <Text style={styles.np_greeting_label}>WELCOME BACK</Text>
                    <Text style={styles.np_header_name} numberOfLines={1}>
                        {Name || 'NinePay User'}
                    </Text>
                </View>
            </Pressable>

            <View style={styles.np_header_actions}>
                <GesturePressable
                    onPress={() => navigate('ContactUsScreen')}
                    style={({ pressed }) => [
                        styles.np_action_button,
                        { opacity: pressed ? 0.75 : 1 },
                    ]}
                    accessibilityRole="button"
                    accessibilityLabel="Contact support"
                >
                    <View pointerEvents="none">
                        <SupportIcon
                            {...IconProps(17)}
                            fill={colors.np_primary}
                        />
                    </View>
                </GesturePressable>
                <View style={styles.np_action_divider} />
                <TouchableOpacity
                    activeOpacity={0.75}
                    onPress={() => navigate('NotificationScreen')}
                    style={styles.np_action_button}
                    accessibilityRole="button"
                    accessibilityLabel={
                        unreadNotificationCount > 0
                            ? `Notifications, ${unreadNotificationCount} unread`
                            : 'Notifications'
                    }
                >
                    <BellIcon {...IconProps(17)} fill={colors.np_primary} />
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
        </View>
    );
};

export default HomeHeader;
