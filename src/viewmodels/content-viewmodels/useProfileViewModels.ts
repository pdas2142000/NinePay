/** React Imports */
import { useState } from 'react';

/** Local Imports */
import { useAuth } from '../../context/auth-context/AuthContext';
import { useUserDetails } from '../../services/content/profile/profile.query';

/** Hooks */
import useScrollHandler from '@hooks/useScrollHandler';
import { usePullToRefresh } from '@hooks/usePullToRefresh';

/** Main Export */
const useProfileViewModels = () => {
    const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
    const [modalType, setModalType] = useState<string>('');

    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { logout } = useAuth();
    const { extractUserData, userId } = useAuth();
    const {
        data: userProfileData,
        isLoading: userProfileLoading,
        refetch: refetchUserProfile,
    } = useUserDetails(userId);
    const { refreshing, onRefresh } = usePullToRefresh([refetchUserProfile]);

    const userData = {
        userName: extractUserData()?.name || '',
        userEmail: extractUserData()?.email || '',
        userDisplayId: extractUserData()?.['cognito:username'] || null,
        userRole: extractUserData()?.['cognito:groups']
            ? extractUserData()?.['cognito:groups'][0]
            : '',
    };

    return {
        isModalVisible,
        setIsModalVisible,
        modalType,
        setModalType,
        scrollY,
        onScroll,
        scrollRef,
        logout,
        userData,
        userProfileData,
        isLoading: userProfileLoading,
        refreshing,
        onRefresh,
    };
};

export default useProfileViewModels;
