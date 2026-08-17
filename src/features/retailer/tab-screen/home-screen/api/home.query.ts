/**Library */
import { useQuery } from '@tanstack/react-query';

/**Local Import */
import { getServiceCatalog, homeBanner, WalletStatus } from './home.api';
import {
    WalletDetailsResponse,
    homeBannerResponse,
    ServiceWithSubServices,
} from '../model/home.model';
import { homeKeys } from './home.key';

export const useWalletStatus = (userId: string | null) => {
    return useQuery<WalletDetailsResponse>({
        queryKey: homeKeys.walletStatus(userId ?? ''),
        queryFn: () => WalletStatus(userId!),
        enabled: !!userId,
    });
};

export const useServiceCatalog = (userId: string | null) => {
    return useQuery<ServiceWithSubServices[]>({
        queryKey: homeKeys.serviceCatalog(userId ?? ''),
        queryFn: () => getServiceCatalog(userId!),
        enabled: !!userId,
    });
};

export const useHomeBanner = () => {
    return useQuery<homeBannerResponse[]>({
        queryKey: homeKeys.banners(),
        queryFn: () => homeBanner(),
    });
};
