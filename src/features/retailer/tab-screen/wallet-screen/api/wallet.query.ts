/**Library */
import { useMutation, useQuery } from '@tanstack/react-query';

/**Local Import */
import {
    DepositMenuallyDetails,
    DepositSlip,
    ownerBanks,
    VerifyIfscApi,
    VerifyBanksApi,
    walletInfo,
} from './wallet.api';
import {
    DepositMoneyMutationPayload,
    DepositMoneyResponse,
    DocumentResponse,
    IfscVerificationPayload,
    IfscVerificationResponse,
} from '../model/wallet.model';
import { walletKeys } from './wallet.key';

export const useDepositMoneyDetailsMutation = () => {
    return useMutation<
        DepositMoneyResponse,
        Error,
        DepositMoneyMutationPayload
    >({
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

export const useVerifyIfsc = () => {
    return useMutation<
        IfscVerificationResponse,
        Error,
        { payload: IfscVerificationPayload; userId: string }
    >({
        mutationFn: ({ payload, userId }) =>
            VerifyIfscApi(payload, userId),
    });
};
