/**Liabary */
import { useRoute } from '@react-navigation/native';

/**Icons */
// import PhotoIcon from '@svgs/help-centre/photo.svg';
// import VideoIcon from '@svgs/help-centre/video.svg';
// import MicIcon from '@svgs/help-centre/mic.svg';

/**Local Imports */
import {
    RequestTabType,
    TrackRequestRouteProp,
} from '../model/trackRequestSingle.model';
import {
    useGetSupportRequest,
    usePGTransactionRequestHistory,
    useRechargeRequest,
} from '../api/trackRequestSingle.query';
import { useAuth } from '@store/auth-session/authSession.selector';

/**Styles */
import { colors } from '../../../../../theme';

/**Hooks */
import useScrollHandler from '@hooks/useScrollHandler';
import { usePullToRefresh } from '@hooks/usePullToRefresh';

/**Mian Export */
const useTrackRequestSingleScreenViewModel = () => {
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
    } = useGetSupportRequest(userId, type as RequestTabType); // Support request data

    const supportList =
        getSupportData?.pages.flatMap((page) => page.data) ?? [];

    const {
        data: getRechargeData,
        isLoading: isRechargeLoading,
        isError: isRechargeError,
    } = useRechargeRequest(userId, type as RequestTabType); // Recharge request data

    const {
        data: PGTransactionRequestHistory,
        isLoading: PGTransactionHistoryLoading,
        isError: PGTransactionHistoryError,
    } = usePGTransactionRequestHistory(userId ?? null);

    const filteredRechargeData = getRechargeData?.content?.filter(
        (item) => item?.status !== 'DRAFT',
    );

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'RESOLVED':
            case 'APPROVED':
            case 'SUCCESS':
                return colors.np_green;
            case 'PENDING':
            case 'INITIATED':
            case 'SUBMITTED':
                return colors.np_orange;
            case 'IN_PROGRESS':
            case 'DRAFT':
                return colors.np_primary;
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
            case 'DRAFT':
                return 'Draft';
            case 'REJECTED':
                return 'Rejected';
            case 'FAILED':
                return 'Failed';
            default:
                return 'Failed';
        }
    };

    const ListData =
        type === 'SUPPORT'
            ? supportList
            : type === 'RECHARGE'
            ? filteredRechargeData
            : [];
    const isError =
        type === 'SUPPORT'
            ? isSupportError
            : type === 'RECHARGE'
            ? isRechargeError
            : false;
    const isLoading =
        type === 'SUPPORT'
            ? isSupportLoading
            : type === 'RECHARGE'
            ? isRechargeLoading
            : false;
    const isDataLength = ListData?.length === 0;

    const { refreshing, onRefresh } = usePullToRefresh([refetchSupportData]);

    const excludedStatuses = ['PAYMENT_FORM_CREATED'];
    const filterOnlineData =
        PGTransactionRequestHistory?.content?.filter(
            (item) => !excludedStatuses.includes(item.transactionPaymentStatus),
        ) ?? [];

    return {
        scrollY,
        onScroll,
        scrollRef,
        screenName: header,
        getStatusColor,
        getStatusText,
        type,

        /**Service */
        ListData,
        isError,
        isLoading,
        isDataLength,

        // Manual
        manualData: filteredRechargeData ?? [],
        manualLoading: isRechargeLoading,
        manualError: isRechargeError,

        // Online
        onlineData: filterOnlineData ?? [],
        onlineLoading: PGTransactionHistoryLoading,
        onlineError: PGTransactionHistoryError,

        //Support
        fetchNextPage: fetchNextSupportPage,
        hasNextPage: hasNextSupportPage,
        isFetchingNextPage: isFetchingNextSupportPage,

        //Refetch
        refreshing,
        onRefresh,
    };
};

export default useTrackRequestSingleScreenViewModel;
