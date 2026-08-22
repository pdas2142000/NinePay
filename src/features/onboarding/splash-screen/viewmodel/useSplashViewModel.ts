/** Local Imports */
import { useCompanySplashImage } from '../api/splash.query';

/** Main Export */
const useSplashViewModel = () => {
    const { data, isPending, isError } = useCompanySplashImage();

    const splashImage = data?.documents?.find(
        (item) =>
            item.documentType?.trim().toUpperCase() ===
                'ANDROID_SPLASH_LOGO' && Boolean(item.url?.trim()),
    );

    return { splashImage, isPending, isError };
};

export default useSplashViewModel;
