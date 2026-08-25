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
    usePgTransactionsQuery,
    useRechargeRequestsQuery,
} from '@features/retailer/shared/api/retailerShared.query';
import { transactionHistoryKeys } from '@features/retailer/shared/api/retailerShared.key';
import { trackRequestKeys } from '@features/retailer/stack-screen/track-request-screen/api/trackRequest.key';

const getTransactionTimestamp = (transaction: {
    updatedAt?: string;
    createdAt?: string;
}) => {
    const timestamp = new Date(
        transaction.updatedAt ?? transaction.createdAt ?? 0,
    ).getTime();

    return Number.isNaN(timestamp) ? 0 : timestamp;
};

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
    } = usePgTransactionsQuery(
        userId,
        transactionHistoryKeys.list(userId ?? ''),
        !!userId,
    );
    const {
        data: RechargeRequestData,
        isLoading: RechargeRequestLoading,
        refetch: refetchRechargeRequest,
    } = useRechargeRequestsQuery(
        userId,
        trackRequestKeys.rechargeList(userId ?? ''),
        !!userId,
    );

    const AllTransactions = [
        ...(PGTransation?.data?.map((item) => ({
            ...item,
            transactionPaymentStatus: [
                'PAYMENT_FORM_CREATED',
                'INITIATED',
            ].includes(item.transactionPaymentStatus)
                ? 'CANCELLED'
                : item.transactionPaymentStatus,
        })) ?? []),
        ...(RechargeRequestData?.content?.filter(
            (item) => item.status !== 'DRAFT',
        ) ?? []),
    ].sort(
        (a, b) =>
            getTransactionTimestamp(b) - getTransactionTimestamp(a),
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