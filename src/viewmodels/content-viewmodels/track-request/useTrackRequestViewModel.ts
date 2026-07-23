/**React Imports */
import { useCallback, useState } from 'react';

/**Hook */
import useScrollHandler from '@hooks/useScrollHandler';
import { usePullToRefresh } from '@hooks/usePullToRefresh';

/**Services */
import {
    useRechargeRequest,
    useTrackRequest,
    useWithdrawRequest,
} from '@services/content/track-request/trackRequest.query';

/**Context */
import { useAuth } from '@context/auth-context/AuthContext';

/**Local Import */
import { colors } from '../../../theme';
import {
    RequestTabType,
    ToggleType,
    TrackRequestFilterData,
} from '@models/content-models/track-request/trackRequest.model';

/**Liabary */
import { useFocusEffect } from '@react-navigation/native';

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
    const [activeToggle, setActiveToggle] = useState<RequestTabType>('SUPPORT');

    /**Context */
    const { userId } = useAuth();

    /**Hook */
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    /**Services */
    const {
        data: trackRequestData,
        isLoading: trackRequestLoading,
        refetch: supportRefetch,
        isError: supportRequestError,
        hasNextPage: supportRequestHasNextPage,
        fetchNextPage: supportRequestFetchNextPage,
        isFetchingNextPage: supportRequestIsFetchingNextPage,
    } = useTrackRequest(userId, filterData, activeToggle);

    /**
     * Recharge request services
     */
    const {
        data: RechargeRequestData,
        isLoading: RechargeRequestLoading,
        refetch: RechargeRequestRefetch,
        isError: RechargeRequestError,
        hasNextPage: RechargeRequestHasNextPage,
        fetchNextPage: RechargeRequestFetchNextPage,
        isFetchingNextPage: RechargeRequestIsFetchingNextPage,
    } = useRechargeRequest(userId, filterData, activeToggle);

    /**
     * Withdraw request services
     */
    const {
        data: WithdrawRequestData,
        isLoading: WithdrawRequestLoading,
        refetch: WithdrawRequestRefetch,
        isError: WithdrawRequestError,
        hasNextPage: WithdrawRequestHasNextPage,
        fetchNextPage: WithdrawRequestFetchNextPage,
        isFetchingNextPage: WithdrawRequestIsFetchingNextPage,
    } = useWithdrawRequest(userId, filterData, activeToggle);

    const FetchingBasedOnActiveToggle =
        activeToggle === 'SUPPORT'
            ? supportRefetch
            : activeToggle === 'RECHARGE'
            ? RechargeRequestRefetch
            : WithdrawRequestRefetch;

    /**Refresh */
    const { refreshing, onRefresh } = usePullToRefresh([
        FetchingBasedOnActiveToggle,
    ]);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'PENDING':
                return colors.np_orange;
            case 'SUBMITTED':
                return colors.np_orange;
            case 'IN_PROGRESS':
                return colors.np_primary;
            case 'RESOLVED':
                return colors.np_green;
            case 'APPROVED':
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

    const ToggleData: ToggleType<RequestTabType>[] = [
        { label: 'Support', value: 'SUPPORT' },
        { label: 'Recharge', value: 'RECHARGE' },
        { label: 'Withdraw', value: 'WITHDRAW' },
    ];

    useFocusEffect(
        useCallback(() => {
            setActiveToggle('SUPPORT');
        }, []),
    );

    const AllTicketsData =
        trackRequestData?.pages.flatMap((page) => page.data) ?? [];
    const PagedRechargeRequestData = RechargeRequestData?.pages.flatMap(
        (page) => page.content,
    );
    const PagedWithdrawRequestData = WithdrawRequestData?.pages.flatMap(
        (page) => page.content,
    );

    /**
     * All state accroding to active toggle key
     */
    const isRequestLoading =
        activeToggle === 'SUPPORT'
            ? trackRequestLoading
            : activeToggle === 'RECHARGE'
            ? RechargeRequestLoading
            : WithdrawRequestLoading;
    const isRequestError =
        activeToggle === 'SUPPORT'
            ? supportRequestError
            : activeToggle === 'RECHARGE'
            ? RechargeRequestError
            : WithdrawRequestError;
    const RequesthasNextPage =
        activeToggle === 'SUPPORT'
            ? supportRequestHasNextPage
            : activeToggle === 'RECHARGE'
            ? RechargeRequestHasNextPage
            : WithdrawRequestHasNextPage;

    const RequestfetchNextPage =
        activeToggle === 'SUPPORT'
            ? supportRequestFetchNextPage
            : activeToggle === 'RECHARGE'
            ? RechargeRequestFetchNextPage
            : WithdrawRequestFetchNextPage;

    const RequestisFetchingNextPage =
        activeToggle === 'SUPPORT'
            ? supportRequestIsFetchingNextPage
            : activeToggle === 'RECHARGE'
            ? RechargeRequestIsFetchingNextPage
            : WithdrawRequestIsFetchingNextPage;

    const isDataLength =
        activeToggle === 'SUPPORT'
            ? AllTicketsData?.length === 0
            : activeToggle === 'RECHARGE'
            ? PagedRechargeRequestData?.length === 0
            : PagedWithdrawRequestData?.length === 0;

    return {
        scrollY,
        onScroll,
        scrollRef,
        isLoading: isRequestLoading,
        getStatusColor,
        isError: isRequestError,
        refreshing,
        onRefresh,
        filterModal,
        setFilterModal,
        setFilterData,
        modalOpen,
        filterData,
        hasActiveFilter,
        clearFilter: () => setFilterData(defaultFilterData),
        hasNextPage: RequesthasNextPage,
        fetchNextPage: RequestfetchNextPage,
        isFetchingNextPage: RequestisFetchingNextPage,
        ToggleData,
        activeToggle,
        setActiveToggle,
        AllTicketsData,
        PagedRechargeRequestData,
        PagedWithdrawRequestData,
        isDataLength,
    };
};

export default useTrackRequestViewModel;
