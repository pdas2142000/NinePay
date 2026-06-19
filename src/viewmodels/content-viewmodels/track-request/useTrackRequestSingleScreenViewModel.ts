/**React Imports */
import { useState } from 'react';

/** Local Imports */
import useScrollHandler from '@hooks/useScrollHandler';
import {
    attachmentDataType,
    AttachmentModalType,
    RouteParams,
} from '../../../models/content-models/track-request/TrackRequestSingle.model';
import { useSingleTicketDetails } from '../../../services/content/track-request/trackRequest.query';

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

/**Mian Export */
const useTrackRequestSingleScreenViewModel = () => {
    const { params } = useRoute<RouteParams>();
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const [showModal, setShowModal] = useState<boolean>(false);
    const [selectedAttachment, setSelectedAttachment] =
        useState<attachmentDataType>({} as attachmentDataType);
    const [modalType, setModalType] = useState<AttachmentModalType | null>(
        null,
    );

    const {
        data: singleTicketData,
        isLoading,
        refetch,
        isError,
    } = useSingleTicketDetails(params?.id);

    const { refreshing, onRefresh } = usePullToRefresh([refetch]);

    const attachmentData: attachmentDataType[] =
        singleTicketData?.attachments?.map((item) => ({
            attachmentId: item.attachmentId,
            fileType: item.fileType,

            label: (item.fileType === 'IMAGE'
                ? 'Photo'
                : item.fileType === 'VIDEO'
                ? 'Video'
                : 'Audio') as AttachmentModalType,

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
        setShowModal(true);
        setModalType(type);
        setSelectedAttachment(attachment);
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
            default:
                return colors.np_gray;
        }
    };

    return {
        ticketId: params?.ref,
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
    };
};

export default useTrackRequestSingleScreenViewModel;
