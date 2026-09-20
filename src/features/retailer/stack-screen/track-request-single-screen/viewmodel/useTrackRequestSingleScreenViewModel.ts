/**Library */
import { useRoute } from '@react-navigation/native';
import { useCallback, useState } from 'react';

// import PhotoIcon from '@svgs/help-center/photo.svg';
// import VideoIcon from '@svgs/help-center/video.svg';
// import MicIcon from '@svgs/help-center/mic.svg';

/**Local Imports */
import {
    RequestTabType,
    TrackRequestFilterData,
    TrackRequestRouteProp,
    WithdrawalRequestFilterData,
} from '../model/trackRequestSingle.model';
import {
    useGetSupportRequest,
    usePaymentRequest,
    usePGTransactionRequestHistory,
    useRechargeRequest,
    useWithdrawalRequest,
} from '../api/trackRequestSingle.query';
import { useAuth } from '@store/auth-session/authSession.selector';

/**Hooks */
import { usePullToRefresh, useScrollHandler } from '@hooks';
import { getStatusColor, getStatusText } from '@utils';
import { useUserBankAccountsQuery } from '@features/retailer/shared/api/retailerShared.query';

const defaultSupportFilterData: TrackRequestFilterData = {
    category: null,
    startDate: null,
    endDate: null,
    status: null,
};

const defaultWithdrawalFilterData: WithdrawalRequestFilterData = {
    startDate: null,
    endDate: null,
};

/**Mian Export */
const useTrackRequestSingleScreenViewModel = () => {
    const [filterModal, setFilterModal] = useState(false);
    const [filterData, setFilterData] = useState<TrackRequestFilterData>(
        defaultSupportFilterData,
    );
    const [withdrawalSearchText, setWithdrawalSearchText] = useState('');
    const [withdrawalFilterData, setWithdrawalFilterData] =
        useState<WithdrawalRequestFilterData>(defaultWithdrawalFilterData);
    const [expandedBankId, setExpandedBankId] = useState<string | null>(null);
    const { userId } = useAuth();

    const route = useRoute<TrackRequestRouteProp>();
    const { header, type } = route?.params || {};
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    /**Service */
    const {
        data: getSupportData,
        isLoading: isSupportLoading,
        isError: isSupportError,
        fetchNextPage: fetchNextSupportPage,
        hasNextPage: hasNextSupportPage,
        isFetchingNextPage: isFetchingNextSupportPage,
        refetch: refetchSupportData,
    } = useGetSupportRequest(userId, type as RequestTabType, filterData); // Support request data

    const supportList =
        getSupportData?.pages.flatMap((page: any) => page.data) ?? [];

    const {
        data: getRechargeData,
        isLoading: isRechargeLoading,
        isError: isRechargeError,
        refetch: refetchRechargeData,
    } = useRechargeRequest(userId, type as RequestTabType); // Recharge request data

    const {
        data: PGTransactionRequestHistory,
        isLoading: PGTransactionHistoryLoading,
        isError: PGTransactionHistoryError,
        refetch: refetchPGTransactionHistory,
    } = usePGTransactionRequestHistory(userId ?? null, type as RequestTabType);

    const {
        data: withdrawalData,
        isLoading: isWithdrawalLoading,
        isError: isWithdrawalError,
        fetchNextPage: fetchNextWithdrawalPage,
        hasNextPage: hasNextWithdrawalPage,
        isFetchingNextPage: isFetchingNextWithdrawalPage,
        refetch: refetchWithdrawalData,
    } = useWithdrawalRequest(
        userId,
        type as RequestTabType,
        withdrawalSearchText.trim(),
        withdrawalFilterData,
    );

    const {
        data: paymentRequestData,
        isLoading: isPaymentRequestLoading,
        isError: isPaymentRequestError,
        fetchNextPage: fetchNextPaymentRequestPage,
        hasNextPage: hasNextPaymentRequestPage,
        isFetchingNextPage: isFetchingNextPaymentRequestPage,
        refetch: refetchPaymentRequestData,
    } = usePaymentRequest(userId, type as RequestTabType);

    /** Query to fetch bank accounts */
    const {
        data: bankResponse,
        isLoading: bankAccountsLoading,
        isError: bankAccountsError,
        refetch,
    } = useUserBankAccountsQuery(userId, type === 'BANK_REQUEST');

    const bankList = bankResponse?.banks ?? [];

    const paymentRequestList =
        paymentRequestData?.pages.flatMap((page) => page.content) ?? [];

    const withdrawalList =
        withdrawalData?.pages.flatMap((page) => page.content) ?? [];

    const filteredRechargeData =
        getRechargeData?.content?.filter((item) => item?.status !== 'DRAFT') ??
        [];

    const filterOnlineData =
        PGTransactionRequestHistory?.data?.map((item) => ({
            ...item,
            transactionPaymentStatus: [
                'PAYMENT_FORM_CREATED',
                'INITIATED',
            ].includes(item.transactionPaymentStatus)
                ? 'CANCELLED'
                : item.transactionPaymentStatus,
        })) ?? [];

    const hasManualData = filteredRechargeData.length > 0;
    const hasOnlineData = filterOnlineData.length > 0;
    const hasRechargeData = hasManualData || hasOnlineData;
    const isCombinedRechargeLoading =
        isRechargeLoading || PGTransactionHistoryLoading;
    const isCombinedRechargeError =
        !hasRechargeData && (isRechargeError || PGTransactionHistoryError);
    const isRechargeEmpty =
        !isCombinedRechargeLoading &&
        !isCombinedRechargeError &&
        !hasRechargeData;

    const ListData =
        type === 'SUPPORT'
            ? supportList
            : type === 'RECHARGE'
            ? filteredRechargeData
            : type === 'WITHDRAWAL'
            ? withdrawalList
            : type === 'BANK_REQUEST'
            ? bankList
            : type === 'PAYMENT_REQUEST'
            ? paymentRequestList
            : [];
    const isError =
        type === 'SUPPORT'
            ? isSupportError
            : type === 'RECHARGE'
            ? isCombinedRechargeError
            : type === 'WITHDRAWAL'
            ? isWithdrawalError
            : type === 'BANK_REQUEST'
            ? bankAccountsError
            : type === 'PAYMENT_REQUEST'
            ? isPaymentRequestError
            : false;
    const isLoading =
        type === 'SUPPORT'
            ? isSupportLoading
            : type === 'RECHARGE'
            ? isCombinedRechargeLoading
            : type === 'WITHDRAWAL'
            ? isWithdrawalLoading
            : type === 'BANK_REQUEST'
            ? bankAccountsLoading
            : type === 'PAYMENT_REQUEST'
            ? isPaymentRequestLoading
            : false;

    const isDataLength =
        type === 'RECHARGE' ? isRechargeEmpty : ListData?.length === 0;

    const refetchFunctions =
        type === 'SUPPORT'
            ? [refetchSupportData]
            : type === 'RECHARGE'
            ? [refetchRechargeData, refetchPGTransactionHistory]
            : type === 'WITHDRAWAL'
            ? [refetchWithdrawalData]
            : type === 'BANK_REQUEST'
            ? [refetch]
            : type === 'PAYMENT_REQUEST'
            ? [refetchPaymentRequestData]
            : [];

    const fetchNextPage =
        type === 'WITHDRAWAL'
            ? fetchNextWithdrawalPage
            : type === 'PAYMENT_REQUEST'
            ? fetchNextPaymentRequestPage
            : fetchNextSupportPage;
    const hasNextPage =
        type === 'WITHDRAWAL'
            ? hasNextWithdrawalPage
            : type === 'PAYMENT_REQUEST'
            ? hasNextPaymentRequestPage
            : hasNextSupportPage;
    const isFetchingNextPage =
        type === 'WITHDRAWAL'
            ? isFetchingNextWithdrawalPage
            : type === 'PAYMENT_REQUEST'
            ? isFetchingNextPaymentRequestPage
            : isFetchingNextSupportPage;

    const { refreshing, onRefresh } = usePullToRefresh(refetchFunctions);
    const clearFilter = useCallback(
        () => setFilterData(defaultSupportFilterData),
        [],
    );
    const hasActiveFilter = Object.values(filterData).some(Boolean);
    const clearWithdrawalSearch = useCallback(
        () => setWithdrawalSearchText(''),
        [],
    );
    const clearWithdrawalFilter = useCallback(() => {
        setFilterModal(false);
        setWithdrawalFilterData({ ...defaultWithdrawalFilterData });
    }, []);
    const hasActiveWithdrawalFilter =
        Object.values(withdrawalFilterData).some(Boolean);

    return {
        scrollY,
        onScroll,
        scrollRef,
        screenName: header,
        getStatusColor,
        getStatusText,
        type,
        filterModal,
        setFilterModal,
        filterData,
        setFilterData,
        clearFilter,
        hasActiveFilter,
        withdrawalSearchText,
        setWithdrawalSearchText,
        clearWithdrawalSearch,
        withdrawalFilterData,
        setWithdrawalFilterData,
        clearWithdrawalFilter,
        hasActiveWithdrawalFilter,
        expandedBankId,
        setExpandedBankId,

        /**Service */
        ListData,
        isError,
        isLoading,
        isDataLength,
        bankList,

        // Manual
        manualData: filteredRechargeData,
        manualLoading: isRechargeLoading,
        manualError: isRechargeError,

        // Online
        onlineData: filterOnlineData,
        onlineLoading: PGTransactionHistoryLoading,
        onlineError: PGTransactionHistoryError,

        //Support
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,

        //Refetch
        refreshing,
        onRefresh,
    };
};

export default useTrackRequestSingleScreenViewModel;
