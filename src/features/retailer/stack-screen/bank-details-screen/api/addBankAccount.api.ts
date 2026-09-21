/** Local Imports */
import { makeRequest } from '@core/network/makeRequest';
import {
    AddBankAccountMutationParams,
    BankAccountItem,
    DeleteBankAccountMutationParams,
    DeleteBankAccountResponse,
    SetPrimaryBankAccountMutationParams,
    SetPrimaryBankAccountResponse,
} from '../model/addBankAccount.model';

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
        method: 'post',
        url: `/api/v1/users/${userId}/banks/${bankDetailsId}/delete-request`,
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
