import { QueryKey, useInfiniteQuery, useQuery } from '@tanstack/react-query';
import {
    fetchPgTransactions,
    fetchPgTransactionStatus,
    fetchPaymentRequests,
    fetchRechargeRequestDetails,
    fetchRechargeRequests,
    fetchRequestAttachment,
    fetchSupportRequests,
    fetchSupportTicket,
    fetchUserKyc,
    fetchServiceCatalog,
    fetchUnreadNotificationCount,
    getUserBankAccounts,
} from './retailerShared.api';
import type {
    ServiceWithSubServices,
    UnreadNotificationCountResponse,
} from '../model/retailerShared.model';
import {
    SERVICE_CATALOG_STALE_TIME_MS,
    serviceCatalogKeys,
    unreadNotificationKeys,
} from './retailerShared.key';
type Params = Record<string, unknown>;

export const BANK_ACCOUNTS_QUERY_KEY = 'userBankAccounts';

export const useUnreadNotificationCount = (userId: string | null) =>
    useQuery<UnreadNotificationCountResponse>({
        queryKey: unreadNotificationKeys.count(userId ?? ''),
        queryFn: () => fetchUnreadNotificationCount(userId!),
        enabled: Boolean(userId),
    });

export const useUserBankAccountsQuery = (userId: string, enabled = true) =>
    useQuery({
        queryKey: [BANK_ACCOUNTS_QUERY_KEY, userId],
        queryFn: () => getUserBankAccounts(userId),
        enabled: Boolean(userId) && enabled,
    });

export const useInfinitePgTransactionsQuery = (
    userId: string | null,
    queryKey: QueryKey,
    enabled: boolean,
    size: number | string = 10,
    search?: string,
) =>
    useInfiniteQuery({
        queryKey,
        queryFn: ({ pageParam }) =>
            fetchPgTransactions(userId, pageParam, size, search),
        initialPageParam: 0,
        enabled,
        getNextPageParam: (lastPage) => {
            const nextPage = lastPage.currentPage + 1;
            return nextPage < lastPage.totalPages ? nextPage : undefined;
        },
    });

export const usePgTransactionsQuery = (
    userId: string | null,
    queryKey: QueryKey,
    enabled: boolean,
) =>
    useQuery({
        queryKey,
        queryFn: () => fetchPgTransactions(userId, 0, 10),
        enabled,
    });

export const useInfiniteSupportRequestsQuery = (
    userId: string | null,
    queryKey: QueryKey,
    enabled: boolean,
    getParams: (page: number) => Params,
) =>
    useInfiniteQuery({
        queryKey,
        queryFn: ({ pageParam }) =>
            fetchSupportRequests(userId!, getParams(pageParam)),
        initialPageParam: 0,
        enabled,
        getNextPageParam: (lastPage) =>
            lastPage.isLast ? undefined : lastPage.currentPage + 1,
    });

export const useInfiniteRechargeRequestsQuery = (
    userId: string | null,
    queryKey: QueryKey,
    enabled: boolean,
    getParams: (page: number) => Params,
) =>
    useInfiniteQuery({
        queryKey,
        queryFn: ({ pageParam }) =>
            fetchRechargeRequests(userId, getParams(pageParam)),
        initialPageParam: 0,
        enabled,
        getNextPageParam: (lastPage) => {
            const nextPage = lastPage.pageable.pageNumber + 1;
            return nextPage < lastPage.totalPages ? nextPage : undefined;
        },
    });

export const useInfinitePaymentRequestsQuery = (
    queryKey: QueryKey,
    enabled: boolean,
    userId: string | null,
    size: number | string = 10,
) =>
    useInfiniteQuery({
        queryKey,
        queryFn: ({ pageParam }) => fetchPaymentRequests(pageParam, size,userId),
        initialPageParam: 0,
        enabled,
        getNextPageParam: (lastPage) => {
            const nextPage = lastPage.page + 1;
            return nextPage < lastPage.totalPages ? nextPage : undefined;
        },
    });

export const useRechargeRequestsQuery = (
    userId: string | null,
    queryKey: QueryKey,
    enabled: boolean,
) =>
    useQuery({
        queryKey,
        queryFn: () =>
            fetchRechargeRequests(userId, {
                size: '10',
            }),
        enabled,
    });

export const useSupportTicketQuery = (
    ticketId: string,
    queryKey: QueryKey,
    enabled: boolean,
) =>
    useQuery({
        queryKey,
        queryFn: () => fetchSupportTicket(ticketId),
        enabled,
    });

export const useRechargeDetailsQuery = (
    rechargeId: string,
    queryKey: QueryKey,
    enabled: boolean,
) =>
    useQuery({
        queryKey,
        queryFn: () => fetchRechargeRequestDetails(rechargeId),
        enabled,
    });

export const useRequestAttachmentQuery = (
    id: string,
    type: string,
    queryKey: QueryKey,
    enabled: boolean,
) =>
    useQuery<string>({
        queryKey,
        queryFn: () => fetchRequestAttachment(id, type),
        enabled,
    });

export const usePgTransactionStatusQuery = (
    userId: string | null,
    orderId: string,
    queryKey: QueryKey,
    enabled: boolean = true,
) =>
    useQuery({
        queryKey,
        queryFn: () => fetchPgTransactionStatus(userId, orderId),
        enabled,
    });

export const useUserKycQuery = (
    userId: string,
    queryKey: QueryKey,
    enabled: boolean,
) =>
    useQuery({
        queryKey,
        queryFn: () => fetchUserKyc(userId),
        enabled,
    });

export const useServiceCatalog = (userId: string | null) =>
    useQuery<ServiceWithSubServices[]>({
        queryKey: serviceCatalogKeys.list(userId ?? ''),
        queryFn: ({ signal }) => fetchServiceCatalog(userId!, signal),
        enabled: !!userId,
        staleTime: SERVICE_CATALOG_STALE_TIME_MS,
    });
