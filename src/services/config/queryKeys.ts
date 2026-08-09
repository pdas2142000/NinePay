import {
    RequestTabType,
    TrackRequestFilterData,
} from '@features/retailer/stack-screen/track-request-screen/model/trackRequestFilter.model';
import { FilterData } from '@features/retailer/stack-screen/wallet-history-screen/model/historyFilter.model';

/**
 * This file defines the query keys used in the application for data fetching and caching.
 * Each function returns a unique key for a specific query, which can be used with libraries like React Query or SWR.
 * The keys are structured in a way that allows for easy identification and organization of queries based on their context (e.g., profile, wallet, transactions).
 * The use of 'as const' ensures that the returned keys are treated as literal types, providing better type safety when used in the application.
 * Example usage:
 * const profileQueryKey = queryKeys.profile(); // returns ['profile']
 * const transactionQueryKey = queryKeys.transaction('123'); // returns ['transactions', '123']
 * This approach helps maintain consistency and clarity in how query keys are defined and used throughout the codebase.
 * Note: all the data right now is dummy.
 */
export const queryKeys = {
    /**
     * Wallet Related Query Keys
     */
    walletStatusKey: (userId: string) => ['wallet_status', userId] as const,

    /**
     * Transaction History Related Query Keys
     * @param userId
     * @param selectedType
     * @param filterData
     * @returns
     */
    TransactionHistoryKey: (userId: string, filterData?: FilterData) =>
        ['transaction_history', userId, filterData] as const,

    /**
     * User Profile Related Query Keys
     * @param userId
     * @returns
     */
    UserProfileProviderKey: (userId: string) =>
        ['user_profile', userId] as const,

    /**
     * Track Request Related Query Keys
     * @param userId
     * @returns
     */
    TrackRequestKey: (
        userId: string,
        filterData?: TrackRequestFilterData,
        activeToggle?: RequestTabType,
    ) =>
        ['track_request', userId, filterData, activeToggle === 'SUPPORT'] as const,
    TrackRequestBaseKey: (userId: string) => ['track_request', userId] as const,

    /**
     * Single Track Request Related Query Keys
     * @param ticketId
     * @returns
     */
    SingleTrackRequestKey: (ticketId: string) =>
        ['single_track_request', ticketId] as const,
    /**
     * Single Recharge Track Request Related Query Keys
     * @param ticketId
     * @returns
     */
    SingleRechargeTrackRequestKey: (rechargeId: string) =>
        ['single_recharge_request', rechargeId] as const,

    /**
     * Attachment Related Query Keys
     * @param ticketId
     * @returns
     */
    AttachmentKey: (ticketId: string) => ['attachment', ticketId] as const,

    /**
     * Notification Related Query Keys
     * @param userId
     * @returns
     */
    NotificationKey: (userId: string) => ['notification', userId] as const,

    /**
     * User KYC Related Query Keys
     * @param userId
     * @returns
     */
    UserKycDetails: (userId: string) => ['user_kyc_details', userId] as const,

    /**
     * Wallet Info Related Query Keys
     * @param userId
     */
    WalletInfoKey: (submissionId: string) =>
        ['wallet_info', submissionId] as const,

    /**
     * Track recharge Request Related Query Keys
     * @param userId
     * @returns
     */
    TrackRechargeRequestKey: (
        userId: string,
        filterData?: TrackRequestFilterData,
        activeToggle?: RequestTabType,
    ) =>
        [
            'track_recharge_request',
            userId,
            filterData,
            activeToggle === 'RECHARGE',
        ] as const,
    TrackRechargeRequestBaseKey: (userId: string) =>
        ['track_recharge_request', userId] as const,

    /**
     * Track withdraw Request Related Query Keys
     * @param userId
     * @returns
     */
    TrackWithdrawRequestKey: (
        userId: string,
        filterData?: TrackRequestFilterData,
        activeToggle?: RequestTabType,
    ) =>
        [
            'track_withdraw_request',
            userId,
            filterData,
            activeToggle === 'WITHDRAW',
        ] as const,
    TrackWithdrawRequestBaseKey: (userId: string) =>
        ['track_withdraw_request', userId] as const,

    /**
     * Payment Status Query Keys
     */
    paymentStatusKey: (userId: string | null, orderId: string) =>
        ['payment-status', userId, orderId] as const,

    /**
     * Transaction History Related Query Keys
     * @param userId
     * @param selectedType
     * @param filterData
     * @returns
     */
    AirpayTransactionHistoryKey: (userId: string, filterData?: FilterData) =>
        ['airpay_transaction_history', userId, filterData] as const,

    /**
     * Transaction History Related Query Keys
     * @param userId
     */
    PGTransactionHistoryKey: (userId: string) =>
        ['transaction_history_airpay', userId] as const,
};
