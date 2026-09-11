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
import {
    useBbpsTransactionHistory,
    useRechargeHistory,
} from '../api/historyDetails.query';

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
    // Search is shared by the UI: BBPS sends search; recharge sends accountNumber.
    const [searchText, setSearchText] = useState('');
    const [filterModal, setFilterModal] = useState(false);
    // This state contains only submitted filters, so opening/closing the modal
    // does not trigger a request until the user presses Submit.
    const [filterData, setFilterData] =
        useState<BbpsHistoryFilterData>(defaultFilterData);
    // Route selects the service; the authenticated user scopes both API requests.
    const { historyType, screenName } = useRoute<HistoryDetailsRoute>().params;
    const { userId } = useAuth();

    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    // Both hooks are called consistently, but only the selected service fetches data.
    const isBbpsHistory = historyType === 'BBPS';
    const bbpsQuery = useBbpsTransactionHistory(
        userId,
        searchText.trim(),
        filterData,
        isBbpsHistory,
    );
    const rechargeQuery = useRechargeHistory(
        userId,
        historyType === 'RECHARGE',
        searchText.trim(),
        filterData,
    );
    // Expose loading, errors, refresh and pagination from the selected API only.
    const {
        isLoading,
        isError,
        refetch,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = historyType === 'RECHARGE' ? rechargeQuery : bbpsQuery;
    const bbpsHistoryResponse = bbpsQuery.data;
    // Recharge pages use content; flatten them in page order for the list.
    const rechargeHistoryData = useMemo(
        () => rechargeQuery.data?.pages.flatMap((page) => page.content) ?? [],
        [rechargeQuery.data],
    );

    // BBPS pages use data and keep their own cache separate from recharge.
    const bbpsHistoryData = useMemo(
        () => bbpsHistoryResponse?.pages.flatMap((page) => page.data) ?? [],
        [bbpsHistoryResponse],
    );

    // Refresh the current search/filter results without clearing the user's choices.
    const { refreshing, onRefresh } = usePullToRefresh([refetch]);

    // Search and filters clear independently. Query keys reset the matching page set.
    const clearSearch = useCallback(() => setSearchText(''), []);
    const clearFilter = useCallback(() => setFilterData(defaultFilterData), []);
    // Recharge supports date range and status only; BBPS also supports category/mode.
    const hasActiveFilter =
        historyType === 'RECHARGE'
            ? Boolean(
                  filterData.startDate ||
                      filterData.endDate ||
                      filterData.transactionStatus,
              )
            : Object.values(filterData).some(Boolean);

    // The view renders state and invokes these actions; it does not build API params.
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
