import { WalletDetailsResponse } from '@context/wallet-context/type';
import { makeRequest } from '@comp/make-request/MakeRequest';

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
    return makeRequest({
        service: 'wallet',
        method: 'get',
        url: '/api/v1/users/banners/multitype-doc/presigned-urls',
        params: {
            bannerType: ['OFFER', 'FESTIVAL'],
        },
    });
};
