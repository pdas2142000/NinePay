import useScrollHandler from '@hooks/useScrollHandler';
import { NotificationType } from '@models/content-models/notification/notification.model';
import { useState } from 'react';

const useNotification = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const [showModal, setShowModal] = useState<boolean>(false);
    const [notificationData, setNotificationData] =
        useState<NotificationType | null>(null);

    const openModal = (data: NotificationType) => {
        setShowModal(true);
        setNotificationData(data);
    };

    return {
        scrollY,
        onScroll,
        scrollRef,
        showModal,
        notificationData,
        setShowModal,
        openModal,
    };
};

export default useNotification;
