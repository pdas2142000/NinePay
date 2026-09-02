/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { HomeScreenStyles as styles } from './styles';
import HomeServices from './services/HomeServices';
import BbpsServiceBanner from './bbps-service-banner/BbpsServiceBanner';
import useHomeViewModel from '../viewmodel/useHomeViewModel';
import HomeBanner from './home-banner/HomeBanner';
import { HomeSkeleton } from './HomeSkeleton';
import OfferCarousel from './offer-carousel/OfferCarousel';

/**Components */
import AppFooter from '@comp/app-footer';
import { ContentLayout } from '@layout';

/**Libraries */
import Animated, {
    Extrapolation,
    interpolate,
    useAnimatedStyle,
} from 'react-native-reanimated';

/**Main export */
const HomeScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        headerAnimatedStyle,
        scrollRef,
        refreshing,
        onRefresh,
        isHomeLoading,
        homeBannerData,
        serviceCatalogData,
        serviceCatalogError,
    } = useHomeViewModel();

    const bannerParallaxStyle = useAnimatedStyle(() => {
        const offset = scrollY.value;

        return {
            opacity: interpolate(
                offset,
                [0, 280],
                [1, 0.78],
                Extrapolation.CLAMP,
            ),
            transform: [
                {
                    translateY: interpolate(
                        offset,
                        [-140, 0, 280],
                        [-62, 0, 196],
                        Extrapolation.CLAMP,
                    ),
                },
                {
                    scale: interpolate(
                        offset,
                        [-140, 0, 280],
                        [1.2, 1, 1.055],
                        Extrapolation.CLAMP,
                    ),
                },
            ],
        };
    });

    return (
        <ContentLayout
            {...{
                scrollRef,
                onScroll,
                homeHeaderAnimStyle: headerAnimatedStyle,
                scrollY,
                isHomeHeader: true,
                refreshing: refreshing,
                onRefresh: onRefresh,
                enableRefresh: true,
                isScrollWhenLoading: isHomeLoading,
                refreshControlOffset: 10,
            }}
        >
            {isHomeLoading ? (
                <HomeSkeleton />
            ) : (
                <>
                    <Animated.View
                        style={[styles.np_banner_parallax, bannerParallaxStyle]}
                    >
                        <HomeBanner />
                    </Animated.View>
                    <View style={styles.np_inner_container}>
                        <HomeServices
                            services={serviceCatalogData ?? []}
                            isError={serviceCatalogError}
                        >
                            <BbpsServiceBanner />
                        </HomeServices>
                        <OfferCarousel offers={homeBannerData ?? []} />
                        <AppFooter />
                    </View>
                </>
            )}
        </ContentLayout>
    );
};

export default HomeScreen;
