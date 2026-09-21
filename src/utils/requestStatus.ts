import { colors } from '@theme';

type StatusDetails = {
    color: string;
    text: string;
};

const STATUS_DETAILS: Record<string, StatusDetails> = {
    RESOLVED: { color: colors.np_green, text: 'Success' },
    APPROVED: { color: colors.np_green, text: 'Success' },
    SUCCESS: { color: colors.np_green, text: 'Success' },
    PENDING: { color: colors.np_orange, text: 'Pending' },
    INITIATED: { color: colors.np_error, text: 'Cancelled' },
    PAYMENT_FORM_CREATED: {
        color: colors.np_error,
        text: 'Cancelled',
    },
    CANCELLED: { color: colors.np_gray, text: 'Cancelled' },
    SUBMITTED: { color: colors.np_orange, text: 'Pending' },
    IN_PROGRESS: { color: colors.np_primary, text: 'In Progress' },
    DRAFT: { color: colors.np_primary, text: 'Draft' },
    REJECTED: { color: colors.np_error, text: 'Rejected' },
    FAILED: { color: colors.np_error, text: 'Failed' },
    PENDING_ADMIN: { color: colors.np_orange, text: 'Pending' },
};

const DEFAULT_STATUS_DETAILS: StatusDetails = {
    color: colors.np_error,
    text: 'Failed',
};

export const getStatusDetails = (status?: string | null): StatusDetails =>
    (status && STATUS_DETAILS[status]) || DEFAULT_STATUS_DETAILS;

export const getStatusColor = (status?: string | null): string =>
    getStatusDetails(status).color;

export const getStatusText = (status?: string | null): string =>
    getStatusDetails(status).text;
