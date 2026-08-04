/** Liabaries */
import { useQuery } from '@tanstack/react-query';

/** Local Import */
import { CompanyBrandingDetailsApi, CompanyBrandingImageApi, } from './welcome.service';

/** Get company branding images */
export const useCompanyBrandingImage = () => {
    return useQuery({
        queryKey: ['company-branding'],
        queryFn: () => CompanyBrandingImageApi(),
    });
};

/** Get company branding details */
export const useCompanyBrandingDetails = () => {
    return useQuery({
        queryKey: ['company-branding-details'],
        queryFn: () => CompanyBrandingDetailsApi(),
    });
};