import { makeRequest } from '../../../components/common/make-request/MakeRequest';
import {
    BankAccountResponseType,
    DepositMoneyPayload,
    DepositMoneyResponse,
    DocumentResponse,
    WalletInfoResponse,
} from '@models/content-models/wallet/wallet.model';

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
        params: {
            documentTypes: docType,
        },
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
        url: `/api/v1/users/wallet/bank-accounts/active`,
    });
};
