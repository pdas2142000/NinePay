/**React Imports */
import { ScrollView, View } from 'react-native';
import React from 'react';

/**Local Import */
import { HomeScreenStyles as styles } from './styles';
import HomeHeader from './home-header/HomeHeader';
import HomeWalletCard from './home-wallet-card/HomeWalletCard';
import AnimateView from '../../../../components/animate-view/AnimateView';
import BankingServices from './banking-services/BankingServices';
import RechargeAndBillService from './recharge-and-bill-service/RechargeAndBillService';
import PopularServices from './popular-services/PopularServices';
import AppFooter from '../../../../components/app-footer/AppFooter';

/**Main export */
const HomeScreen: React.FC = () => {
    return (
        <View style={styles.np_container}>
            <AnimateView
                delay={0}
                duration={500}
                translateY={-20}
                opacityValue={1}
                initialScale={0.98}
            >
                <HomeHeader />
            </AnimateView>
            <ScrollView
                showsVerticalScrollIndicator={false}
                scrollEventThrottle={16}
                contentContainerStyle={styles.np_scroll_content}
            >
                {/* Wallet Card Animation */}
                <AnimateView
                    {...{
                        delay: 100,
                        duration: 500,
                        translateY: 25,
                    }}
                >
                    <HomeWalletCard />
                </AnimateView>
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
            </ScrollView>
        </View>
    );
};

export default HomeScreen;
