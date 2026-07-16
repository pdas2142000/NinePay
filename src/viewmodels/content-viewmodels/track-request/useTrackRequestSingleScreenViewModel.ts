/**React Imports */
import { useEffect, useState } from 'react';

/** Local Imports */
import useScrollHandler from '@hooks/useScrollHandler';
import {
    attachmentDataType,
    AttachmentModalType,
    RouteParams,
} from '../../../models/content-models/track-request/TrackRequestSingle.model';
import {
    useAttachment,
    useSingleTicketDetails,
} from '../../../services/content/track-request/trackRequest.query';

/**Liabary */
import { useRoute } from '@react-navigation/native';

/**Icons */
import PhotoIcon from '@svgs/help-centre/photo.svg';
import VideoIcon from '@svgs/help-centre/video.svg';
import MicIcon from '@svgs/help-centre/mic.svg';
/**Hooks */
import { usePullToRefresh } from '@hooks/usePullToRefresh';
import { colors } from '../../../theme';
import { formatFileSize } from '../../../utils';
import { navigate } from '../../../navigation/navigationService';

/**Mian Export */
const useTrackRequestSingleScreenViewModel = () => {
    const { params } = useRoute<RouteParams>();
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    console.log('params?.id', params?.id);

    const type = params?.type;

    const [showModal, setShowModal] = useState<boolean>(false);
    const [selectedAttachment, setSelectedAttachment] =
        useState<attachmentDataType>({} as attachmentDataType);
    const [modalType, setModalType] = useState<AttachmentModalType | null>(
        null,
    );
    const [loadingAttachmentId, setLoadingAttachmentId] = useState<
        string | null
    >(null);

    /**Services */
    // const {
    //     data: singleTicketData,
    //     isLoading,
    //     refetch,
    //     isError,
    // } = useSingleTicketDetails(params?.id, params?.type);

    // Support ticket
    const {
        data: singleTicketData,
        refetch: supportRefetch,
        isLoading: supportLoading,
        isError: supportError,
    } = useSingleTicketDetails(params?.id, type);

    // Withdraw ticket
    const {
        data: withdrawData,
        refetch: withdrawRefetch,
        isLoading: withdrawLoading,
        isError: withdrawError,
    } = useSingleTicketDetails(params?.id, type);

    // Recharge ticket
    const {
        data: rechargeData,
        refetch: rechargeRefetch,
        isLoading: rechargeLoading,
        isError: rechargeError,
    } = useSingleTicketDetails(params?.id, type);

    const { data: attachmentLink, isFetching } = useAttachment(
        selectedAttachment?.attachmentId ?? '',
    );

    useEffect(() => {
        if (!isFetching) {
            setLoadingAttachmentId(null);
        }
    }, [isFetching]);

    const attachmentData: attachmentDataType[] =
        singleTicketData?.attachments?.map((item) => ({
            attachmentId: item.attachmentId,
            fileType: item.fileType,

            label: (item.fileType === 'IMAGE'
                ? 'IMAGE'
                : item.fileType === 'VIDEO'
                ? 'VIDEO'
                : 'AUDIO') as AttachmentModalType,

            Icon:
                item.fileType === 'IMAGE'
                    ? PhotoIcon
                    : item.fileType === 'VIDEO'
                    ? VideoIcon
                    : MicIcon,

            size:
                item.fileType === 'IMAGE'
                    ? 18
                    : item.fileType === 'VIDEO'
                    ? 23
                    : 20,

            fileName: item.originalFilename,
            fileSize: formatFileSize(item?.fileSizeBytes),
        })) ?? [];

    const openModel = (
        type: AttachmentModalType,
        attachment: attachmentDataType,
    ) => {
        setTimeout(() => setShowModal(true), 200);
        setModalType(type);
        setSelectedAttachment(attachment);
        setLoadingAttachmentId(attachment?.attachmentId);
    };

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

    const ClickFinalSubmit = () => {
        navigate('HelpCenterScreen', {
            ticketId: singleTicketData?.ticketId,
        });
    };

    const refetch =
        type === 'support'
            ? supportRefetch
            : type === 'withdraw'
            ? withdrawRefetch
            : rechargeRefetch;
    const isLoading =
        type === 'support'
            ? supportLoading
            : type === 'withdraw'
            ? withdrawLoading
            : rechargeLoading;
    const isError =
        type === 'support'
            ? supportError
            : type === 'withdraw'
            ? withdrawError
            : rechargeError;

    /**Refresh */
    const { refreshing, onRefresh } = usePullToRefresh([refetch]);

    return {
        scrollY,
        onScroll,
        scrollRef,
        attachmentData,
        showModal,
        setShowModal,
        modalType,
        openModel,
        selectedAttachment,
        isError,
        isLoading,
        refreshing,
        onRefresh,
        singleTicketData,
        getStatusColor,
        isFetching,
        loadingAttachmentId,
        attachmentLink,
        ClickFinalSubmit,
        headerText:
            params?.type === 'support'
                ? params?.ref
                : params?.type === 'withdraw'
                ? 'Withdraw Details'
                : 'Recharge Details',
    };
};

export default useTrackRequestSingleScreenViewModel;
