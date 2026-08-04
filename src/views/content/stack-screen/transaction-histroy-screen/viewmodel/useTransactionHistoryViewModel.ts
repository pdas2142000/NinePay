import useScrollHandler from '@hooks/useScrollHandler';
import { usePGTransactionHistory } from '../api/transactionHistory.query';
import { useAuth } from '@context/auth-context/AuthContext';
import { usePullToRefresh } from '@hooks/usePullToRefresh';

const useTransactionHistoryViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { userId } = useAuth();

    const {
        data: transactionHistory,
        isLoading: isPGTransactionHistoryLoading,
        refetch: PGTransactionHistoryRefetch,
        isError: PGTransactionHistoryError,
        hasNextPage: PGTransactionHistoryHasNextPage,
        fetchNextPage: PGTransactionHistoryFetchNextPage,
        isFetchingNextPage: PGTransactionHistoryIsFetchingNextPage,
    } = usePGTransactionHistory(userId ?? null);

    const PGTransactions =
        transactionHistory?.pages.flatMap((page) => page.content) ?? [];

    /**Refresh */
    const { refreshing, onRefresh } = usePullToRefresh([
        PGTransactionHistoryRefetch,
    ]);

    return {
        scrollY,
        onScroll,
        scrollRef,
        PGTransactions,
        isPGTransactionHistoryLoading,
        refreshing,
        onRefresh,
        PGTransactionHistoryHasNextPage,
        PGTransactionHistoryFetchNextPage,
        PGTransactionHistoryIsFetchingNextPage,
        PGTransactionHistoryError,
    };
};

export default useTransactionHistoryViewModel;
