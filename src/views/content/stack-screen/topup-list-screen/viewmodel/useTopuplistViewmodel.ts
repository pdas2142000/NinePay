import useScrollHandler from '@hooks/useScrollHandler';
import { useRoute } from '@react-navigation/native';
import { TopupFilterData, TopupListRouteProp } from '../model/topupLIst.model';
import {
    useManualTopupHistory,
    useOnlineTopupHistory,
} from '../api/topupList.query';
import { useAuth } from '@store/auth-session/authSession.selector';
import { colors } from '../../../../../theme';
import { usePullToRefresh } from '@hooks/usePullToRefresh';
import { useState } from 'react';

const defaultFilterData: TopupFilterData = {
    startDate: null,
    endDate: null,
    status: null,
    rqtId: null,
    mode: null,
};

const useTopuplistViewmodel = () => {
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
    } = useOnlineTopupHistory(userId, type);

    const {
        data: manualTopupHistoryData,
        isLoading: isManualTopupHistoryLoading,
        isError: isManualTopupHistoryError,
        isFetchingNextPage: isManualTopupHistoryFetchingNextPage,
        hasNextPage: isManualTopupHistoryHasNextPage,
        fetchNextPage: fetchManualTopupHistoryNextPage,
        refetch: refetchManualTopupHistory,
    } = useManualTopupHistory(userId, type, filterData);

    /**Data filter and  */
    const OnlineTopupData = (
        onlineTopupHistoryData?.pages.flatMap((page) => page.content) ?? []
    ).filter(
        (item) =>
            !['INITIATED', 'PAYMENT_FORM_CREATED'].includes(
                item.transactionPaymentStatus,
            ),
    );

    const ManualTopupData = (
        manualTopupHistoryData?.pages.flatMap((page) => page.content) ?? []
    ).filter((item) => !['DRAFT'].includes(item.status));

    /**Status color and text */
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'RESOLVED':
            case 'APPROVED':
            case 'SUCCESS':
                return colors.np_green;
            case 'PENDING':
            case 'SUBMITTED':
                return colors.np_orange;
            case 'REJECTED':
            case 'FAILED':
                return colors.np_error;
            default:
                return colors.np_error;
        }
    };

    const getStatusText = (status: string): string => {
        switch (status) {
            case 'RESOLVED':
            case 'APPROVED':
            case 'SUCCESS':
                return 'Success';

            case 'PENDING':
            case 'INITIATED':
            case 'SUBMITTED':
                return 'Pending';
            case 'IN_PROGRESS':
                return 'In Progress';
            case 'REJECTED':
                return 'Rejected';
            case 'FAILED':
                return 'Failed';

            default:
                return 'Failed';
        }
    };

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
    };
};

export default useTopuplistViewmodel;
