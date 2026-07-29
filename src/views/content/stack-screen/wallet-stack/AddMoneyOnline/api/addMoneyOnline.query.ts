import { useQuery } from '@tanstack/react-query';
import { AirpayInitialApi } from './addMoneyOnline.service';

/**
 * New user agree declaration complete
 */
export const useAirpayInitial = (userId: string | null, amount: number) => {
    return useQuery({
        queryKey: ['airpay-initial'],
        queryFn: () => AirpayInitialApi(userId, amount),
        enabled: false,
    });
};
