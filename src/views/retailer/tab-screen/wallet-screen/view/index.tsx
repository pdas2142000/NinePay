/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { WalletScreenStyles as styles } from './styles';
import useWalletInfoViewModel from '@viewmodels/content-viewmodels/wallet/useWalletInfoViewModel';
import WalletActiveRequest from './wallet-active-request/WalletActiveRequest';
import WalletSkeleton from './wallet-skeleton/WalletSkeleton';
import { colors } from '../../../../../theme';
import Transactions from './transactions/Transactions';
import { navigate } from '../../../../../navigation/navigationService';

/**Components */
import ContentLayout from '../../../../../components/layout/content-layout/ContentLayout';
import AppFooter from '@comp/app-footer/AppFooter';
import InternalError from '@comp/internal-error/InternalError';
import InfoBanner from '@comp/info-banner/InfoBanner';

/**Icons */
import WalletIcon from '@svgs/wallet.svg';
import WalletInfoCard from './wallet-info-card/WalletInfoCard';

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
        TotalListItemCount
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
                        {/* <ServiceCard /> */}
                        <View style={styles.np_info_box}>
                            <InfoBanner
                                {...{
                                    isDesignParttenTwo: true,
                                    title: 'Check your wallet transactions with all credits and debits.',
                                    bannerColor: colors.np_primary,
                                    Icon: WalletIcon,
                                    iconSize: 20,
                                    onClickBanner: () => {
                                        navigate('WalletHistoryScreen');
                                    },
                                }}
                            />
                        </View>
                        <Transactions
                            {...{
                                transactionHistoryLoading,
                                transactionHistoryData,
                                TotalListItemCount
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
