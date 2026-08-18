/**Network */
import { makeRequest } from '@core/network/makeRequest';

/**Types */
import type {
    BbpsBillersApiResponse,
    BbpsBillersPageResponse,
} from '../model/bbpsBiller.model';

const BILLERS_PAGE_SIZE = 10;

export const getBillers = async (
    userId: string,
    subServiceId: number | string,
    page: number,
): Promise<BbpsBillersPageResponse> => {
    const response = await makeRequest<BbpsBillersApiResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/catalog/${userId}/sub-services/${subServiceId}/billers`,
        params: {
            page,
            size: BILLERS_PAGE_SIZE,
        },
    });

    if (!Array.isArray(response)) {
        return response;
    }

    return {
        data: response,
        currentPage: page,
        pageSize: BILLERS_PAGE_SIZE,
        totalElements: response.length,
        totalPages: response.length < BILLERS_PAGE_SIZE ? page + 1 : page + 2,
        last: response.length < BILLERS_PAGE_SIZE,
    };
};
