import { useAuth } from '@context/auth-context/AuthContext';
import { usePullToRefresh } from '@hooks/usePullToRefresh';
import useScrollHandler from '@hooks/useScrollHandler';
import {
    NotificationItem,
    NotificationResponse,
} from '@models/content-models/notification/notification.model';
import {
    useNotification,
    useReadAllNotification,
    useReadSingleNotification,
} from '@services/content/notification/notification.query';
import { useState } from 'react';
import Notification from '@svgs/bell-notification.svg';
import { useInvalidateQueries } from '@hooks/useInvalidateQueries';
import { queryKeys } from '@services/config/queryKeys';
import { useToast } from '@context/toast-context/ToastContext';

const useNotificationViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const [showModal, setShowModal] = useState<boolean>(false);
    const [notificationData, setNotificationData] =
        useState<NotificationItem | null>(null);
    const [readingId, setReadingId] = useState<string | null>(null);

    const { userId } = useAuth();
    const { invalidate } = useInvalidateQueries();
    const { showToast } = useToast();

    const {
        data: notification,
        isLoading,
        isError,
        refetch,
    } = useNotification(userId);

    const { refreshing, onRefresh } = usePullToRefresh([refetch]);

    const { mutate: readAllNotification, isPending } = useReadAllNotification();
    const { mutate: readSingleNotification } = useReadSingleNotification();

    /**
     * Notification Response Data With Icon
     */
    const notificationResponseData: NotificationResponse | undefined =
        notification && {
            ...notification,
            data: notification.data.map((item) => ({
                ...item,
                Icon: Notification,
            })),
        };

    const hasUnreadNotifications =
        notification?.data?.some((item) => !item.read) ?? false;

    const openModal = (data: NotificationItem) => {
        setReadingId(data.notificationId);
        readSingleNotification(
            {
                userId: userId!,
                notificationId: data.notificationId,
            },
            {
                onSuccess: async () => {
                    setReadingId(null);
                    await invalidate(queryKeys.NotificationKey(userId ?? ''));

                    setNotificationData(data);
                    setShowModal(true);
                },
                onError: (error) => {
                    showToast(
                        'error',
                        error.message ?? 'Failed to read, try again.',
                    );
                },
            },
        );
    };

    const ReadAll = () => {
        readAllNotification(userId!, {
            onSuccess: async () => {
                await invalidate(queryKeys.NotificationKey(userId ?? ''));
            },
        });
    };

    return {
        scrollY,
        onScroll,
        scrollRef,
        showModal,
        notificationData,
        setShowModal,
        openModal,
        refreshing,
        onRefresh,
        isLoading,
        isError,
        notification: notificationResponseData,
        ReadAll,
        readAllPending: isPending,
        hasUnreadNotifications,
        readingId,
    };
};

export default useNotificationViewModel;
