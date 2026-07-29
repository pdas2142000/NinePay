import { useAuth } from '../../../context/auth-context/AuthContext';
import useScrollToTopOnFocus from '../../../hooks/useScrollToTopOnFocus';
import { useWalletStatus } from '../../../services/content/home/home.query';
import useScrollHandler from '../../../hooks/useScrollHandler';
import combineLoading from '../../../utils/combineLoading';
import { useEffect } from 'react';
import { useWallet } from '@context/wallet-context/WalletContext';
import { useTransactionHistory } from '../../../services/content/history/history.query';
import { usePullToRefresh } from '@hooks/usePullToRefresh';
import { colors } from '../../../theme';

/**Iocn */
import ArrowUpIcon from '@svgs/arrow-up.svg';
import PendingIcon from '@svgs/pending.svg';
import FailedIcon from '@svgs/circle-cross.svg';
import ArrowDownIcon from '@svgs/arrow-down.svg';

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
        data: transactionHistoryData,
        isLoading: transactionHistoryLoading,
        refetch: refetchTransactionHistory,
    } = useTransactionHistory({ userId });

    const updatedTransactionHistory = transactionHistoryData?.data?.map(
        (item) => ({
            ...item,
            Icon:
                item.txnStatus === 'FAILED'
                    ? FailedIcon
                    : item.txnStatus === 'REJECTED'
                    ? FailedIcon
                    : item.txnStatus === 'PENDING'
                    ? PendingIcon
                    : item.txnStatus === 'SUCCESS' && item.txnType === 'CREDIT'
                    ? ArrowDownIcon
                    : item.txnStatus === 'SUCCESS' && item.txnType === 'DEBIT'
                    ? ArrowUpIcon
                    : null,
            size:
                item.txnStatus === 'FAILED'
                    ? 22
                    : item.txnStatus === 'REJECTED'
                    ? 22
                    : item.txnStatus === 'PENDING'
                    ? 20
                    : item.txnType === 'CREDIT'
                    ? 25
                    : item.txnType === 'DEBIT'
                    ? 25
                    : null,
            color:
                item.txnStatus === 'FAILED'
                    ? colors.np_error
                    : item.txnStatus === 'REJECTED'
                    ? colors.np_error
                    : item.txnStatus === 'PENDING'
                    ? colors.np_orange
                    : item.txnStatus === 'SUCCESS' && item.txnType === 'CREDIT'
                    ? colors.np_green
                    : item.txnStatus === 'SUCCESS' && item.txnType === 'DEBIT'
                    ? colors.np_error
                    : null,
        }),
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
        refetchTransactionHistory,
    ]);

    /**
     * Set wallet details
     */
    useEffect(() => {
        if (walletStatusData) {
            setWalletDetails(walletStatusData);
        }
    }, [walletStatusData, setWalletDetails]);

    return {
        scrollRef,
        WalletLoading,
        scrollY,
        onScroll,
        onRefresh,
        refreshing,
        walletDetails,
        isWalletApproved,
        updatedTransactionHistory,
        transactionHistoryLoading,
        transactionHistoryData,
        dashboardError
    };
};

export default useWalletInfoViewModel;
