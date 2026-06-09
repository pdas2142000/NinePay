import { useMutation } from '@tanstack/react-query';
import { DepositMenuallyDetails, DepositSlip } from './wallet.api';
import {
    DepositMoneyMutationPayload,
    DepositMoneyResponse,
    DocumentResponse,
} from '../../../models/content-models/wallet/wallet.model';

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
