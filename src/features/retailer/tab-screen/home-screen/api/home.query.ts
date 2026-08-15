/**Library */
import { useQuery } from '@tanstack/react-query';

/**Local Import */
import { homeBanner, WalletStatus } from './home.api';
import {
    WalletDetailsResponse,
    homeBannerResponse,
} from '../model/home.model';
import { homeKeys } from './home.key';

export const useWalletStatus = (userId: string | null) => {
    return useQuery<WalletDetailsResponse>({
        queryKey: homeKeys.walletStatus(userId ?? ''),
        queryFn: () => WalletStatus(userId!),
        enabled: !!userId,
    });
};

export const useHomeBanner = () => {
    return useQuery<homeBannerResponse[]>({
        queryKey: homeKeys.banners(),
        queryFn: () => homeBanner(),
    });
};
