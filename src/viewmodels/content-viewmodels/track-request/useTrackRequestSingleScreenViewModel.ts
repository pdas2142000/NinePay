/**React Imports */
import { useEffect, useState } from 'react';

/** Local Imports */
import useScrollHandler from '@hooks/useScrollHandler';
import {
    attachmentDataType,
    RouteParams,
} from '../../../models/content-models/track-request/TrackRequestSingle.model';
import {
    useAttachment,
    useSingleRechargeDetails,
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

    const type =
        params?.type === 'recharge'
            ? 'recharge'
            : params?.type === 'withdraw'
            ? 'withdraw'
            : 'support';

    const [showModal, setShowModal] = useState<boolean>(false);
    const [selectedAttachment, setSelectedAttachment] =
        useState<attachmentDataType>({} as attachmentDataType);
    const [modalType, setModalType] = useState<string | null>(null);
    const [loadingAttachmentId, setLoadingAttachmentId] = useState<
        string | null
    >(null);

    /**
     * Services
     */

    // Support ticket
    const {
        data: supportDetailsData,
        refetch: supportRefetch,
        isLoading: supportLoading,
        isError: supportError,
    } = useSingleTicketDetails(params?.id, params?.type);

    // Recharge ticket
    const {
        data: rechargeData,
        refetch: rechargeRefetch,
        isLoading: rechargeLoading,
        isError: rechargeError,
    } = useSingleRechargeDetails(params?.id, params?.type);

    const { data: attachmentLink, isFetching } = useAttachment(
        selectedAttachment?.attachmentId ?? '',
        type,
    );

    useEffect(() => {
        if (!isFetching) {
            setLoadingAttachmentId(null);
        }
    }, [isFetching]);

    const attachmentData: attachmentDataType[] =
        supportDetailsData?.attachments?.map((item) => ({
            attachmentId: item.attachmentId,
            fileType: item.fileType,

            label:
                item.fileType === 'IMAGE'
                    ? 'IMAGE'
                    : item.fileType === 'VIDEO'
                    ? 'VIDEO'
                    : 'AUDIO',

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

    const rechargeAttachmentData = rechargeData?.documents?.map((item) => {
        return {
            attachmentId: item.documentId,
            fileType: item.mimeType,
            label: item.mimeType,
            Icon: PhotoIcon,
            size: 18,
            fileName: item.fileName,
            fileSize: formatFileSize(item.fileSize),
        };
    });

    const openModel = (
        attachmentType: string,
        attachment: attachmentDataType,
    ) => {
        setTimeout(() => setShowModal(true), 200);
        setModalType(attachmentType);
        setSelectedAttachment(attachment);
        setLoadingAttachmentId(attachment?.attachmentId);
    };

    const getStatusColor = (status: string | undefined) => {
        switch (status) {
            case 'PENDING':
                return colors.np_orange;
            case 'SUBMITTED':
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

    const refetch = type === 'recharge' ? rechargeRefetch : supportRefetch;
    const isLoading = type === 'recharge' ? rechargeLoading : supportLoading;
    const isError = type === 'recharge' ? rechargeError : supportError;

    /**Refresh */
    const { refreshing, onRefresh } = usePullToRefresh([refetch]);

    /**
     * check draft Status every tab list
     */
    const isDraftStatus =
        type === 'support'
            ? supportDetailsData?.status === 'DRAFT'
            : type === 'recharge'
            ? rechargeData?.status === 'DRAFT'
            : false;

    /**
     * Final Submit
     */ 
    const ClickFinalSubmit = () => {
        navigate('HelpCenterScreen', {
            ticketId: supportDetailsData?.ticketId,
        });
    };

    return {
        scrollY,
        onScroll,
        scrollRef,
        attachmentData:
            type === 'recharge' ? rechargeAttachmentData : attachmentData,
        showModal,
        setShowModal,
        modalType,
        openModel,
        selectedAttachment,
        isError,
        isLoading,
        refreshing,
        onRefresh,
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
                : rechargeData?.transactionId,
        rechargeData,
        supportDetailsData,
        isDraftStatus,
    };
};

export default useTrackRequestSingleScreenViewModel;
