import { makeRequest } from '@core/network/makeRequest';
import type { SocialLinksResponse } from '../model/socialLinks.model';

export const getSocialLinks = () =>
    makeRequest<SocialLinksResponse>({
        service: 'onboard',
        method: 'get',
        url: '/api/v1/public/users/company-branding/web/details',
    });
