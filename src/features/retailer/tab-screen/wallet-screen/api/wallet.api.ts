/**Local Import */
import { makeRequest } from '@core/network/makeRequest';
import {
    BankAccountResponseType,
    BankVerificationApiResponse,
    BankVerificationResponse,
    DepositMoneyPayload,
    DepositMoneyResponse,
    DocumentResponse,
    WalletInfoResponse,
    IfscVerificationPayload,
    IfscVerificationResponse,
} from '../model/wallet.model';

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
    return makeRequest<BankVerificationApiResponse>({
        service: 'wallet',
        method: 'post',
        url: `/api/v1/users/wallet/${userId}/bank-account/verify`,
        data,
    }).then((response) => ({
        accountHolderName:
            response.account_holder_name ?? response.accountHolderName ?? '',
        beneficiaryAccountNumber:
            response.beneficiary_account_number ??
            response.beneficiaryAccountNumber ??
            '',
        beneficiaryIfscCode:
            response.beneficiary_ifsc_code ??
            response.beneficiaryIfscCode ??
            '',
        transactionId:
            response.transaction_id ?? response.transactionId ?? '',
        referenceId: response.reference_id ?? response.referenceId ?? '',
        status: response.status,
        message: response.message,
    }));
};

export const VerifyIfscApi = (
    data: IfscVerificationPayload,
    userId: string,
): Promise<IfscVerificationResponse> => {
    return makeRequest<IfscVerificationResponse>({
        service: 'wallet',
        method: 'post',
        url: `/api/v1/users/wallet/${userId}/ifsc/verify`,
        data,
    });
};
