/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { HomeScreenStyles as styles } from './styles';
import BankingServices from './banking-services/BankingServices';
import RechargeAndBillService from './recharge-and-bill-service/RechargeAndBillService';
import PopularServices from './popular-services/PopularServices';
import AppFooter from '../../../../components/common/app-footer/AppFooter';

/**Components */
import AnimateView from '../../../../components/common/animate-view/AnimateView';

/**Liabarys */
import useHomeViewModels from '../../../../viewmodels/content-viewmodels/home/useHomeViewModels';
import HomeBanner from './home-banner/HomeBanner';
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import { HomeSkeleton } from './HomeSkeleton';

/**Main export */
const HomeScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        headerAnimatedStyle,
        scrollRef,
        WalletStatus,
        refreshing,
        onRefresh,
    } = useHomeViewModels();

    const isLoading = false;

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
                isScrollWhenLoading: isLoading,
            }}
        >
            {isLoading ? (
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
                        <HomeBanner
                            {...{
                                WalletStatus,
                            }}
                        />
                    </AnimateView>
                    <View style={styles.np_inner_container}>
                        {/* Banking Services */}
                        <AnimateView
                            {...{
                                delay: 250,
                                duration: 500,
                                translateY: 25,
                            }}
                        >
                            <BankingServices />
                        </AnimateView>

                        {/* Recharge & Bill Services */}
                        <AnimateView
                            {...{
                                delay: 300,
                                duration: 500,
                                translateY: 25,
                            }}
                        >
                            <RechargeAndBillService />
                        </AnimateView>
                        <AnimateView
                            {...{
                                delay: 450,
                                duration: 500,
                                translateY: 25,
                            }}
                        >
                            <PopularServices />
                        </AnimateView>
                        <AppFooter />
                    </View>
                </>
            )}
        </ContentLayout>
    );
};

export default HomeScreen;
