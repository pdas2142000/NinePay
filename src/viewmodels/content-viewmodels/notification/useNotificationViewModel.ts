/**React Imports */
import { useState } from 'react';

/*Context */
import { useToast } from '@context/toast-context/ToastContext';
import { useAuth } from '@context/auth-context/AuthContext';

/**Hooks */
import { usePullToRefresh } from '@hooks/usePullToRefresh';
import useScrollHandler from '@hooks/useScrollHandler';
import { useInvalidateQueries } from '@hooks/useInvalidateQueries';

/**Local Imports */
import {
    NotificationItem,
    NotificationResponse,
} from '@models/content-models/notification/notification.model';

/**Service */
import {
    useDeleteAllNotification,
    useDeleteSingleNotification,
    useNotification,
    useReadAllNotification,
    useReadSingleNotification,
} from '@services/content/notification/notification.query';
import { queryKeys } from '@services/config/queryKeys';

/**Icons */
import Notification from '@svgs/bell-notification.svg';

/**Main export */
const useNotificationViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const [showModal, setShowModal] = useState<boolean>(false);
    const [notificationData, setNotificationData] =
        useState<NotificationItem | null>(null);
    const [readingId, setReadingId] = useState<string | null>(null);
    const [modalType, setModalType] = useState<string | null>(null);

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
    const { mutate: deleteSingleNotification, isPending: isDeletePending } =
        useDeleteSingleNotification();
    const { mutate: deleteAllNotification, isPending: isDeleteAllPending } =
        useDeleteAllNotification();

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

    /**
     * Has Unread Notification
     */
    const hasUnreadNotifications =
        notification?.data?.some((item) => !item.read) ?? false;

    /**
     * Open Modal
     * @param data
     * @param type
     */
    const openModal = (
        data: NotificationItem | null | undefined,
        type?: string,
    ) => {
        if (data) {
            setReadingId(data.notificationId);
        }

        setModalType(type ?? null);

        if (type === 'NOTIFICATION_DELETE' || type === 'NOTIFICATION_CLEAR') {
            setShowModal(true);
        }

        if (type === 'VIEW_NOTIFICATION' && data) {
            readSingleNotification(
                {
                    userId: userId!,
                    notificationId: data.notificationId ?? '',
                },
                {
                    onSuccess: async () => {
                        setReadingId(null);
                        await invalidate(
                            queryKeys.NotificationKey(userId ?? ''),
                        );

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
        }
    };

    /**
     * Mark All As Read
     */
    const ReadAll = () => {
        readAllNotification(userId!, {
            onSuccess: async () => {
                await invalidate(queryKeys.NotificationKey(userId ?? ''));
            },
        });
    };

    const DeleteSingleNotifiction = () => {
        deleteSingleNotification(
            {
                userId: userId!,
                notificationId: readingId ?? '',
            },
            {
                onSuccess: async (res) => {
                    showToast(
                        'success',
                        res?.message ?? 'Notification deleted successfully .',
                    );
                    await invalidate(queryKeys.NotificationKey(userId ?? ''));
                    setShowModal(false);
                },
            },
        );
    };

    const clearNotification = () => {
        deleteAllNotification(userId!, {
            onSuccess: async () => {
                await invalidate(queryKeys.NotificationKey(userId ?? ''));
                showToast('success', 'Notifications cleared successfully.');
                setShowModal(false);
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
        modalType,
        DeleteSingleNotifiction,
        isDeletePending,
        clearNotification,
        isDeleteAllPending,
    };
};

export default useNotificationViewModel;
