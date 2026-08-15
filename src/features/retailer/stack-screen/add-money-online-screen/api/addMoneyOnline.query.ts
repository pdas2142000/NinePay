/**Library */
import { useMutation, useQuery } from '@tanstack/react-query';

/**Local Import */
import { AirpayInitialApi, UrbanrupeeInitialApi } from './addMoneyOnline.api';
import { addMoneyOnlineKeys } from './addMoneyOnline.key';
import { UrbanrupeeInitialPayload } from '../model/addMoneyOnline.model';

export const useAirpayInitial = (userId: string | null, amount: number) => {
    return useQuery({
        queryKey: addMoneyOnlineKeys.initialPayment(userId, amount),
        queryFn: () => AirpayInitialApi(userId, amount),
        enabled: false,
    });
};

export const useUrbanrupeeInitial = (userId: string) => {
    return useMutation({
        mutationFn: (payload: UrbanrupeeInitialPayload) =>
            UrbanrupeeInitialApi(userId, payload),
    });
};
