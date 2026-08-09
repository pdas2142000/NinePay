/** Liabaries */
import { useQuery } from '@tanstack/react-query';

/** Local Import */
import { CompanySplashImageApi } from './splash.api';
import { splashKeys } from './splash.key';

/** Get company branding images */
export const useCompanySplashImage = () => {

    return useQuery({
        queryKey: splashKeys.companyImage(),
        queryFn: () => CompanySplashImageApi(),
    });
};
