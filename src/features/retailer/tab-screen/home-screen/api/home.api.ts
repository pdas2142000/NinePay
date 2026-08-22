/**Context */
import { WalletDetailsResponse } from '@store/wallet/wallet.type';

/**Local Import */
import { makeRequest } from '@core/network/makeRequest';
import { homeBannerResponse } from '../model/home.model';

export const WalletStatus = async (
    userId: string,
    signal?: AbortSignal,
): Promise<WalletDetailsResponse> => {
    return makeRequest<WalletDetailsResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallets/${userId}/summary`,
        signal,
    });
};

export const homeBanner = async (
    signal?: AbortSignal,
): Promise<homeBannerResponse[]> => {
    return makeRequest<homeBannerResponse[]>({
        service: 'wallet',
        method: 'get',
        url: '/api/v1/users/banners/multitype-doc/presigned-urls',
        signal,
        params: {
            bannerType: [
                'OFFER',
                'FESTIVAL',
                'CASHBACK',
                'REWARD',
                'REFERRAL',
                'RECHARGE',
                'NEW_FEATURE',
            ],
        },
    });
};
