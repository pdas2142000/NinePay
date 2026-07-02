/** React Imports */
import { useState } from 'react';

/** Local Imports */
import {
    useLogoutMutation,
    useUserDetails,
    useUserKycDetails,
} from '@services/content/profile/profile.query';

/** Context */
import { useAuth } from '@context/auth-context/AuthContext';

/** Hooks */
import useScrollHandler from '@hooks/useScrollHandler';
import { usePullToRefresh } from '@hooks/usePullToRefresh';

/**Liabary */
import messaging from '@react-native-firebase/messaging';
import { useGetSingleDocument } from '@services/auth/auth.query';
import combineLoading from '../../utils/combineLoading';
import DeviceInfo from 'react-native-device-info';

/** Main Export */ const useProfileViewModels = () => {
    const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
    const [modalType, setModalType] = useState<string>('');
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { logout } = useAuth();
    const { extractUserData, userId, Role } = useAuth();

    const { mutateAsync: userLogout, isPending: isLogoutLoading } =
        useLogoutMutation();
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
    ]);

    const userData = {
        userName: extractUserData()?.name || '',
        userEmail: extractUserData()?.email || '',
        userDisplayId: extractUserData()?.['cognito:username'] || null,
        userRole: Role,
    };

    const handleLogout = async () => {
        try {
            const fcmToken = await messaging().getToken();
            await userLogout({
                userId: userId ?? '',
                userType: Role ?? '',
                fcmToken,
            });
            try {
                await messaging().deleteToken();
            } catch (error) {
                console.warn('Failed to delete FCM token:', error);
            }
            logout();
        } catch (error) {
            console.error('Logout API failed:', error);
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
        isLoading: userProfileLoading,
        refreshing,
        onRefresh,
        isLogoutLoading,
        profileImage,
        isProfileImageLoading: combineLoading(kycLoading, profileImageLoading),
        appVersion,
    };
};

export default useProfileViewModels;
