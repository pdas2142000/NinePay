import { useMutation, useQuery } from '@tanstack/react-query';
import {
    DepositMenuallyDetails,
    DepositSlip,
    ownerBanks,
    PGTransactionHistoryApi,
    RechargeRequest,
    VerifyBanksApi,
    walletInfo,
} from './wallet.api';
import { trackRequestKeys } from '@features/retailer/stack-screen/track-request-screen/api/trackRequest.key';
import {
    DepositMoneyMutationPayload,
    DepositMoneyResponse,
    DocumentResponse,
} from '../model/wallet.model';
import { transactionHistoryKeys } from '@features/retailer/stack-screen/transaction-history-screen/api/transactionHistory.key';
import { walletKeys } from './wallet.key';

/**
 * Get PG transaction history
 */
export const usePGTransactionHistory = (userId: string | null) => {
    return useQuery({
        queryKey: transactionHistoryKeys.list(userId ?? ''),
        queryFn: () => PGTransactionHistoryApi(userId),
        enabled: !!userId,
    });
};
 
/**
 * Get recharge request details 
 */
export const useRechargeRequest = (userId: string | null) => {
    return useQuery({
        queryKey: trackRequestKeys.rechargeList(userId ?? ''),
        queryFn: () => RechargeRequest(userId),
        enabled: !!userId,
    });
};

export const useDepositMoneyDetailsMutation = () => {
    return useMutation<DepositMoneyResponse, Error, DepositMoneyMutationPayload>({
        mutationFn: ({ data, userId }: DepositMoneyMutationPayload) =>
            DepositMenuallyDetails(data, userId),
    });
};

export const useDepositRecipt = () => {
    return useMutation<DocumentResponse, Error, any>({
        mutationFn: ({ data, requestId, docType }) =>
            DepositSlip(data, requestId, docType),
    });
};

export const useWalletInfo = (submissionId: string | null) => {
    return useQuery({
        queryKey: walletKeys.walletInfo(submissionId ?? ''),
        queryFn: () => walletInfo(submissionId),
    });
};

export const useGetAllOwnerBank = () => {
    return useQuery({
        queryKey: walletKeys.ownerBanks(),
        queryFn: () => ownerBanks(),
    });
};

interface BankVerificationPayload {
    ifscCode: string;
    accountNumber: string;
}

export const useVerifyBanks = () => {
    return useMutation({
        mutationFn: ({
            payload,
            userId,
        }: {
            payload: BankVerificationPayload;
            userId: string | null;
        }) => VerifyBanksApi(payload, userId),
    });
};
