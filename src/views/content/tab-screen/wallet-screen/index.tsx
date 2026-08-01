/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { WalletScreenStyles as styles } from './styles';
import WalletInfoCard from './wallet-info-card/WalletInfoCard';
import ServiceCard from './service-cards/ServiceCard';
import Transactions from './transactions/Transactions';
import useWalletInfoViewModel from '@viewmodels/content-viewmodels/wallet/useWalletInfoViewModel';
import WalletActiveRequest from './wallet-active-request/WalletActiveRequest';
import WalletSkeleton from './wallet-skeleton/WalletSkeleton';
import { colors } from '../../../../theme';
import { navigate } from '../../../../navigation/navigationService';

/**Components */
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import AppFooter from '@comp/app-footer/AppFooter';
import InternalError from '@comp/internal-error/InternalError';
import InfoBanner from '@comp/info-banner/InfoBanner';

/**Icons */
import TrackIcon from '@svgs/track.svg';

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
        updatedTransactionHistory,
        transactionHistoryLoading,
        transactionHistoryData,
        dashboardError,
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
                        <ServiceCard />
                        <View style={styles.np_info_box}>
                            <InfoBanner
                                {...{
                                    isDesignParttenTwo: true,
                                    title: 'Track the status of all your requests in one place.',
                                    bannerColor: colors.np_primary,
                                    Icon: TrackIcon,
                                    iconSize: 20,
                                    onClickBanner: () => {
                                        navigate('TrackRequestScreen');
                                    },
                                }}
                            />
                        </View>
                        <Transactions
                            {...{
                                updatedTransactionHistory,
                                transactionHistoryLoading,
                                transactionHistoryData,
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
