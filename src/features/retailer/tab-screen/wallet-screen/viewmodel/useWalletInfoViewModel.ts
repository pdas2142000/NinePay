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
import { useWithdrawalRequest } from '@features/retailer/stack-screen/track-request-single-screen/api/trackRequestSingle.query';
import { transactionHistoryKeys } from '@features/retailer/shared/api/retailerShared.key';
import { trackRequestKeys } from '@features/retailer/stack-screen/track-request-screen/api/trackRequest.key';
import type { WithdrawalRequestFilterData } from '@features/retailer/stack-screen/track-request-single-screen/model/trackRequestSingle.model';
import type { MergedTransactionType } from '../model/wallet.model';

const getTransactionTimestamp = (transaction: { updatedAt?: string }) => {
    if (!transaction.updatedAt) {
        return 0;
    }
    const timestamp = Date.parse(transaction.updatedAt);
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
    const withdrawalFilterData: WithdrawalRequestFilterData = {
        startDate: null,
        endDate: null,
    };
    const {
        data: WithdrawalRequestData,
        isLoading: withdrawalRequestLoading,
        refetch: refetchWithdrawalRequest,
    } = useWithdrawalRequest(userId, 'WITHDRAWAL', '', withdrawalFilterData);

    const AllTransactions: MergedTransactionType[] = [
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
        ...(WithdrawalRequestData?.pages.flatMap((page) =>
            page.content.map((item) => ({
                requestType: 'WITHDRAWAL' as const,
                amount: item.amount,
                status: item.status,
                withdrawRequestId: item.withdrawRequestId,
                customeWithdrawRequestId: item.customeWithdrawRequestId,
                createdAt: item.createdAt,
                updatedAt: item.updatedAt,
                paymentMode: 'Withdrawal',
            })),
        ) ?? []),
    ]
        .filter((transaction) => getTransactionTimestamp(transaction) > 0)
        .sort(
            (a, b) => getTransactionTimestamp(b) - getTransactionTimestamp(a),
        );

    console.log('object', AllTransactions);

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
        refetchWithdrawalRequest,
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
            withdrawalRequestLoading,
        ),
        transactionHistoryData: AllTransactions,
        dashboardError,
        TotalListItemCount,
    };
};

export default useWalletInfoViewModel;
