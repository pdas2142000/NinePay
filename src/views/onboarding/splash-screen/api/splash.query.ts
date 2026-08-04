/** Liabaries */
import { useQuery } from '@tanstack/react-query';

/** Local Import */
import { CompanySplashImageApi } from './splash.service';

/** Get company branding images */
export const useCompanySplashImage = () => {

    return useQuery({
        queryKey: ['company-splash'],
        queryFn: () => CompanySplashImageApi(),
    });
};