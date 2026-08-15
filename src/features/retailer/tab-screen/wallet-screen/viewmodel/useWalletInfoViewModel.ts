/**React Imports */
import { useEffect } from 'react';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';
import { useWallet } from '@store/wallet/wallet.selector';

/**Hooks */
import {
    usePullToRefresh,
    useScrollHandler,
    useScrollToTopOnFocus,
} from '@hooks';

/**Local Import */
import { useWalletStatus } from '@features/retailer/tab-screen/home-screen/api/home.query';
import { combineLoading } from '@utils';
import {
    useRechargeRequest,
    usePGTransactionHistory,
} from '@features/retailer/tab-screen/wallet-screen/api/wallet.query';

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
    const {
        data: PGTransation,
        isLoading: transactionHistoryLoading,
        refetch: refetchPGTransactionHistory,
    } = usePGTransactionHistory(userId ?? null);
    const {
        data: RechargeRequestData,
        isLoading: RechargeRequestLoading,
        refetch: refetchRechargeRequest,
    } = useRechargeRequest(userId ?? null);

    const AllTransactions = [
        // need to add updated id to filter
        ...(PGTransation?.data?.filter(
            (item) =>
                !['PAYMENT_FORM_CREATED', 'INITIATED'].includes(
                    item.transactionPaymentStatus,
                ),
        ) ?? []),
        ...(RechargeRequestData?.content?.filter(
            (item) => item.status !== 'DRAFT',
        ) ?? []),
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
        refetchPGTransactionHistory,
        refetchRechargeRequest,
    ]);

    /**
     * Set wallet details
     */
    useEffect(() => {
        if (walletStatusData) {
            setWalletDetails(walletStatusData);
        }
    }, [walletStatusData, setWalletDetails]);

    const TotalListItemCount = AllTransactions.length;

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
