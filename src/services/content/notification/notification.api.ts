import { makeRequest } from '@comp/make-request/MakeRequest';
import {
    NotificationResponse,
    ReadSingleNotificationParams,
    ReadSingleNotificationResponse,
} from '@models/content-models/notification/notification.model';

/**
 * Fetch all notifications for a user.
 *
 * @param userId - Unique identifier of the user.
 * @returns Notifications, unread count, and pagination information.
 */
export const notification = async (
    userId: string,
): Promise<NotificationResponse> => {
    return makeRequest<NotificationResponse>({
        service: 'onboard',
        method: 'get',
        url: `/api/v1/users/${userId}/notifications`,
    });
};

/**
 * Mark all notifications as read for a user.
 *
 * @param userId - Unique identifier of the user.
 * @returns Updated unread notification count.
 */
export const realAllNotification = async (
    userId: string,
): Promise<{ unreadCount: number }> => {
    return makeRequest<{ unreadCount: number }>({
        service: 'onboard',
        method: 'patch',
        url: `/api/v1/users/${userId}/notifications/read-all`,
    });
};

/**
 * Mark a single notification as read.
 *
 * @param params.userId - Unique identifier of the user.
 * @param params.notificationId - Unique identifier of the notification.
 * @returns Updated notification information.
 */
export const readSingleNotification = async ({
    userId,
    notificationId,
}: ReadSingleNotificationParams): Promise<ReadSingleNotificationResponse> => {
    return makeRequest<ReadSingleNotificationResponse>({
        service: 'onboard',
        method: 'patch',
        url: `/api/v1/users/${userId}/notifications/${notificationId}/read`,
    });
};

/**
 * Mark a single notification as read.
 *
 * @param params.userId - Unique identifier of the user.
 * @param params.notificationId - Unique identifier of the notification.
 * @returns Updated notification information.
 */
export const deleteSingleNotification = async ({
    userId,
    notificationId,
}: ReadSingleNotificationParams): Promise<{ message: string }> => {
    return makeRequest<{ message: string }>({
        service: 'onboard',
        method: 'delete',
        url: `/api/v1/users/${userId}/notifications/${notificationId}`,
    });
};

/**
 * Mark a single notification as read.
 *
 * @param params.userId - Unique identifier of the user.
 * @param params.notificationId - Unique identifier of the notification.
 * @returns Updated notification information.
 */
export const deleteAllNotification = async ({
    userId,
}: {
    userId: string;
}): Promise<{ message: string }> => {
    return makeRequest<{ message: string }>({
        service: 'onboard',
        method: 'delete',
        url: `/api/v1/users/${userId}/notifications`,
    });
};
