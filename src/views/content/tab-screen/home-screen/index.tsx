/**React Imports */
import { ScrollView, StatusBar, View } from 'react-native';
import React, { useEffect, useRef } from 'react';

/**Local Import */
import { HomeScreenStyles as styles } from './styles';
import AnimateView from '../../../../components/animate-view/AnimateView';
import BankingServices from './banking-services/BankingServices';
import RechargeAndBillService from './recharge-and-bill-service/RechargeAndBillService';
import PopularServices from './popular-services/PopularServices';
import AppFooter from '../../../../components/app-footer/AppFooter';
import HomeHeaderSwapper from './home-header-swapper/HomeHeaderSwapper';
import { useIsFocused } from '@react-navigation/native';

/**Main export */
const HomeScreen: React.FC = () => {
    const scrollRef = useRef<ScrollView>(null);

    const IsFoucused = useIsFocused();

    useEffect(() => {
        scrollRef.current?.scrollTo({
            y: 0,
            animated: true,
        });
    }, [IsFoucused]);

    return (
        <View style={styles.np_container}>
            <StatusBar barStyle="light-content" backgroundColor="#111a7a" />
            <ScrollView
                ref={scrollRef}
                showsVerticalScrollIndicator={false}
                scrollEventThrottle={16}
                contentContainerStyle={styles.np_scroll_content}
            >
                <AnimateView
                    delay={100}
                    duration={500}
                    translateY={-20}
                    opacityValue={1}
                    initialScale={0.98}
                >
                    <HomeHeaderSwapper />
                </AnimateView>
                <View style={styles.np_inner_container}>
                    {/* Wallet Card Animation */}
                    {/* <AnimateView
                    {...{
                        delay: 100,
                        duration: 500,
                        translateY: 25,
                    }}
                >
                    <HomeWalletCard />
                </AnimateView> */}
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
            </ScrollView>
        </View>
    );
};

export default HomeScreen;
