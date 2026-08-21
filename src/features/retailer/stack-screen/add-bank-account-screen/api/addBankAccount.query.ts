/** Library */
import { useMutation, useQuery } from '@tanstack/react-query';

/** Local Imports */
import {
    addUserBankAccount,
    getUserBankAccounts,
} from './addBankAccount.api';
import { AddBankAccountMutationParams } from '../model/addBankAccount.model';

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

/**
 * TanStack mutation hook for adding a bank account.
 */
export const useAddUserBankAccountMutation = () => {
    return useMutation({
        mutationFn: (params: AddBankAccountMutationParams) =>
            addUserBankAccount(params),
    });
};
