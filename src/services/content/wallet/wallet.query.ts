import { useMutation, useQuery } from '@tanstack/react-query';
import {
    DepositMenuallyDetails,
    DepositSlip,
    ownerBanks,
    VerifyBanksApi,
    walletInfo,
} from './wallet.api';
import {
    DepositMoneyMutationPayload,
    DepositMoneyResponse,
    DocumentResponse,
} from '@models/content-models/wallet/wallet.model';
import { queryKeys } from '@services/config/queryKeys';

/**
 * deposit money details
 * @param userId
 * @returns
 */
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
        queryKey: queryKeys.WalletInfoKey(submissionId ?? ''),
        queryFn: () => walletInfo(submissionId),
    });
};

export const useGetAllOwnerBank = () => {
    return useQuery({
        queryKey: ['all_owner_bank'],
        queryFn: () => ownerBanks(),
    });
};

interface payloadProps {
    ifscCode: string;
    accountNumber: string;
}

export const useVerifyBanks = () => {
    return useMutation({
        mutationFn: ({
            payload,
            userId,
        }: {
            payload: payloadProps;
            userId: string | null;
        }) => VerifyBanksApi(payload, userId),
    });
};
