/** React Imports */
import { useState } from 'react';

/** Local Imports */
import {
    useLogoutMutation,
    useUserDetails,
    useUserKycDetails,
} from '@services/content/profile/profile.query';

/** Context */
import { useAuth } from '@store/auth-session/authSession.selector';

/** Hooks */
import useScrollHandler from '@hooks/useScrollHandler';
import { usePullToRefresh } from '@hooks/usePullToRefresh';

/**Liabary */
import messaging from '@react-native-firebase/messaging';
import { useGetSingleDocument } from '@services/content/user-profile/userProfile.query';
import combineLoading from '../../utils/combineLoading';
import DeviceInfo from 'react-native-device-info';
import { LogoutPayload } from '@models/content-models/profile/profile.model';
import { useToast } from '@store/toast/toast.selector';

/** Main Export */ const useProfileViewModels = () => {
    const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
    const [modalType, setModalType] = useState<string>('');

    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { logout, extractUserData, userId, Role } = useAuth();
    const { showToast } = useToast();

    const { mutate: userLogout, isPending: isLogoutLoading } =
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
            const payload: LogoutPayload = {
                userId: userId ?? '',
                userType: Role ?? '',
                fcmToken,
            };
            userLogout(payload, {
                onSuccess: async () => {
                    await messaging().deleteToken();
                    showToast('success', 'Logout successful');
                    logout();
                },
                onError: () => {
                    logout();
                },
            });
        } catch (error) {
            logout();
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
