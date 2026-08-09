import { queryKeys } from '@services/config/queryKeys';
import { useQuery } from '@tanstack/react-query';
import { PGTransactionHistoryApi, RechargeRequest } from './wallet.service';

/**
 * Get PG transaction history
 */
export const usePGTransactionHistory = (userId: string | null) => {
    return useQuery({
        queryKey: queryKeys.PGTransactionHistoryKey(userId ?? ''),
        queryFn: () => PGTransactionHistoryApi(userId),
        enabled: !!userId,
    });
};
 
/**
 * Get recharge request details 
 */
export const useRechargeRequest = (userId: string | null) => {
    return useQuery({
        queryKey: queryKeys.TrackRechargeRequestKey(userId ?? ''),
        queryFn: () => RechargeRequest(userId),
        enabled: !!userId,
    });
};
