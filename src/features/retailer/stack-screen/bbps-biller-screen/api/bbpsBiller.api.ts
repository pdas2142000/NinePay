/**Network */
import { makeRequest } from '@core/network/makeRequest';

/**Types */
import type { BbpsBillersPageResponse } from '../model/bbpsBiller.model';

export const getBillers = (
    userId: string,
    subServiceId: number | string,
    page: number,
): Promise<BbpsBillersPageResponse> =>
    makeRequest<BbpsBillersPageResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/catalog/${userId}/sub-services/${subServiceId}/billers`,
        params: {
            page,
            size: 10,
        },
    });
