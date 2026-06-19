/**React Imports */
import { useState } from 'react';

/** Local Imports */
import useScrollHandler from '@hooks/useScrollHandler';
import {
    attachmentDataType,
    AttachmentModalType,
    RouteParams,
    TimelineItem,
} from '../../../models/content-models/track-request/TrackRequestSingle.model';

/**Liabary */
import { useRoute } from '@react-navigation/native';

/**Icons */
import PhotoIcon from '@svgs/help-centre/photo.svg';
import VideoIcon from '@svgs/help-centre/video.svg';
import MicIcon from '@svgs/help-centre/mic.svg';
import PendingIcon from '@svgs/pending.svg';
import ProgressIcon from '@svgs/progress.svg';
import CheckIcon from '@svgs/check-circle.svg';
import { useSingleTicketDetails } from '../../../services/content/track-request/trackRequest.query';
import { usePullToRefresh } from '@hooks/usePullToRefresh';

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

    console.log('object', params?.id);

    const {
        data: singleTicketData,
        isLoading,
        refetch,
        isError,
    } = useSingleTicketDetails(params?.id);

    const { refreshing, onRefresh } = usePullToRefresh([refetch]);

    const attachmentData: attachmentDataType[] = [
        {
            label: 'Photo',
            Icon: PhotoIcon,
            size: 18,
            fileName: 'image.jpg',
            fileSize: '5MB',
        },
        {
            label: 'Video',
            Icon: VideoIcon,
            size: 23,
            fileName: 'image.jpg',
            fileSize: '5MB',
        },
        {
            label: 'Audio',
            Icon: MicIcon,
            size: 20,
            fileName: 'image.jpg',
            fileSize: '5MB',
        },
    ];

    const ProgressData: TimelineItem[] = [
        {
            id: '1',
            title: 'Install the app',
            description: 'helo',
            Icon: PendingIcon,
            size: 20,
            active: true,
        },
        {
            id: '2',
            title: 'Today: Get full Access',
            description: 'helo',
            Icon: ProgressIcon,
            size: 20,
            active: false,
        },
        {
            id: '3',
            title: 'Day 5: Trial Reminder',
            description: 'helo',
            Icon: CheckIcon,
            size: 20,
            active: false,
        },
    ];

    const openModel = (
        type: AttachmentModalType,
        attachment: attachmentDataType,
    ) => {
        setShowModal(true);
        setModalType(type);
        setSelectedAttachment(attachment);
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
        ProgressData,
        isError,
        isLoading,
        refreshing,
        onRefresh,
        singleTicketData,
    };
};

export default useTrackRequestSingleScreenViewModel;
