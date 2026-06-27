import { WalletDetailsResponse } from '@context/wallet-context/type';
import { makeRequest } from '@comp/make-request/MakeRequest';
import { homeBannerResponse } from '@models/content-models/home-model/home.model';

export const WalletStatus = async (
    userId: string,
): Promise<WalletDetailsResponse> => {
    return makeRequest<WalletDetailsResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallets/${userId}/summary`,
    });
};

export const homeBanner = async () => {
    return makeRequest<homeBannerResponse>({
        service: 'wallet',
        method: 'get',
        url: '/api/v1/users/banners/multitype-doc/presigned-urls',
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
