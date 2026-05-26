/**React Imports */
import { StatusBar, View } from 'react-native';
import React from 'react';

/**Local Import */
import { HomeScreenStyles as styles } from './styles';
import BankingServices from './banking-services/BankingServices';
import RechargeAndBillService from './recharge-and-bill-service/RechargeAndBillService';
import PopularServices from './popular-services/PopularServices';
import AppFooter from '../../../../components/app-footer/AppFooter';
import HomeHeaderSwapper from './home-header-swapper/HomeHeaderSwapper';
import HomeHeader from './home-header/HomeHeader';

/**Components */
import AnimateView from '../../../../components/animate-view/AnimateView';

/**Liabarys */
import Animated from 'react-native-reanimated';
import useHomeViewModels from '../../../../viewmodels/content-viewmodels/home/useHomeViewModels';

/**Main export */
const HomeScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        headerAnimatedStyle,
        scrollRef,
        WalletStatus,
    } = useHomeViewModels();

    return (
        <View style={styles.np_container}>
            <StatusBar translucent={false} />
            <Animated.View
                style={[styles.np_header_container, headerAnimatedStyle]}
            >
                <HomeHeader scrollY={scrollY} />
            </Animated.View>
            <Animated.ScrollView
                ref={scrollRef}
                showsVerticalScrollIndicator={false}
                scrollEventThrottle={16}
                onScroll={onScroll}
                contentContainerStyle={styles.np_scroll_content}
            >
                <AnimateView
                    delay={100}
                    duration={500}
                    translateY={-20}
                    opacityValue={1}
                    initialScale={0.98}
                >
                    <HomeHeaderSwapper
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
            </Animated.ScrollView>
        </View>
    );
};

export default HomeScreen;
