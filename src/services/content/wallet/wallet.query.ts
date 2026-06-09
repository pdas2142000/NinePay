import { useMutation } from '@tanstack/react-query';
import { DepositMenuallyDetails } from './wallet.api';
import {
    DepositMoneyMutationPayload,
    DepositMoneyResponse,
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
