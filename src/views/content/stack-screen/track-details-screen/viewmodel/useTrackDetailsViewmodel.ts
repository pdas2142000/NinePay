import useScrollHandler from '@hooks/useScrollHandler';
import {
    attachmentDataType,
    TrackDetailsRouteProp,
} from '../model/trackDetails.model';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import {
    useAirpaySingleStatus,
    useAttachment,
    useRechargeDetails,
    useSupportTicketDetails,
} from '../api/trackDetails.query';

/**Icons */
import PhotoIcon from '@svgs/help-centre/photo.svg';
import VideoIcon from '@svgs/help-centre/video.svg';
import MicIcon from '@svgs/help-centre/mic.svg';
import { formatFileSize } from '../../../../../utils';
import { colors } from '../../../../../theme';
import { usePullToRefresh } from '@hooks/usePullToRefresh';
import { navigate } from '../../../../../navigation/navigationService';
import { useAuth } from '@store/auth-session/authSession.selector';

const useTrackDetailsViewmodel = () => {
    const route = useRoute<TrackDetailsRouteProp>();
    const { id, ref, type, backToProfile, headerType } = route.params;
    const navigation = useNavigation<any>();
    const { userId } = useAuth();

    const [showModal, setShowModal] = useState<boolean>(false);
    const [selectedAttachment, setSelectedAttachment] =
        useState<attachmentDataType>({} as attachmentDataType);
    const [modalType, setModalType] = useState<string | null>(null);
    const [loadingAttachmentId, setLoadingAttachmentId] = useState<
        string | null
    >(null);

    /**Hook */
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    /**
     * Services
     */
    // Support ticket
    const {
        data: supportDetailsData,
        refetch: supportRefetch,
        isLoading: supportLoading,
        isError: supportError,
    } = useSupportTicketDetails(id, type);

    // Recharge ticket
    const {
        data: rechargeDetailsData,
        refetch: rechargeRefetch,
        isLoading: rechargeLoading,
        isError: rechargeError,
    } = useRechargeDetails(id, type, headerType);

    const {
        data: airpayDetailsData,
        refetch: airpayRefetch,
        isLoading: airpayLoading,
        isError: airpayError,
    } = useAirpaySingleStatus({ userId, orderId: id, headerType });

    /**
     * Attachments
     */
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

    const rechargeAttachmentData = rechargeDetailsData?.documents?.map(
        (item) => {
            const attachmentType = item.mimeType.startsWith('image/')
                ? 'IMAGE'
                : item.mimeType.startsWith('video/')
                ? 'VIDEO'
                : 'AUDIO';

            return {
                attachmentId: item.documentId,
                fileType: item.mimeType,
                label: attachmentType,
                Icon:
                    attachmentType === 'IMAGE'
                        ? PhotoIcon
                        : attachmentType === 'VIDEO'
                        ? VideoIcon
                        : MicIcon,
                size: attachmentType === 'VIDEO' ? 23 : 18,
                fileName: item.fileName,
                fileSize: formatFileSize(item.fileSize),
            };
        },
    );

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
            case 'SUBMITTED':
                return colors.np_orange;
            case 'IN_PROGRESS':
                return colors.np_primary;
            case 'RESOLVED':
                return colors.np_green;
            case 'SUCCESS':
            case 'APPROVED':
                return colors.np_green;
            case 'REJECTED':
                return colors.np_error;
            case 'DRAFT':
                return colors.np_primary;
            default:
                return colors.np_gray;
        }
    };

    /** Type data menupulation*/
    const refetch =
        type === 'RECHARGE'
            ? headerType === 'online'
                ? airpayRefetch
                : rechargeRefetch
            : supportRefetch;

    const isLoading =
        type === 'RECHARGE'
            ? headerType === 'online'
                ? airpayLoading
                : rechargeLoading
            : supportLoading;

    const isError =
        type === 'RECHARGE'
            ? headerType === 'online'
                ? airpayError
                : rechargeError
            : supportError;

    /**Refresh */
    const { refreshing, onRefresh } = usePullToRefresh([refetch]);

    /**
     * check draft Status every tab list
     */
    const isDraftStatus =
        type === 'SUPPORT'
            ? supportDetailsData?.status === 'DRAFT'
            : type === 'RECHARGE'
            ? rechargeDetailsData?.status === 'DRAFT'
            : false;

    /**
     * Final Submit
     */
    const ClickFinalSubmit = () => {
        navigate('HelpCenterScreen', {
            ticketId: supportDetailsData?.ticketId,
        });
    };

    const onBackNavigate = () => {
        navigation.popToTop();
        navigation.navigate('ProfileScreen');
    };

    return {
        scrollY,
        onScroll,
        scrollRef,
        headerText:
            type === 'SUPPORT'
                ? ref
                : type === 'WITHDRAW'
                ? 'Withdraw Details'
                : 'Recharge Details',
        attachmentData,
        ClickFinalSubmit,
        isDraftStatus,
        refreshing,
        onRefresh,
        isLoading,
        isError,
        isFetching,
        getStatusColor,
        openModel,
        rechargeAttachmentData,
        attachmentLink,
        loadingAttachmentId,
        modalType,
        showModal,
        setShowModal,
        supportDetailsData,
        rechargeDetailsData:
            headerType === 'online' ? airpayDetailsData : rechargeDetailsData,
        selectedAttachment,
        backToProfile,
        onBackNavigate,
        headerType,
    };
};

export default useTrackDetailsViewmodel;
