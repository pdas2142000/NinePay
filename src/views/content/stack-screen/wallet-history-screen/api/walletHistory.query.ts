import { useQuery } from '@tanstack/react-query';
import { TransactionHistoryResponse } from '../model/walletHistory.model';
import { walletHistoryApi } from './walletHistory.service';

export const useWalletHistory = (userId: string) => {
    return useQuery<TransactionHistoryResponse>({
        queryKey: ['wallet_history', userId],
        queryFn: () => walletHistoryApi(userId!),
        enabled: !!userId,
    });
};
