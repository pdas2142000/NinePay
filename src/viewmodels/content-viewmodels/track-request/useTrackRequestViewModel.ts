import useScrollHandler from '@hooks/useScrollHandler';
import { useTrackRequest } from '../../../services/content/track-request/trackRequest.query';
import { useAuth } from '../../../context/auth-context/AuthContext';
import { colors } from '../../../theme';
import { usePullToRefresh } from '@hooks/usePullToRefresh';
import { useState } from 'react';
import { TrackRequestFilterData } from '../../../models/content-models/track-request/trackRequest.model';

const defaultFilterData: TrackRequestFilterData = {
    category: null,
    startDate: null,
    endDate: null,
    status: null,
};

const useTrackRequestViewModel = () => {
    const [filterModal, setFilterModal] = useState<boolean>(false);
    const [filterData, setFilterData] =
        useState<TrackRequestFilterData>(defaultFilterData);

    const { userId } = useAuth();
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const {
        data: trackRequestData,
        isLoading: trackRequestLoading,
        refetch,
        isError,
        hasNextPage,
        fetchNextPage,
        isFetchingNextPage,
    } = useTrackRequest(userId, filterData);

    const { refreshing, onRefresh } = usePullToRefresh([refetch]);

    const AllTicketsData =
        trackRequestData?.pages.flatMap((page) => page.content) ?? [];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'PENDING':
                return colors.np_orange;
            case 'IN_PROGRESS':
                return colors.np_primary;
            case 'RESOLVED':
                return colors.np_green;
            case 'REJECTED':
                return colors.np_error;
            default:
                return colors.np_gray;
        }
    };

    const hasActiveFilter = Object.values(filterData).some(
        (value) => value !== null && value !== '',
    );

    const modalOpen = () => {
        setFilterModal(true);
        setFilterData((prev) => ({
            ...prev,
            minAmount: null,
            maxAmount: null,
            startDate: null,
            endDate: null,
            txnStatus: null,
            txnType: null,
            txnId: null,
        }));
    };

    return {
        scrollY,
        onScroll,
        scrollRef,
        AllTicketsData,
        isLoading: trackRequestLoading,
        getStatusColor,
        isError,
        refreshing,
        onRefresh,
        filterModal,
        setFilterModal,
        setFilterData,
        modalOpen,
        filterData,
        hasActiveFilter,
        clearFilter: () => setFilterData(defaultFilterData),
        hasNextPage,
        fetchNextPage,
        isFetchingNextPage,
    };
};

export default useTrackRequestViewModel;
