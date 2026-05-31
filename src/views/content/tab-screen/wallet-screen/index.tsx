/**React Imports */
import { View } from 'react-native';
import React, { useRef } from 'react';

/**Local Import */
import { WalletScreenStyles as styles } from './styles';
import WalletInfoCard from './wallet-info-card/WalletInfoCard';
import ServiceCard from './service-cards/ServiceCard';
import Transactions from './transactions/Transactions';

/**Components */
import AnimateView from '../../../../components/common/animate-view/AnimateView';
import AppFooter from '../../../../components/common/app-footer/AppFooter';
import Animated from 'react-native-reanimated';
import useScrollToTopOnFocus from '../../../../hooks/useScrollToTopOnFocus';
import WalletSkeleton from './wallet-skeleton/WalletSkeleton';

/**Main Export */
const WalletScreen: React.FC = () => {
    const scrollRef = useRef<Animated.ScrollView>(null);

    useScrollToTopOnFocus(scrollRef);

    const isLoading = false;
    return (
        <View style={styles.np_container}>
            <Animated.ScrollView
                ref={scrollRef}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.np_scroll_view}
                scrollEnabled={!isLoading}
            >
                {isLoading ? (
                    <WalletSkeleton />
                ) : (
                    <View style={styles.np_content}>
                        <AnimateView
                            {...{
                                translateY: -20,
                                duration: 450,
                                delay: 100,
                            }}
                        >
                            <WalletInfoCard />
                        </AnimateView>
                        {/* Services Cards */}
                        <ServiceCard />

                        {/* Transactions */}
                        <Transactions />

                        {/* App Footer */}
                        <AppFooter />
                    </View>
                )}
            </Animated.ScrollView>
        </View>
    );
};

export default WalletScreen;
