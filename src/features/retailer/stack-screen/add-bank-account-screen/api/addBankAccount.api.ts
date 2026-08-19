/** Local Imports */
import { makeRequest } from '@core/network/makeRequest';
import { UserBankAccountsResponse } from '../model/addBankAccount.model';

/**
 * Fetches all registered bank accounts for the user wallet profile.
 */
export const getUserBankAccounts = async (
    userId: string,
): Promise<UserBankAccountsResponse> => {
    return makeRequest<UserBankAccountsResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet-profile/${userId}/banks`,
    });
};
