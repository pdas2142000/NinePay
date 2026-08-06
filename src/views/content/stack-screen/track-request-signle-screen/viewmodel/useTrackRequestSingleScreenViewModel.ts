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
} from '../api/trackRequest.query';
import { useAuth } from '@context/auth-context/AuthContext';

/**Styles */
import { colors } from '../../../../../theme';

/**Hooks */
import useScrollHandler from '@hooks/useScrollHandler';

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
    } = useGetSupportRequest(userId, type as RequestTabType); // Support request data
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

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'RESOLVED':
                return colors.np_green;
            case 'APPROVED':
                return colors.np_green;
            case 'SUCCESS':
                return colors.np_green;
            case 'PENDING':
                return colors.np_orange;
            case 'INITIATED':
                return colors.np_orange;
            case 'SUBMITTED':
                return colors.np_orange;
            case 'IN_PROGRESS':
                return colors.np_primary;
            case 'REJECTED':
                return colors.np_error;
            case 'FAILED':
                return colors.np_error;
            case 'DRAFT':
                return '#6366F1';
            default:
                return colors.np_error;
        }
    };

    const ListData =
        type === 'SUPPORT'
            ? getSupportData?.data
            : type === 'RECHARGE'
            ? getRechargeData?.content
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

    return {
        scrollY,
        onScroll,
        scrollRef,
        screenName: header,
        getStatusColor,
        type,

        /**Service */
        ListData,
        isError,
        isLoading,
        isDataLength,

        // Manual
        manualData: getRechargeData?.content ?? [],
        manualLoading: isRechargeLoading,
        manualError: isRechargeError,
        manualItemCount: getRechargeData?.totalElements,

        // Online
        onlineData: PGTransactionRequestHistory?.content ?? [],
        onlineLoading: PGTransactionHistoryLoading,
        onlineError: PGTransactionHistoryError,
        onlineItemCount: PGTransactionRequestHistory?.totalElements,
    };
};

export default useTrackRequestSingleScreenViewModel;
