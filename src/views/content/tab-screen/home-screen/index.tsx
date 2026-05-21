/**React Imports */
import { StatusBar, View } from 'react-native';
import React, { useCallback, useRef } from 'react';

/**Local Import */
import { HomeScreenStyles as styles } from './styles';
import BankingServices from './banking-services/BankingServices';
import RechargeAndBillService from './recharge-and-bill-service/RechargeAndBillService';
import PopularServices from './popular-services/PopularServices';
import AppFooter from '../../../../components/app-footer/AppFooter';
import HomeHeaderSwapper from './home-header-swapper/HomeHeaderSwapper';
import HomeHeader from './home-header/HomeHeader';
import { colors } from '../../../../theme';

/**Components */
import AnimateView from '../../../../components/animate-view/AnimateView';

/**Liabarys */
import { useFocusEffect } from '@react-navigation/native';
import Animated from 'react-native-reanimated';
import { useAnimatedHeader } from '../../../../hooks/useAnimatedHeader';

/**Main export */
const HomeScreen: React.FC = () => {
    const { scrollValue, onScroll, headerAnimatedStyle } = useAnimatedHeader();

    const scrollRef = useRef<Animated.ScrollView>(null);
    const IsWalletActive = false;

    useFocusEffect(
        useCallback(() => {
            StatusBar.setBarStyle('light-content');
            StatusBar.setBackgroundColor(colors.np_primary);

            scrollRef.current?.scrollTo({
                y: 0,
                animated: true,
            });
        }, []),
    );

    return (
        <View style={styles.np_container}>
            <StatusBar
                translucent={false}
                barStyle={scrollValue > 148 ? 'dark-content' : 'light-content'}
                backgroundColor={
                    scrollValue > 148 ? colors.np_white : colors.np_primary_dark
                }
            />
            <Animated.View
                style={[styles.np_header_container, headerAnimatedStyle]}
            >
                <HomeHeader
                    {...{
                        scrollValue,
                    }}
                />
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
                            IsWalletActive,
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
