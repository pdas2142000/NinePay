/**Local Import */
import { makeRequest } from '@core/network/makeRequest';
import { RetailerDocumentsResponse } from '../model/document.model';

export const getRetailerDocuments = (
    userId: string,
    displayId: string,
): Promise<RetailerDocumentsResponse> =>
    makeRequest<RetailerDocumentsResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/${userId}/documents`,
        params: { displayId },
    });
