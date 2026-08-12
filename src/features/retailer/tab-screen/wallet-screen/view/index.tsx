/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { WalletScreenStyles as styles } from './styles';
import useWalletInfoViewModel from '../viewmodel/useWalletInfoViewModel';
import WalletActiveRequest from './wallet-active-request/WalletActiveRequest';
import WalletSkeleton from './wallet-skeleton/WalletSkeleton';
import { colors, IconProps } from '@theme';
import Transactions from './transactions/Transactions';
import { navigate } from '@navigation/navigationService';

/**Components */
import { ContentLayout } from '@layout';
import AppFooter from '@comp/app-footer';
import InternalError from '@comp/internal-error';

/**Icons */
import WalletIcon from '@svgs/wallet.svg';
import WalletInfoCard from './wallet-info-card/WalletInfoCard';
import ActionListCard from '@comp/action-list-card';

/**Main Export */
const WalletScreen: React.FC = () => {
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
                                title="Wallet History"
                                subtitle="View all wallet credits and debits"
                                onPress={() => navigate('WalletHistoryScreen')}
                                accessibilityLabel="Open wallet history"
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
    );
};

export default WalletScreen;
