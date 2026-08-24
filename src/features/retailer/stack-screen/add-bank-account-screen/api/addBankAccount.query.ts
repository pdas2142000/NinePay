/** Library */
import { useMutation, useQuery } from '@tanstack/react-query';

/** Local Imports */
import {
    addUserBankAccount,
    deleteUserBankAccount,
    getUserBankAccounts,
    setUserPrimaryBankAccount,
} from './addBankAccount.api';
import {
    AddBankAccountMutationParams,
    DeleteBankAccountMutationParams,
    SetPrimaryBankAccountMutationParams,
} from '../model/addBankAccount.model';

export const BANK_ACCOUNTS_QUERY_KEY = 'userBankAccounts';

/** Get user bank accounts */
export const useUserBankAccountsQuery = (userId: string) => {
    return useQuery({
        queryKey: [BANK_ACCOUNTS_QUERY_KEY, userId],
        queryFn: () => getUserBankAccounts(userId),
        enabled: Boolean(userId),
    });
};

/** Add user bank account */
export const useAddUserBankAccountMutation = () => {
    return useMutation({
        mutationFn: (params: AddBankAccountMutationParams) =>
            addUserBankAccount(params),
    });
};

/** Delete user bank account */
export const useDeleteUserBankAccountMutation = () => {
    return useMutation({
        mutationFn: (params: DeleteBankAccountMutationParams) =>
            deleteUserBankAccount(params),
    });
};

/** Set primary bank account */
export const useSetPrimaryBankAccountMutation = () => {
    return useMutation({
        mutationFn: (params: SetPrimaryBankAccountMutationParams) =>
            setUserPrimaryBankAccount(params),
    });
};
