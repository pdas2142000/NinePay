
export interface NotificationItem {
    notificationId: string;
    recipientId: string;
    actorId: string;
    title: string;
    message: string;
    notificationType: string;
    createdAt: string;
    readAt: string | null;
    campaignId: string;
    read: boolean;
}

export interface NotificationResponse {
    data: NotificationItem[];
    currentPage: number;
    pageSize: number;
    totalElements: number;
    totalPages: number;
    unreadCount: number;
    last: boolean;
}

export interface ReadSingleNotificationResponse {
    notificationId: string;
    recipientId: string;
    recipientType: string;
    actorId: string;
    actorName: string;
    title: string;
    message: string;
    notificationType: string;
    referenceId: string;
    referenceType: string;
    read: boolean;
    readAt: string | null;
    createdAt: string;
    createdBy: string;
    sourceService: string;
    channel: string;
    priority: string;
    campaignId: string;
}

export type ReadSingleNotificationParams = { userId: string; notificationId: string };
