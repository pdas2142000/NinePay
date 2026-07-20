import { useQuery } from '@tanstack/react-query';
import {
    CompanyBrandingDetailsApi,
    CompanyBrandingImageApi,
} from './welcome.service';

/**
 * get company branding and all images
 * @returns
 */
export const useCompanyBrandingImage = () => {
    return useQuery({
        queryKey: ['company-branding'],
        queryFn: () => CompanyBrandingImageApi(),
    });
};

/**
 * get company branding details
 * @returns
 */
export const useCompanyBrandingDetails = () => {
    return useQuery({
        queryKey: ['company-branding-details'],
        queryFn: () => CompanyBrandingDetailsApi(),
    });
};
