import { useQuery } from '@tanstack/react-query';
import { homeBanner, WalletStatus } from './home.api';
import { WalletDetailsResponse,homeBannerResponse } from '@models/content-models/home-model/home.model';

export const useWalletStatus = (userId: string | null) => {
    return useQuery<WalletDetailsResponse>({
        queryKey: ['wallet_status', userId ?? ''],
        queryFn: () => WalletStatus(userId!),
        enabled: !!userId,
    });
};

export const useHomeBanner = () => {
    return useQuery<homeBannerResponse>({
        queryKey: ['home_banner'],
        queryFn: () => homeBanner(),
    });
};
