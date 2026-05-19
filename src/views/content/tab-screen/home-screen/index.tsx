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
            </ScrollView>
        </View>
    );
};

export default HomeScreen;
