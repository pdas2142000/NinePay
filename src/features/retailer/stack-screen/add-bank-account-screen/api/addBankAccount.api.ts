/** Local Imports */
import { makeRequest } from '@core/network/makeRequest';
import {
    AddBankAccountMutationParams,
    BankAccountItem,
    DeleteBankAccountMutationParams,
    DeleteBankAccountResponse,
    SetPrimaryBankAccountMutationParams,
    SetPrimaryBankAccountResponse,
    UserBankAccountsResponse,
} from '../model/addBankAccount.model';


/** Get user bank accounts */
export const getUserBankAccounts = async (
    userId: string,
): Promise<UserBankAccountsResponse> => {
    return makeRequest<UserBankAccountsResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet-profile/${userId}/banks`,
    });
};

/** Add user bank account */
export const addUserBankAccount = async ({
    userId,
    payload,
}: AddBankAccountMutationParams): Promise<BankAccountItem> => {
    return makeRequest<BankAccountItem, typeof payload>({
        service: 'wallet',
        method: 'post',
        url: `/api/v1/users/${userId}/banks`,
        data: payload,
    });
};

/** Delete user bank account */
export const deleteUserBankAccount = async ({
    userId,
    bankDetailsId,
}: DeleteBankAccountMutationParams): Promise<DeleteBankAccountResponse> => {
    return makeRequest<DeleteBankAccountResponse>({
        service: 'wallet',
        method: 'delete',
        url: `/api/v1/users/${userId}/banks/${bankDetailsId}`,
    });
};

/** Set user bank account as primary */
export const setUserPrimaryBankAccount = async ({
    userId,
    bankDetailsId,
}: SetPrimaryBankAccountMutationParams): Promise<SetPrimaryBankAccountResponse> => {
    return makeRequest<SetPrimaryBankAccountResponse>({
        service: 'wallet',
        method: 'patch',
        url: `/api/v1/users/${userId}/banks/${bankDetailsId}/primary`,
    });
};
