/** Library */
import { useQuery } from '@tanstack/react-query';

/** Local Imports */
import { getUserBankAccounts } from './addBankAccount.api';

export const BANK_ACCOUNTS_QUERY_KEY = 'userBankAccounts';

/**
 * TanStack query hook for fetching user bank accounts
 */
export const useUserBankAccountsQuery = (userId: string) => {
    return useQuery({
        queryKey: [BANK_ACCOUNTS_QUERY_KEY, userId],
        queryFn: () => getUserBankAccounts(userId),
        enabled: Boolean(userId),
    });
};
