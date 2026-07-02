/**React Imports */
import { useState } from 'react';

/**Hook */
import useScrollHandler from '@hooks/useScrollHandler';
import { usePullToRefresh } from '@hooks/usePullToRefresh';

/**Services */
import { useTrackRequest } from '@services/content/track-request/trackRequest.query';

/**Context */
import { useAuth } from '@context/auth-context/AuthContext';

/**Local Import */
import { colors } from '../../../theme';
import { TrackRequestFilterData } from '@models/content-models/track-request/trackRequest.model';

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

    /**Context */
    const { userId } = useAuth();

    /**Hook */
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    /**Services */
    const {
        data: trackRequestData,
        isLoading: trackRequestLoading,
        refetch,
        isError,
        hasNextPage,
        fetchNextPage,
        isFetchingNextPage,
    } = useTrackRequest(userId, filterData);

    /**Refresh */
    const { refreshing, onRefresh } = usePullToRefresh([refetch]);

    const AllTicketsData =
        trackRequestData?.pages.flatMap((page) => page.data || page.content) ??
        [];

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
            case 'DRAFT':
                return '#6366F1';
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
            category: null,
            startDate: null,
            endDate: null,
            status: null,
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
