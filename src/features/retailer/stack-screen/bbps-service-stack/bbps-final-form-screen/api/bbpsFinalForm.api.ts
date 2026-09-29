/**Network */
import { makeRequest } from '@core/network/makeRequest';

/**Types */
import type {
    BbpsBillerMetadataResponse,
    BbpsFetchBillPayload,
    BbpsFetchBillResponse,
} from '../model/bbpsFinalForm.model';

export const getCurrentBillerMetadata = (
    userId: string,
    billerId: number | string,
): Promise<BbpsBillerMetadataResponse> =>
    makeRequest<BbpsBillerMetadataResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/catalog/${userId}/billers/${billerId}/metadata/current`,
    });

export const fetchBbpsBill = (
    payload: BbpsFetchBillPayload,
): Promise<BbpsFetchBillResponse> =>
    makeRequest<BbpsFetchBillResponse, BbpsFetchBillPayload>({
        service: 'wallet',
        method: 'post',
        url: '/api/v1/users/bbps/bill-fetch',
        data: payload,
    });
