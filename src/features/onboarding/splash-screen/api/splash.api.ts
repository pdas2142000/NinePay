/** Core */
import { makeRequest } from '@core/network/makeRequest';

/** Local Imports */
import { CompanyDocumentsResponse } from '../model/splashScreen.model';

/** Company branding images service */
export const CompanySplashImageApi = async (
    signal?: AbortSignal,
): Promise<CompanyDocumentsResponse> => {
    return makeRequest<CompanyDocumentsResponse>({
        service: 'onboard',
        method: 'get',
        url: `/api/v1/public/users/company-branding/images`,
        signal,
    });
};
