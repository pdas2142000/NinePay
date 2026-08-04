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
    };
};

export default useTrackRequestSingleScreenViewModel;
