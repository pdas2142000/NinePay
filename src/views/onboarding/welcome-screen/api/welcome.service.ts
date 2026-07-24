import { makeRequest } from '@comp/make-request/MakeRequest';
import {
    CompanyBrandingDetailsResponse,
    CompanyDocumentsResponse,
} from '../model/welcome.model';

/**
 * get company branding and all images api
 * @returns
 */
export const CompanyBrandingImageApi =
    async (): Promise<CompanyDocumentsResponse> => {
        return makeRequest<CompanyDocumentsResponse>({
            service: 'onboard',
            method: 'get',
            url: `/api/v1/public/users/company-branding/images`,
        });
    };

/**
 * get company branding details api
 * @returns
 */
export const CompanyBrandingDetailsApi =
    async (): Promise<CompanyBrandingDetailsResponse> => {
        return makeRequest<CompanyBrandingDetailsResponse>({
            service: 'onboard',
            method: 'get',
            url: `/api/v1/public/users/company-branding/mobile/details`,
        });
    };
