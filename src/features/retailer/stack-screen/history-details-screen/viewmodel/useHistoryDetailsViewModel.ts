/**Libraries */
import { RouteProp, useRoute } from '@react-navigation/native';
import { useCallback, useMemo, useState } from 'react';

/**Types */
import type { HistoryDetailsScreenParams } from '../model/historyDetails.model';
import { usePullToRefresh, useScrollHandler } from '@hooks';
import { useAuth } from '@store/auth-session/authSession.selector';
import { useBbpsTransactionHistory } from '../api/historyDetails.query';

type HistoryDetailsRoute = RouteProp<
    { HistoryDetailsScreen: HistoryDetailsScreenParams },
    'HistoryDetailsScreen'
>;

const useHistoryDetailsViewModel = () => {
    const [searchText, setSearchText] = useState('');
    const [filterModal, setFilterModal] = useState(false);
    const { historyType } = useRoute<HistoryDetailsRoute>().params;
    const { userId } = useAuth();

    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const isBbpsHistory = historyType === 'BBPS';
    const {
        data: bbpsHistoryResponse,
        isLoading,
        isError,
        refetch,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useBbpsTransactionHistory(
        userId,
        searchText.trim(),
        isBbpsHistory,
    );

    const bbpsHistoryData = useMemo(
        () =>
            bbpsHistoryResponse?.pages.flatMap((page) => page.data) ?? [],
        [bbpsHistoryResponse],
    );

    const { refreshing, onRefresh } = usePullToRefresh([refetch]);

    const clearSearch = useCallback(() => setSearchText(''), []);

    return {
        historyType,
        bbpsHistoryData,
        searchText,
        setSearchText,
        clearSearch,
        filterModal,
        setFilterModal,
        scrollY,
        onScroll,
        scrollRef,
        isLoading,
        isError,
        refreshing,
        onRefresh,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    };
};

export default useHistoryDetailsViewModel;
