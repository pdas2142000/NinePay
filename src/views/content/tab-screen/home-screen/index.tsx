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
import Animated, { useAnimatedReaction } from 'react-native-reanimated';
import { useAnimatedHeader } from '../../../../hooks/useAnimatedHeader';
import { runOnJS } from 'react-native-worklets';
import { useFocusEffect } from '@react-navigation/native';

/**Main export */
const HomeScreen: React.FC = () => {
    const { scrollY, onScroll, headerAnimatedStyle } = useAnimatedHeader();

    const updateStatusBar = (isDark: boolean) => {
        StatusBar.setBarStyle(isDark ? 'dark-content' : 'light-content', true);

        StatusBar.setBackgroundColor(
            isDark ? colors.np_white : colors.np_primary_dark,
            true,
        );
    };

    const IsWalletActive = false;
    const scrollRef = useRef<Animated.ScrollView>(null);

    /**
     * Always scroll to top when screen focused
     */
    useFocusEffect(
        useCallback(() => {
            scrollRef.current?.scrollTo({
                y: 0,
                animated: false,
            });

            scrollY.value = 0;

            StatusBar.setBarStyle('light-content');
            StatusBar.setBackgroundColor(colors.np_primary_dark);

            return () => {};
        }, [scrollRef, scrollY]),
    );

    /**
     * Update StatusBar only when threshold changes
     */
    useAnimatedReaction(
        () => scrollY.value > 185,
        (isDark, prev) => {
            if (isDark !== prev) {
                runOnJS(updateStatusBar)(isDark);
            }
        },
    );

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
