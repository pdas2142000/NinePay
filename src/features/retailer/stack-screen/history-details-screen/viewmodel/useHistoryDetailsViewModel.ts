/**Libraries */
import { RouteProp, useRoute } from '@react-navigation/native';
import { useCallback, useMemo, useState } from 'react';

/**Types */
import type {
    BbpsHistoryFilterData,
    HistoryDetailsScreenParams,
} from '../model/historyDetails.model';
import { usePullToRefresh, useScrollHandler } from '@hooks';
import { useAuth } from '@store/auth-session/authSession.selector';
import { useBbpsTransactionHistory, useRechargeHistory } from '../api/historyDetails.query';

type HistoryDetailsRoute = RouteProp<
    { HistoryDetailsScreen: HistoryDetailsScreenParams },
    'HistoryDetailsScreen'
>;

const defaultFilterData: BbpsHistoryFilterData = {
    startDate: null,
    endDate: null,
    transactionStatus: null,
    billerCategory: null,
    paymentMode: null,
};

const useHistoryDetailsViewModel = () => {
    const [searchText, setSearchText] = useState('');
    const [filterModal, setFilterModal] = useState(false);
    // This state contains only submitted filters, so opening/closing the modal
    // does not trigger a request until the user presses Submit.
    const [filterData, setFilterData] =
        useState<BbpsHistoryFilterData>(defaultFilterData);
    const { historyType,screenName } = useRoute<HistoryDetailsRoute>().params;
    const { userId } = useAuth();

    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const isBbpsHistory = historyType === 'BBPS';
    const bbpsQuery = useBbpsTransactionHistory(
        userId,
        searchText.trim(),
        filterData,
        isBbpsHistory,
    );
    const rechargeQuery = useRechargeHistory(userId, historyType === 'RECHARGE');
    const {
        isLoading,
        isError,
        refetch,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = historyType === 'RECHARGE' ? rechargeQuery : bbpsQuery;
    const bbpsHistoryResponse = bbpsQuery.data;
    const rechargeHistoryData = useMemo(
        () => rechargeQuery.data?.pages.flatMap((page) => page.content) ?? [],
        [rechargeQuery.data],
    );

    const bbpsHistoryData = useMemo(
        () => bbpsHistoryResponse?.pages.flatMap((page) => page.data) ?? [],
        [bbpsHistoryResponse],
    );

    const { refreshing, onRefresh } = usePullToRefresh([refetch]);

    const clearSearch = useCallback(() => setSearchText(''), []);
    const clearFilter = useCallback(() => setFilterData(defaultFilterData), []);
    const hasActiveFilter = Object.values(filterData).some(Boolean);

    return {
        historyType,
        rechargeHistoryData,
        bbpsHistoryData,
        searchText,
        setSearchText,
        clearSearch,
        filterModal,
        setFilterModal,
        filterData,
        setFilterData,
        clearFilter,
        hasActiveFilter,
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
        screenName,
    };
};

export default useHistoryDetailsViewModel;
