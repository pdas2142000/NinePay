import { useState } from 'react';
import { useAuth } from '../../context/auth-context/AuthContext';
import useScrollHandler from '../../hooks/useScrollHandler';

const useProfileViewModels = () => {
    const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
    const [modalType, setModalType] = useState<string>('');

    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    const { logout } = useAuth();
    const { extractUserData } = useAuth();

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
    };
};

export default useProfileViewModels;
