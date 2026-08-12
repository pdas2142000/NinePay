/** Libraries */
import { useQuery } from '@tanstack/react-query';

/** Local Imports */
import {
    CompanyBrandingDetailsApi,
    CompanyBrandingImageApi,
} from './welcome.api';
import { welcomeKeys } from './welcome.key';

/** Get company branding images */
export const useCompanyBrandingImage = () => {
    return useQuery({
        queryKey: welcomeKeys.brandingImage(),
        queryFn: () => CompanyBrandingImageApi(),
    });
};

/** Get company branding details */
export const useCompanyBrandingDetails = () => {
    return useQuery({
        queryKey: welcomeKeys.brandingDetails(),
        queryFn: () => CompanyBrandingDetailsApi(),
    });
};
