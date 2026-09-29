import { makeRequest } from '@core/network/makeRequest';
import {
    KycSubmissionResponse,
    PgTransactionListResponse,
    PgTransactionStatusResponse,
    PaymentRequestListResponse,
    RechargeRequestDetailsResponse,
    RechargeRequestListResponse,
    SupportTicketDetailsResponse,
    SupportTicketListResponse,
    CatalogId,
    ServiceResponse,
    ServiceWithSubServices,
    SubServiceResponse,
    UserBankAccountsResponse,
    UnreadNotificationCountResponse,
} from '../model/retailerShared.model';

type RequestParams = Record<string, unknown>;

export const fetchUnreadNotificationCount = (
    userId: string,
): Promise<UnreadNotificationCountResponse> =>
    makeRequest<UnreadNotificationCountResponse>({
        service: 'onboard',
        method: 'get',
        url: `/api/v1/users/${userId}/notifications/unread-count`,
    });

export const getUserBankAccounts = (
    userId: string,
): Promise<UserBankAccountsResponse> =>
    makeRequest<UserBankAccountsResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet-profile/${userId}/banks`,
    });

export const fetchPgTransactions = (
    userId: string | null,
    page: number = 0,
    size: number | string = 10,
    search?: string,
): Promise<PgTransactionListResponse> =>
    makeRequest<PgTransactionListResponse>({
        service: 'wallet',
        method: 'get',
        url: '/api/v1/users/wallet/pg-transactions/all',
        params: {
            userId,
            page,
            size,
            ...(search && { search }),
        },
    });

export const fetchRechargeRequests = (
    userId: string | null,
    params: RequestParams = {},
): Promise<RechargeRequestListResponse> =>
    makeRequest<RechargeRequestListResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/recharge/details/${userId}/all`,
        params,
    });

export const fetchPaymentRequests = (
    page = 0,
    size: number | string = 10,
    userId: string | null,
): Promise<PaymentRequestListResponse> =>
    makeRequest<PaymentRequestListResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/cmsninepay/requests/${userId}`,
        params: { page, size },
    });

export const fetchSupportRequests = (
    userId: string,
    params: RequestParams = {},
): Promise<SupportTicketListResponse> =>
    makeRequest<SupportTicketListResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/support/${userId}`,
        params,
    });

export const fetchSupportTicket = (
    ticketId: string,
): Promise<SupportTicketDetailsResponse> =>
    makeRequest<SupportTicketDetailsResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/support/ticket/${ticketId}`,
    });

export const fetchRechargeRequestDetails = (
    rechargeId: string,
): Promise<RechargeRequestDetailsResponse> =>
    makeRequest<RechargeRequestDetailsResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/recharge/details/${rechargeId}`,
    });

export const fetchRequestAttachment = (
    id: string,
    type: string,
): Promise<string> =>
    makeRequest<string>({
        service: 'wallet',
        method: 'get',
        url: ['RECHARGE', 'WITHDRAWAL'].includes(type.toUpperCase())
            ? `/api/v1/users/wallet/document/${id}/presigned-url`
            : `/api/v1/users/support/${id}/presigned-url`,
    });

export const fetchPgTransactionStatus = (
    userId: string | null,
    orderId: string,
): Promise<PgTransactionStatusResponse> =>
    makeRequest<PgTransactionStatusResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/pg-transactions/${userId}/${orderId}/status`,
    });

export const fetchUserKyc = (userId: string): Promise<KycSubmissionResponse> =>
    makeRequest<KycSubmissionResponse>({
        service: 'onboard',
        method: 'get',
        url: `/api/v1/kyc/${userId}`,
    });

export const fetchServices = (
    userId: string,
    signal?: AbortSignal,
): Promise<ServiceResponse[]> =>
    makeRequest<ServiceResponse[]>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/catalog/${userId}/services`,
        signal,
    });

export const fetchSubServices = (
    userId: string,
    serviceId: CatalogId,
    signal?: AbortSignal,
): Promise<SubServiceResponse[]> =>
    makeRequest<SubServiceResponse[]>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/catalog/${userId}/services/${serviceId}/sub-services`,
        signal,
    });

export const fetchServiceCatalog = async (
    userId: string,
    signal?: AbortSignal,
): Promise<ServiceWithSubServices[]> => {
    const services = await fetchServices(userId, signal);

    if (!Array.isArray(services)) {
        throw { message: 'Invalid services response' };
    }

    const sortedServices = [...services].sort(
        (first, second) => first.sortOrder - second.sortOrder,
    );

    return Promise.all(
        sortedServices.map(async (serviceItem) => {
            const subServices = await fetchSubServices(
                userId,
                serviceItem.id,
                signal,
            );

            if (!Array.isArray(subServices)) {
                throw { message: 'Invalid sub-services response' };
            }

            return {
                ...serviceItem,
                subServices: [...subServices].sort(
                    (first, second) => first.sortOrder - second.sortOrder,
                ),
            };
        }),
    );
};
