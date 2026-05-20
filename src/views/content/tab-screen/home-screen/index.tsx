/**React Imports */
import { StatusBar, View } from 'react-native';
import React, { useCallback, useRef, useState } from 'react';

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
import Animated, {
    useAnimatedScrollHandler,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';
import { runOnJS } from 'react-native-worklets';

/**Main export */
const HomeScreen: React.FC = () => {
    const [ScrollValue, setScrollValue] = useState<number>(0);

    const scrollRef = useRef<Animated.ScrollView>(null);
    const showHeader = useSharedValue(0);
    const translateY = useSharedValue(-20);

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

    const handleScrollPosition = (y: number) => {
        setScrollValue(y);
    };

    const onScroll = useAnimatedScrollHandler({
        onScroll: (event) => {
            const currentY = event.contentOffset.y;

            runOnJS(handleScrollPosition)(currentY);

            const shouldShowHeader = currentY > 50;

            showHeader.value = withTiming(shouldShowHeader ? 1 : 0, {
                duration: 250,
            });

            translateY.value = withTiming(shouldShowHeader ? 0 : -20, {
                duration: 250,
            });
        },
    });

    const headerAnimatedStyle = useAnimatedStyle(() => {
        return {
            opacity: showHeader.value,
            transform: [
                {
                    translateY: translateY.value,
                },
            ],
        };
    });

    return (
        <View style={styles.np_container}>
            <StatusBar
                translucent={false}
                barStyle="light-content"
                backgroundColor={colors.np_primary_dark}
            />
            <Animated.View
                style={[styles.np_header_container, headerAnimatedStyle]}
            >
                <HomeHeader
                    {...{
                        ScrollValue,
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
                    <HomeHeaderSwapper />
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
