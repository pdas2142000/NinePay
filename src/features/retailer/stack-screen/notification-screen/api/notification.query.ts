/**Library */
import { useMutation, useQuery } from '@tanstack/react-query';

/**Local Import */
import {
    NotificationResponse,
    ReadSingleNotificationParams,
} from '../model/notification.model';
import {
    deleteAllNotification,
    deleteSingleNotification,
    notification,
    readSingleNotification,
    realAllNotification,
} from './notification.api';
import { notificationKeys } from './notification.key';

export const useNotification = (userId: string | null) => {
    return useQuery<NotificationResponse>({
        queryKey: notificationKeys.list(userId ?? ''),
        queryFn: () => notification(userId!),
        enabled: !!userId,
    });
};

/**
 * Marks all notifications as read for a user.
 *
 * @returns Mutation for updating all notifications to the read state.
 */
export const useReadAllNotification = () => {
    return useMutation({
        mutationFn: (userId: string) => realAllNotification(userId),
    });
};

/**
 * Marks a single notification as read.
 *
 * @returns Mutation that accepts userId and notificationId.
 */
export const useReadSingleNotification = () => {
    return useMutation({
        mutationFn: (params: ReadSingleNotificationParams) =>
            readSingleNotification(params),
    });
};

/**
 *Delete a single notification.
 *
 * @returns Mutation that accepts userId and notificationId.
 */
export const useDeleteSingleNotification = () => {
    return useMutation({
        mutationFn: (params: ReadSingleNotificationParams) =>
            deleteSingleNotification(params),
    });
};

/**
 *Delete a single notification.
 *
 * @returns Mutation that accepts userId and notificationId.
 */
export const useDeleteAllNotification = () => {
    return useMutation({
        mutationFn: (userId: string) => deleteAllNotification({ userId }),
    });
};
