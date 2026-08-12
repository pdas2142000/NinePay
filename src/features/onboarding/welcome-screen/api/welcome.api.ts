/** Core */
import { makeRequest } from '@core/network/makeRequest';

/** Local Imports */
import {
    CompanyBrandingDetailsResponse,
    CompanyDocumentsResponse,
} from '../model/welcome.model';

/** Company branding images service */
export const CompanyBrandingImageApi =
    async (): Promise<CompanyDocumentsResponse> => {
        return makeRequest<CompanyDocumentsResponse>({
            service: 'onboard',
            method: 'get',
            url: `/api/v1/public/users/company-branding/images`,
        });
    };

/** Company branding details service */
export const CompanyBrandingDetailsApi =
    async (): Promise<CompanyBrandingDetailsResponse> => {
        return makeRequest<CompanyBrandingDetailsResponse>({
            service: 'onboard',
            method: 'get',
            url: `/api/v1/public/users/company-branding/mobile/details`,
        });
    };
