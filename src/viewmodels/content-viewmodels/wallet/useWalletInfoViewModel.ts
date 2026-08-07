import { useAuth } from '../../../context/auth-context/AuthContext';
import useScrollToTopOnFocus from '../../../hooks/useScrollToTopOnFocus';
import { useWalletStatus } from '../../../services/content/home/home.query';
import useScrollHandler from '../../../hooks/useScrollHandler';
import combineLoading from '../../../utils/combineLoading';
import { useEffect } from 'react';
import { useWallet } from '@context/wallet-context/WalletContext';
import { usePullToRefresh } from '@hooks/usePullToRefresh';

import {
    useRechargeRequest,
    usePGTransactionHistory,
} from '@screens/content/tab-screen/wallet-screen/api/wallet.query';

const useWalletInfoViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { setWalletDetails, walletDetails } = useWallet();
    const { userId } = useAuth();

    useScrollToTopOnFocus(scrollRef);

    const isWalletApproved = walletDetails?.walletUserStatus === 'APPROVED';

    /**
     * Wallet Status
     */
    const {
        data: walletStatusData,
        refetch: refreshWalletStatus,
        isLoading: walletLoading,
        isError: dashboardError,
    } = useWalletStatus(userId);

    /**
     * Transaction History
     */
    const { data: PGTransation, isLoading: transactionHistoryLoading } =
        usePGTransactionHistory(userId ?? null);
    const { data: RechargeRequestData, isLoading: RechargeRequestLoading } =
        useRechargeRequest(userId ?? null);

    const AllTransactions = [
        ...(PGTransation?.content ?? []),
        ...(RechargeRequestData?.content ?? []),
    ].sort(
        (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

    /**
     * Wallet Loading
     */
    const WalletLoading = combineLoading(walletLoading);

    /**
     * Pull to refresh
     */
    const { refreshing, onRefresh } = usePullToRefresh([
        refreshWalletStatus,
        // PGTransactionHistoryRefetch,
    ]);

    /**
     * Set wallet details
     */
    useEffect(() => {
        if (walletStatusData) {
            setWalletDetails(walletStatusData);
        }
    }, [walletStatusData, setWalletDetails]);

    const TotalListItemCount =
        (PGTransation?.totalElements ?? 0) +
        (RechargeRequestData?.totalElements ?? 0);

    return {
        scrollRef,
        WalletLoading,
        scrollY,
        onScroll,
        onRefresh,
        refreshing,
        walletDetails,
        isWalletApproved,
        transactionHistoryLoading: combineLoading(
            transactionHistoryLoading,
            RechargeRequestLoading,
        ),
        transactionHistoryData: AllTransactions,
        dashboardError,
        TotalListItemCount,
    };
};

export default useWalletInfoViewModel;
