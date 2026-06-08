import { useMutation } from '@tanstack/react-query';
import { DepositMenuallyDetails } from './wallet.api';
import { DepositMoneyMutationPayload } from 'src/models/content-models/wallet/wallet.model';

/**
 * deposit money details
 * @param userId
 * @returns
 */
export const useDepositMoneyDetailsMutation = () => {
    return useMutation({
        mutationFn: ({data, userId}:DepositMoneyMutationPayload) =>
            DepositMenuallyDetails( data, userId),
    });
};
