import React from 'react';
import { Pressable, Text, TouchableOpacity, View } from 'react-native';

import { HomeHeaderStyles as styles } from './styles';
import { colors, IconProps } from '@theme';
import { navigate } from '@navigation/navigationService';
import { useAuth } from '@store/auth-session/authSession.selector';
import { useToast } from '@store/toast/toast.selector';
import { useUserKycDetails } from '@features/retailer/tab-screen/profile-screen/api/profile.query';
import { useGetSingleDocument } from '@features/retailer/stack-screen/details-screen/api/details.query';
import { combineLoading } from '@utils';

import ImageBox from '@comp/image-box';
import Spinner from '@comp/spinner';

import SupportIcon from '@svgs/support.svg';
import BellIcon from '@svgs/bell.svg';
import LanguageIcon from '@svgs/language.svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ms } from '@theme';

const HomeHeader: React.FC = () => {
    const insets = useSafeAreaInsets();
    const { extractUserData, userId } = useAuth();
    const { showToast } = useToast();
    const firstName = extractUserData()?.name?.trim().split(/\s+/)[0] || '';

    const { data: userKycDetails, isLoading: kycLoading } =
        useUserKycDetails(userId);
    const profileDocumentId = userKycDetails?.documents?.find(
        (document) => document.documentType === 'SELFIE',
    )?.documentId;
    const { data: profileImage, isLoading: profileImageLoading } =
        useGetSingleDocument(profileDocumentId ?? '');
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
                                fallbackSource={require('@images/user.png')}
                            />
                        )}
                    </View>
                    <View style={styles.np_online_dot} />
                </View>
                <View style={styles.np_greeting_box}>
                    <Text style={styles.np_greeting_label}>WELCOME BACK</Text>
                    <Text style={styles.np_header_name} numberOfLines={1}>
                        {firstName || 'NinePay User'}
                    </Text>
                </View>
            </Pressable>

            <View style={styles.np_header_actions}>
                <TouchableOpacity
                    activeOpacity={0.75}
                    onPress={() =>
                        showToast(
                            'info',
                            'Language selection is coming soon',
                        )
                    }
                    style={styles.np_action_button}
                    accessibilityRole="button"
                    accessibilityLabel="Change language"
                >
                    <LanguageIcon
                        {...IconProps(17)}
                        fill={colors.np_primary}
                    />
                </TouchableOpacity>
                <View style={styles.np_action_divider} />
                <TouchableOpacity
                    activeOpacity={0.75}
                    onPress={() => navigate('ContactUsScreen')}
                    style={styles.np_action_button}
                    accessibilityRole="button"
                    accessibilityLabel="Contact support"
                >
                    <SupportIcon
                        {...IconProps(17)}
                        fill={colors.np_primary}
                    />
                </TouchableOpacity>
                <View style={styles.np_action_divider} />
                <TouchableOpacity
                    activeOpacity={0.75}
                    onPress={() => navigate('NotificationScreen')}
                    style={styles.np_action_button}
                    accessibilityRole="button"
                    accessibilityLabel="Notifications"
                >
                    <BellIcon {...IconProps(17)} fill={colors.np_primary} />
                    <View style={styles.np_notification_dot} />
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default HomeHeader;
