import {
    NotificationResponse,
    ReadSingleNotificationParams,
} from '@models/content-models/notification/notification.model';
import { queryKeys } from '@services/config/queryKeys';
import { useMutation, useQuery } from '@tanstack/react-query';
import {
    notification,
    readSingleNotification,
    realAllNotification,
} from './notification.api';

/**
 * Fetches notifications for a specific user.
 *
 * @param userId - The authenticated user's ID.
 * @returns Notification list, unread count, and pagination details.
 */
export const useNotification = (userId: string | null) => {
    return useQuery<NotificationResponse>({
        queryKey: queryKeys.NotificationKey(userId ?? ''),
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
