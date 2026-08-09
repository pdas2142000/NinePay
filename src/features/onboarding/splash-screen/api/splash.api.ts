/** Local Import */
import { makeRequest } from '@comp/make-request/MakeRequest';
import { CompanyDocumentsResponse, } from '../model/splashScreen.model';

/** Company branding images service */
export const CompanySplashImageApi =
    async (): Promise<CompanyDocumentsResponse> => {
        return makeRequest<CompanyDocumentsResponse>({
            service: 'onboard',
            method: 'get',
            url: `/api/v1/public/users/company-branding/images`,
        });
    };