import useScrollHandler from '@hooks/useScrollHandler';
import {
    attachmentDataType,
    AttachmentModalType,
    RouteParams,
    TimelineItem,
} from '../../../models/content-models/track-request/TrackRequestSingle.model';
import { useRoute } from '@react-navigation/native';
import PhotoIcon from '@svgs/help-centre/photo.svg';
import VideoIcon from '@svgs/help-centre/video.svg';
import MicIcon from '@svgs/help-centre/mic.svg';
import { useState } from 'react';

const useTrackRequestSingleScreenViewModel = () => {
    const { params } = useRoute<RouteParams>();
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const [showModal, setShowModal] = useState<boolean>(false);
    const [selectedAttachment, setSelectedAttachment] =
        useState<attachmentDataType>({} as attachmentDataType);
    const [modalType, setModalType] = useState<AttachmentModalType | null>(
        null,
    );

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
            icon: 'check',
            active: true,
        },
        {
            id: '2',
            title: 'Today: Get full Access',
            description: 'helo',
            icon: 'unlock',
            active: true,
        },
        {
            id: '3',
            title: 'Day 5: Trial Reminder',
            description: 'helo',
            icon: 'bell',
        },
        {
            id: '4',
            title: 'Day 7: Trial Ends',
            description: 'Your subscription will start on May23',
            icon: 'star',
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
    };
};

export default useTrackRequestSingleScreenViewModel;
