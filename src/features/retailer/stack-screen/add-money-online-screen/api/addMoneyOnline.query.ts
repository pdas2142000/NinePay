import { useQuery } from '@tanstack/react-query';
import { AirpayInitialApi } from './addMoneyOnline.api';
import { addMoneyOnlineKeys } from './addMoneyOnline.key';

/**
 * New user agree declaration complete
 */
export const useAirpayInitial = (userId: string | null, amount: number) => {
    return useQuery({
        queryKey: addMoneyOnlineKeys.initialPayment(userId, amount),
        queryFn: () => AirpayInitialApi(userId, amount),
        enabled: false,
    });
};
