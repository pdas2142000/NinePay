import { useQuery } from '@tanstack/react-query';
import { WalletStatus } from './home.api';
import { WalletDetailsResponse } from '../../../models/content-models/home-model/home.model';

export const useWalletStatus = (userId: string | null) => {
    return useQuery<WalletDetailsResponse>({
        queryKey: ['wallet_status', userId ?? ''],
        queryFn: () => WalletStatus(userId!),
        enabled: !!userId,
    });
};
 