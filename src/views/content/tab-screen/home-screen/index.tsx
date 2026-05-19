/**React Imports */
import {
    NativeScrollEvent,
    NativeSyntheticEvent,
    ScrollView,
    View,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';

/**Local Import */
import { HomeScreenStyles as styles } from './styles';
import HomeHeader from './home-header/HomeHeader';
import { useSharedValue } from 'react-native-reanimated';
import HomeWalletCard from './home-wallet-card/HomeWalletCard';
import AnimateView from '../../../../components/animate-view/AnimateView';
import { useIsFocused } from '@react-navigation/native';
import BankingServices from './banking-services/BankingServices';
import RechargeAndBillService from './recharge-and-bill-service/RechargeAndBillService';
import PopularServices from './popular-services/PopularServices';

/**Main export */
const HomeScreen: React.FC = () => {
    const [showShadow, setShowShadow] = useState<boolean>(false);
    const scrollY = useSharedValue(0);
    const isFocused = useIsFocused();

    const handleScroll = useCallback(
        (event: NativeSyntheticEvent<NativeScrollEvent>) => {
            scrollY.value = event.nativeEvent.contentOffset.y;
        },
        [scrollY],
    );

    //     const [showText, setShowText] = useState(false);

    //   const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    //     const scrollY = event.nativeEvent.contentOffset.y;

    //     if (scrollY > 20) {
    //       setShowText(true);
    //     } else {
    //       setShowText(false);
    //     }
    //   };

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowShadow(true);
        }, 600);

        return () => {
            clearTimeout(timer);
            setShowShadow(false);
        };
    }, [isFocused]);

    return (
        <View style={styles.np_container}>
            <AnimateView
                delay={0}
                duration={500}
                translateY={-20}
                opacityValue={1}
                initialScale={0.98}
            >
                <HomeHeader scrollY={scrollY} />
            </AnimateView>

            <ScrollView
                showsVerticalScrollIndicator={false}
                onScroll={handleScroll}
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
                    <HomeWalletCard showShadow={showShadow} />
                </AnimateView>
                <AnimateView
                    {...{
                        delay: 250,
                        duration: 500,
                        translateY: 25,
                    }}
                >
                    <BankingServices showShadow={showShadow} />
                </AnimateView>
                <AnimateView
                    {...{
                        delay: 300,
                        duration: 500,
                        translateY: 25,
                    }}
                >
                    <RechargeAndBillService showShadow={showShadow} />
                </AnimateView>
                <AnimateView
                    {...{
                        delay: 450,
                        duration: 500,
                        translateY: 25,
                    }}
                >
                    <PopularServices showShadow={showShadow} />
                </AnimateView>
            </ScrollView>
        </View>
    );
};

export default HomeScreen;
