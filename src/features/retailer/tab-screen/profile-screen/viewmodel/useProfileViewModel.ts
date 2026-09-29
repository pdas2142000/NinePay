/** React Imports */
import { useState } from 'react';

/** Local Imports */
import {
    useLogoutMutation,
    useUserDetails,
    useUserKycDetails,
} from '../api/profile.query';
import { combineLoading } from '@utils';
import { LogoutPayload } from '../model/profile.model';

/** Context */
import { useAuth } from '@store/auth-session/authSession.selector';
import { useToast } from '@store/toast/toast.selector';

/** Hooks */
import { usePullToRefresh, useScrollHandler } from '@hooks';

/**Library */
import messaging from '@react-native-firebase/messaging';
import DeviceInfo from 'react-native-device-info';
import { useGetSingleDocument } from '@features/retailer/stack-screen/account-details-screen/api/details.query';
import { useUnreadNotificationCount } from '@features/retailer/shared/api/retailerShared.query';

/** Main Export */
const useProfileViewModel = () => {
    const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
    const [modalType, setModalType] = useState<string>('');
    const [isLogoutLoading, setIsLogoutLoading] = useState<boolean>(false);

    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { logout, extractUserData, userId, Role } = useAuth();
    const { showToast } = useToast();

    const { mutateAsync: userLogout } = useLogoutMutation();
    const {
        data: userProfileData,
        isLoading: userProfileLoading,
        refetch: refetchUserProfile,
    } = useUserDetails(userId);
    const {
        data: userKycDetails,
        refetch: kycRefetch,
        isLoading: kycLoading,
    } = useUserKycDetails(userId);
    const {
        data: unreadNotificationData,
        refetch: refetchUnreadNotificationCount,
    } = useUnreadNotificationCount(userId);

    const profileDocumentId = userKycDetails?.documents?.find(
        (doc) => doc.documentType === 'SELFIE',
    )?.documentId;

    const {
        data: profileImage,
        refetch: profileImageRefetch,
        isLoading: profileImageLoading,
    } = useGetSingleDocument(profileDocumentId ?? '');

    const { refreshing, onRefresh } = usePullToRefresh([
        refetchUserProfile,
        kycRefetch,
        profileImageRefetch,
        refetchUnreadNotificationCount,
    ]);

    const userData = {
        userName: extractUserData()?.name || '',
        userEmail: extractUserData()?.email || '',
        userDisplayId: extractUserData()?.['cognito:username'] || null, 
        userRole: Role,
    };

    const handleLogout = async () => {
        if (isLogoutLoading) return;

        setIsLogoutLoading(true);

        try {
            const fcmToken = await messaging().getToken();
            const payload: LogoutPayload = {
                userId: userId ?? '',
                userType: Role ?? '',
                fcmToken,
            };

            await userLogout(payload);
            await messaging().deleteToken();
            showToast('success', 'Logout successful');
        } catch (error) {
            console.error('Logout API failed:', error);
        } finally {
            // Keep the spinner visible until persisted session cleanup finishes.
            await logout();
        }
    };

    const appVersion = DeviceInfo.getVersion().split('-')[0];

    return {
        isModalVisible,
        setIsModalVisible,
        modalType,
        setModalType,
        scrollY,
        onScroll,
        scrollRef,
        handleLogout,
        userData,
        userProfileData,
        isUserProfileLoading: userProfileLoading,
        refreshing,
        onRefresh,
        isLogoutLoading,
        profileImage,
        isProfileImageLoading: combineLoading(kycLoading, profileImageLoading),
        appVersion,
        unreadNotificationCount: unreadNotificationData?.unreadCount ?? 0,
    };
};

export default useProfileViewModel;
