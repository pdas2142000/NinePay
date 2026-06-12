import { FilterData } from '../../models/content-models/history/history.modal';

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
    // profile: () => ['profile'] as const,
    // wallet: () => ['wallet'] as const,
    // transactions: () => ['transactions'] as const,
    // transaction: (id: string) => ['transactions', id] as const,
    // user: (id: string) => ['user', id] as const,

    /**
     * Wallet Related Query Keys
     */
    walletStatusKey: (userId: string) => ['wallet_status', userId] as const,
    TransactionHistoryKey: (
        userId: string,
        selectedType: string,
        filterData?: FilterData,
    ) => ['transaction_history', userId, selectedType, filterData] as const,
};
