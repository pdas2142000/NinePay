/**Library */
import { useQuery } from '@tanstack/react-query';

/**Local Import */
import { homeBanner, WalletStatus } from './home.api';
import { WalletDetailsResponse, homeBannerResponse } from '../model/home.model';
import { HOME_DATA_STALE_TIME_MS, homeKeys } from './home.key';

export const useWalletStatus = (userId: string | null) => {
    return useQuery<WalletDetailsResponse>({
        queryKey: homeKeys.walletStatus(userId ?? ''),
        queryFn: ({ signal }) => WalletStatus(userId!, signal),
        enabled: !!userId,
        staleTime: HOME_DATA_STALE_TIME_MS,
    });
};

export const useHomeBanner = () => {
    return useQuery<homeBannerResponse[]>({
        queryKey: homeKeys.banners(),
        queryFn: ({ signal }) => homeBanner(signal),
        staleTime: HOME_DATA_STALE_TIME_MS,
    });
};
