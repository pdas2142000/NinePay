/**React Imports */
import { useCallback, useState } from 'react';

/**Library */
import { useRoute } from '@react-navigation/native';

/**Local Import */
import { TopupFilterData, TopupListRouteProp } from '../model/topupList.model';
import {
    useManualTopupHistory,
    useOnlineTopupHistory,
} from '../api/topupList.query';
import { getStatusColor, getStatusText } from '@utils';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';

/**Hooks */
import { usePullToRefresh, useScrollHandler } from '@hooks';

const defaultFilterData: TopupFilterData = {
    startDate: null,
    endDate: null,
    status: null,
    paymentMode: null,
};

const useTopupListViewModel = () => {
    const [searchText, setSearchText] = useState('');
    const [filterModal, setFilterModal] = useState(false);
    const [filterData, setFilterData] =
        useState<TopupFilterData>(defaultFilterData);
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    const route = useRoute<TopupListRouteProp>();
    const { type } = route?.params || {};

    /** Context */
    const { userId } = useAuth();

    /**Service */
    const {
        data: onlineTopupHistoryData,
        isLoading: isOnlineTopupHistoryLoading,
        isError: isOnlineTopupHistoryError,
        isFetchingNextPage: isOnlineTopupHistoryFetchingNextPage,
        hasNextPage: isOnlineTopupHistoryHasNextPage,
        fetchNextPage: fetchOnlineTopupHistoryNextPage,
        refetch: refetchOnlineTopupHistory,
    } = useOnlineTopupHistory(userId, type, searchText.trim());

    const {
        data: manualTopupHistoryData,
        isLoading: isManualTopupHistoryLoading,
        isError: isManualTopupHistoryError,
        isFetchingNextPage: isManualTopupHistoryFetchingNextPage,
        hasNextPage: isManualTopupHistoryHasNextPage,
        fetchNextPage: fetchManualTopupHistoryNextPage,
        refetch: refetchManualTopupHistory,
    } = useManualTopupHistory(
        userId,
        type,
        searchText.trim(),
        filterData,
    );

    /**Data filter and  */
    const OnlineTopupData =
        onlineTopupHistoryData?.pages
            .flatMap((page) => page.data)
            .map((item) => ({
                ...item,
                transactionPaymentStatus: [
                    'INITIATED',
                    'PAYMENT_FORM_CREATED',
                ].includes(item.transactionPaymentStatus)
                    ? 'CANCELLED'
                    : item.transactionPaymentStatus,
            })) ?? [];

    const ManualTopupData = (
        manualTopupHistoryData?.pages.flatMap((page) => page.content) ?? []
    ).filter((item) => !['DRAFT'].includes(item.status));

    /**Refresh */
    const { refreshing, onRefresh } = usePullToRefresh([
        refetchOnlineTopupHistory,
        refetchManualTopupHistory,
    ]);

    const data = type === 'online' ? OnlineTopupData : ManualTopupData;

    const loading =
        type === 'online'
            ? isOnlineTopupHistoryLoading
            : isManualTopupHistoryLoading;
    const error =
        type === 'online'
            ? isOnlineTopupHistoryError
            : isManualTopupHistoryError;
    const isFetchingNextPage =
        type === 'online'
            ? isOnlineTopupHistoryFetchingNextPage
            : isManualTopupHistoryFetchingNextPage;
    const hasNextPage =
        type === 'online'
            ? isOnlineTopupHistoryHasNextPage
            : isManualTopupHistoryHasNextPage;
    const fetchNextPage =
        type === 'online'
            ? fetchOnlineTopupHistoryNextPage
            : fetchManualTopupHistoryNextPage;

    const hasActiveFilter = Object.values(filterData).some(
        (value) => value !== null && value !== '',
    );

    /**
     * Clear all filters
     */
    const clearFilter = () => {
        setFilterData(defaultFilterData);
    };
    const clearSearch = useCallback(() => setSearchText(''), []);

    return {
        scrollY,
        onScroll,
        scrollRef,
        headerText: `${type === 'online' ? 'Online' : 'Ofline'} Recharge `,
        type,

        //service
        loading,
        error,
        data,
        isFetchingNextPage,
        hasNextPage,
        fetchNextPage,

        // screen refresher
        refreshing,
        onRefresh,

        //Status
        getStatusColor,
        getStatusText,

        // Filter
        filterModal,
        setFilterModal,
        filterData,
        setFilterData,
        hasActiveFilter,
        clearFilter,
        searchText,
        setSearchText,
        clearSearch,
    };
};

export default useTopupListViewModel;
