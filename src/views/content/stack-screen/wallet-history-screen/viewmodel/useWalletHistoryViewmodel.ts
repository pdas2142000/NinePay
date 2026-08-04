import { useAuth } from '@context/auth-context/AuthContext';
import useScrollHandler from '@hooks/useScrollHandler';
import { useWalletHistory } from '../api/walletHistory.query';
import { usePullToRefresh } from '@hooks/usePullToRefresh';
import ArrowUpIcon from '@svgs/arrow-up.svg';
import ArrowDownIcon from '@svgs/arrow-down.svg';
import { colors } from '../../../../../theme';

const useWalletHistoryViewmodel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { userId } = useAuth();
    const {
        data: transactionHistoryData,
        isLoading: transactionHistoryLoading,
        refetch: refetchTransactionHistory,
        isError: transactionHistoryError,
    } = useWalletHistory(userId ?? '');

    /**
     * Pull to Refresh
     */
    const { refreshing, onRefresh } = usePullToRefresh([
        refetchTransactionHistory,
    ]);

    const updatedTransactionHistory = transactionHistoryData?.data.map(
        (item) => ({
            ...item,
            Icon: item.txnType === 'CREDIT' ? ArrowDownIcon : ArrowUpIcon,
            size: 25,
            color:
                item.txnType === 'CREDIT' ? colors.np_green : colors.np_error,
        }),
    );

    return {
        scrollY,
        onScroll,
        scrollRef,
        transactionHistoryLoading,
        transactionHistoryError,
        refreshing,
        onRefresh,
        updatedTransactionHistory,
    };
};

export default useWalletHistoryViewmodel;
