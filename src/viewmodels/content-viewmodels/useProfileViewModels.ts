import { useState } from 'react';
import { useAuth } from '../../context/auth-context/AuthContext';
import useScrollHandler from '../../hooks/useScrollHandler';

const useProfileViewModels = () => {
    const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
    const [modalType, setModalType] = useState<string>('');

    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    const { logout } = useAuth();

    return {
        isModalVisible,
        setIsModalVisible,
        modalType,
        setModalType,
        scrollY,
        onScroll,
        scrollRef,
        logout,
    };
};

export default useProfileViewModels;
