/**Network */
import { makeRequest } from '@core/network/makeRequest';

/**Types */
import type { BbpsBillerResponse } from '../model/bbpsBiller.model';

export const getBillers = (
    userId: string,
    subServiceId: number | string,
): Promise<BbpsBillerResponse[]> =>
    makeRequest<BbpsBillerResponse[]>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/catalog/${userId}/sub-services/${subServiceId}/billers`,
    });
