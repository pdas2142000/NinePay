/** Libraries */
import { useQuery } from '@tanstack/react-query';

/** Local Imports */
import { CompanySplashImageApi } from './splash.api';
import { splashKeys } from './splash.key';

/** Get company branding images */
export const useCompanySplashImage = () => {
    return useQuery({
        queryKey: splashKeys.companyImage(),
        queryFn: ({ signal }) => CompanySplashImageApi(signal),
        retry: 1,
        staleTime: 5 * 60 * 1000,
    });
};
