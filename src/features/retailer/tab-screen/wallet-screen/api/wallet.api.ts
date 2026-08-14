import { makeRequest } from '@core/network/makeRequest';
import { RechargeRequestResponse } from '@features/retailer/stack-screen/track-request-screen/model/trackRequestFilter.model';
import { OnlineTopupHistoryResponse } from '@features/retailer/stack-screen/transaction-history-screen/model/transactionHistory.model';
import {
    BankAccountResponseType,
    BankVerificationResponse,
    DepositMoneyPayload,
    DepositMoneyResponse,
    DocumentResponse,
    WalletInfoResponse,
} from '../model/wallet.model';

/**
 * Fetches the transaction history for a given user ID.
 * @param userId - The ID of the user for whom to fetch the transaction history.
 * @returns
 */
export const PGTransactionHistoryApi = async (
    userId: string | null,
): Promise<OnlineTopupHistoryResponse> => {
    return makeRequest<OnlineTopupHistoryResponse>({
        service: 'wallet',
        method: 'get',
        url: 'api/v1/users/wallet/pg-transactions/all',
        params: {
            userId: userId,
            page: 0,
            size: 10,
        },
    });
};

/**
 * Recharge request API
 * @param userId
 * @returns
 */
export const RechargeRequest = async (
    userId: string | null,
): Promise<RechargeRequestResponse> => {
    return makeRequest<RechargeRequestResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/recharge/details/${userId}/all`,
        params: {
            size: '10',
        },
    });
};

export const DepositMenuallyDetails = async (
    data: DepositMoneyPayload,
    userId: string,
): Promise<DepositMoneyResponse> => {
    return makeRequest<DepositMoneyResponse>({
        service: 'wallet',
        method: 'post',
        url: `/api/v1/users/wallet/recharge/${userId}`,
        data,
    });
};

export const DepositSlip = (
    data: any,
    requestId: string,
    docType: string,
): Promise<DocumentResponse> => {
    return makeRequest<DocumentResponse>({
        service: 'wallet',
        method: 'post',
        url: `/api/v1/users/wallet/receipt/${requestId}`,
        data,
        params: { documentTypes: docType },
    });
};

export const walletInfo = (
    submissionId: string | null,
): Promise<WalletInfoResponse> => {
    return makeRequest<WalletInfoResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet-profile/submissions/${submissionId}`,
    });
};

export const ownerBanks = (): Promise<BankAccountResponseType[]> => {
    return makeRequest<BankAccountResponseType[]>({
        service: 'wallet',
        method: 'get',
        url: '/api/v1/users/wallet/bank-accounts/active',
    });
};

interface BankVerificationPayload {
    ifscCode: string;
    accountNumber: string;
}

export const VerifyBanksApi = (
    data: BankVerificationPayload,
    userId: string | null,
): Promise<BankVerificationResponse> => {
    return makeRequest<BankVerificationResponse>({
        service: 'wallet',
        method: 'post',
        url: `/api/v1/users/wallet/${userId}/bank-account/verify`,
        data,
    });
};
