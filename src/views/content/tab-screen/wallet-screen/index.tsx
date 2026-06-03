/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { WalletScreenStyles as styles } from './styles';
import WalletInfoCard from './wallet-info-card/WalletInfoCard';
import ServiceCard from './service-cards/ServiceCard';
import Transactions from './transactions/Transactions';

/**Components */
import AnimateView from '../../../../components/common/animate-view/AnimateView';
import AppFooter from '../../../../components/common/app-footer/AppFooter';
import WalletSkeleton from './wallet-skeleton/WalletSkeleton';
import useWalletInfoViewModel from '../../../../viewmodels/content-viewmodels/wallet/useWalletInfoViewModel';
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';

/**Main Export */
const WalletScreen: React.FC = () => {
    const {
        WalletLoading,
        scrollRef,
        walletStatusData,
        onScroll,
        scrollY,
        refreshWalletStatus,
    } = useWalletInfoViewModel();

    return (
        <ContentLayout
            {...{
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                isScrollWhenLoading: WalletLoading,
                hideHeader: true,
                enableRefresh: true,
                onRefresh: refreshWalletStatus,
            }}
        >
            <View style={styles.np_container}>
                {WalletLoading ? (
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
                            <WalletInfoCard
                                {...{
                                    walletStatusData,
                                }}
                            />
                        </AnimateView>
                        {/* Services Cards */}
                        <ServiceCard
                            {...{
                                walletStatusData,
                            }}
                        />

                        {/* Transactions */}
                        <Transactions />

                        {/* App Footer */}
                        <AppFooter />
                    </View>
                )}
            </View>
        </ContentLayout>
    );
};

export default WalletScreen;
