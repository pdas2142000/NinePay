/**Context */
import { WalletDetailsResponse } from '@store/wallet/wallet.type';

/**Local Import */
import { makeRequest } from '@core/network/makeRequest';
import {
    CatalogId,
    homeBannerResponse,
    ServiceResponse,
    ServiceWithSubServices,
    SubServiceResponse,
} from '../model/home.model';

export const WalletStatus = async (
    userId: string,
): Promise<WalletDetailsResponse> => {
    return makeRequest<WalletDetailsResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallets/${userId}/summary`,
    });
};

export const homeBanner = async (): Promise<homeBannerResponse[]> => {
    return makeRequest<homeBannerResponse[]>({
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

export const getServices = async (
    userId: string,
): Promise<ServiceResponse[]> => {
    return makeRequest<ServiceResponse[]>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/catalog/${userId}/services`,
    });
};

export const getSubServices = async (
    userId: string,
    serviceId: CatalogId,
): Promise<SubServiceResponse[]> => {
    return makeRequest<SubServiceResponse[]>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/catalog/${userId}/services/${serviceId}/sub-services`,
    });
};

export const getServiceCatalog = async (
    userId: string,
): Promise<ServiceWithSubServices[]> => {
    const services = await getServices(userId);

    if (!Array.isArray(services)) {
        throw { message: 'Invalid services response' };
    }

    const sortedServices = [...services].sort(
        (first, second) => first.sortOrder - second.sortOrder,
    );

    return Promise.all(
        sortedServices.map(async (serviceItem) => {
            const subServices = await getSubServices(userId, serviceItem.id);

            if (!Array.isArray(subServices)) {
                throw { message: 'Invalid sub-services response' };
            }

            return {
                ...serviceItem,
                subServices: [...subServices].sort(
                    (first, second) => first.sortOrder - second.sortOrder,
                ),
            };
        }),
    );
};
