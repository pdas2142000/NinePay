/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { HomeScreenStyles as styles } from './styles';
import Categories from './categories/Categories';
import BankingServices from './banking-services/BankingServices';
import BbpsServiceBanner from './bbps-service-banner/BbpsServiceBanner';
import AppFooter from '@comp/app-footer';

/**Components */
import AnimateView from '@comp/animate-view';

/**Libraries */
import Animated, {
    Extrapolation,
    interpolate,
    useAnimatedStyle,
} from 'react-native-reanimated';
import useHomeViewModel from '../viewmodel/useHomeViewModel';
import HomeBanner from './home-banner/HomeBanner';
import { ContentLayout } from '@layout';
import { HomeSkeleton } from './HomeSkeleton';

/**Main export */
const HomeScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        headerAnimatedStyle,
        scrollRef,
        refreshing,
        onRefresh,
        DashboardLoading,
        homeBannerData,
    } = useHomeViewModel();

    const bannerParallaxStyle = useAnimatedStyle(() => {
        const offset = scrollY.value;

        return {
            opacity: interpolate(
                offset,
                [0, 220],
                [1, 0.72],
                Extrapolation.CLAMP,
            ),
            transform: [
                {
                    translateY: interpolate(
                        offset,
                        [-160, 0, 300],
                        [-80, 0, 135],
                        Extrapolation.CLAMP,
                    ),
                },
                {
                    scale: interpolate(
                        offset,
                        [-160, 0, 300],
                        [1.3, 1, 1.04],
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
                isScrollWhenLoading: DashboardLoading,
            }}
        >
            {DashboardLoading ? (
                <HomeSkeleton />
            ) : (
                <>
                    <AnimateView
                        delay={100}
                        duration={500}
                        translateY={-20}
                        opacityValue={1}
                        initialScale={0.98}
                    >
                        <Animated.View
                            style={[
                                styles.np_banner_parallax,
                                bannerParallaxStyle,
                            ]}
                        >
                            <HomeBanner homeBannerData={homeBannerData ?? []} />
                        </Animated.View>
                    </AnimateView>
                    <View style={styles.np_inner_container}>
                        <AnimateView
                            {...{
                                delay: 250,
                                duration: 500,
                                translateY: 25,
                            }}
                        >
                            <Categories />
                        </AnimateView>
                        <AnimateView delay={325} duration={500} translateY={25}>
                            <BbpsServiceBanner />
                        </AnimateView>
                        <AnimateView delay={400} duration={500} translateY={25}>
                            <BankingServices />
                        </AnimateView>
                        <AppFooter />
                    </View>
                </>
            )}
        </ContentLayout>
    );
};

export default HomeScreen;
