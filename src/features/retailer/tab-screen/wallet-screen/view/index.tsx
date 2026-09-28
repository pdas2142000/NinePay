/**React Imports */
import { View } from 'react-native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**Local Import */
import { WalletScreenStyles as styles } from './styles';
import useWalletInfoViewModel from '../viewmodel/useWalletInfoViewModel';
import WalletActiveRequest from './wallet-active-request/WalletActiveRequest';
import WalletSkeleton from './wallet-skeleton/WalletSkeleton';
import Transactions from './transactions/Transactions';
import { navigate } from '@navigation/navigationService';
import WalletInfoCard from './wallet-info-card/WalletInfoCard';

/**Components */
import { ContentLayout } from '@layout';
import AppFooter from '@comp/app-footer';
import InternalError from '@comp/internal-error';
import ActionListCard from '@comp/action-list-card';

/**Icons */
import WalletIcon from '@svgs/wallet.svg';

/**Styles */
import { colors, IconProps } from '@theme';

/**Main Export */
const WalletScreen: React.FC = () => {
    const insets = useSafeAreaInsets();

    const {
        WalletLoading,
        scrollRef,
        onScroll,
        scrollY,
        onRefresh,
        refreshing,
        walletDetails,
        isWalletApproved,
        transactionHistoryLoading,
        transactionHistoryData,
        dashboardError,
        TotalListItemCount,
    } = useWalletInfoViewModel();

    return (
        <View style={styles.np_screen}>
            <ContentLayout
                {...{
                    onScroll: onScroll,
                    scrollY: scrollY,
                    scrollRef: scrollRef,
                    isScrollWhenLoading: WalletLoading,
                    hideHeader: true,
                    enableRefresh: true,
                    onRefresh: onRefresh,
                    refreshing: refreshing,
                    refreshControlOffset: 10,
                }}
            >
                <View style={styles.np_container}>
                    {WalletLoading ? (
                        <WalletSkeleton />
                    ) : dashboardError ? (
                        <InternalError />
                    ) : isWalletApproved ? (
                        <View style={styles.np_content}>
                            <WalletInfoCard />
                            <View style={styles.np_info_box}>
                                <ActionListCard
                                    title="Wallet Transactions"
                                    subtitle="View all wallet credits and debits"
                                    onPress={() =>
                                        navigate('WalletTransactionsScreen')
                                    }
                                    accessibilityLabel="Open wallet transactions"
                                    leading={
                                        <WalletIcon
                                            {...IconProps(19)}
                                            fill={colors.np_primary}
                                        />
                                    }
                                    showChevron
                                />
                            </View>
                            <Transactions
                                {...{
                                    transactionHistoryLoading,
                                    transactionHistoryData,
                                    TotalListItemCount,
                                }}
                            />
                            <AppFooter />
                        </View>
                    ) : (
                        <WalletActiveRequest
                            status={walletDetails?.walletUserStatus}
                        />
                    )}
                </View>
            </ContentLayout>
            <View
                pointerEvents="none"
                style={[styles.np_status_bar_scrim, { height: insets.top }]}
            />
        </View>
    );
};

export default WalletScreen;
