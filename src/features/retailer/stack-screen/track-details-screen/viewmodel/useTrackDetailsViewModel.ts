/**React Imports */
import { useEffect, useState } from 'react';

/**Library */
import { useNavigation, useRoute } from '@react-navigation/native';

/**Local Import */
import {
    attachmentDataType,
    TrackDetailsRouteProp,
} from '../model/trackDetails.model';
import {
    useAirpaySingleStatus,
    useAttachment,
    useRechargeDetails,
    useServiceRechargeDetails,
    useSupportTicketDetails,
    useWithdrawalDetails,
} from '../api/trackDetails.query';
import { formatFileSize, getStatusColor } from '@utils';
import { navigate } from '@navigation/navigationService';
import { trackRequestSingleKeys } from '@features/retailer/shared/api/retailerShared.key';
import { trackRequestKeys } from '../../track-request-screen/api/trackRequest.key';
import { historyDetailsKeys } from '../../history-details-screen/api/historyDetails.key';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';

/**Hooks */
import {
    useInvalidateQueries,
    usePullToRefresh,
    useScrollHandler,
} from '@hooks';

/**Icons */
import PhotoIcon from '@svgs/help-center/photo.svg';
import VideoIcon from '@svgs/help-center/video.svg';
import MicIcon from '@svgs/help-center/mic.svg';

const useTrackDetailsViewModel = () => {
    const route = useRoute<TrackDetailsRouteProp>();
    const {
        id,
        ref,
        type,
        backToProfile,
        headerType,
        billPaymentData,
        complaintData,
    } = route.params;
    const isHistoryDetails = type === 'BBPS_HISTORY' && !!billPaymentData;
    const isComplaintDetails = type === 'COMPLAINT' && !!complaintData;
    const navigation = useNavigation<any>();
    const { userId } = useAuth();
    const isServiceRechargeDetails = type === 'RECHARGE_HISTORY';
    const serviceRechargeQuery = useServiceRechargeDetails(userId, id, type);

    const [showModal, setShowModal] = useState<boolean>(false);
    const [selectedAttachment, setSelectedAttachment] =
        useState<attachmentDataType>({} as attachmentDataType);
    const [modalType, setModalType] = useState<string | null>(null);
    const [loadingAttachmentId, setLoadingAttachmentId] = useState<
        string | null
    >(null);

    /**Hook */
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { invalidate } = useInvalidateQueries();

    /**
     * Services
     */
    // Support ticket
    const {
        data: supportDetailsData,
        refetch: supportRefetch,
        isLoading: supportLoading,
        isError: supportError,
        isSuccess: supportSuccess,
        isFetchedAfterMount: supportFetched,
        dataUpdatedAt: supportUpdatedAt,
    } = useSupportTicketDetails(id, type);

    // Recharge ticket
    const {
        data: rechargeDetailsData,
        refetch: rechargeRefetch,
        isLoading: rechargeLoading,
        isError: rechargeError,
        isSuccess: rechargeSuccess,
        isFetchedAfterMount: rechargeFetched,
        dataUpdatedAt: rechargeUpdatedAt,
    } = useRechargeDetails(id, type, headerType);

    const {
        data: withdrawalDetailsData,
        refetch: withdrawalRefetch,
        isLoading: withdrawalLoading,
        isError: withdrawalError,
        isSuccess: withdrawalSuccess,
        isFetchedAfterMount: withdrawalFetched,
        dataUpdatedAt: withdrawalUpdatedAt,
    } = useWithdrawalDetails(id, type);

    const {
        data: airpayDetailsData,
        refetch: airpayRefetch,
        isLoading: airpayLoading,
        isError: airpayError,
        isSuccess: airpaySuccess,
        isFetchedAfterMount: airpayFetched,
        dataUpdatedAt: airpayUpdatedAt,
    } = useAirpaySingleStatus({ userId, orderId: id, headerType });

    const detailsResult =
        isServiceRechargeDetails
            ? [serviceRechargeQuery.isSuccess, serviceRechargeQuery.isFetchedAfterMount, serviceRechargeQuery.dataUpdatedAt] as const
            : type === 'SUPPORT'
            ? [supportSuccess, supportFetched, supportUpdatedAt] as const
            : type === 'WITHDRAWAL'
            ? [withdrawalSuccess, withdrawalFetched, withdrawalUpdatedAt] as const
            : type === 'RECHARGE'
            ? headerType === 'online'
                ? [airpaySuccess, airpayFetched, airpayUpdatedAt] as const
                : [rechargeSuccess, rechargeFetched, rechargeUpdatedAt] as const
            : [false, false, 0] as const;
    const [detailsSuccess, detailsFetched, detailsUpdatedAt] = detailsResult;

    /** Refresh the matching list only after a successful details fetch. */
    useEffect(() => {
        if (!userId || !detailsSuccess || !detailsFetched || !detailsUpdatedAt) return;

        if (type === 'RECHARGE_HISTORY') {
            invalidate(historyDetailsKeys.recharge(userId));
        } else if (type === 'SUPPORT') {
            invalidate(trackRequestSingleKeys.supportBase(userId));
        } else if (type === 'RECHARGE') {
            invalidate(
                headerType === 'online'
                    ? trackRequestSingleKeys.paymentHistory(userId)
                    : trackRequestSingleKeys.recharge(userId),
            );
        } else if (type === 'WITHDRAWAL') {
            invalidate(trackRequestKeys.withdrawBase(userId));
        }
    }, [detailsSuccess, detailsFetched, detailsUpdatedAt, headerType, invalidate, type, userId]);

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

    const withdrawalAttachmentData = withdrawalDetailsData?.documents?.map(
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

    /** Type data menupulation*/
    const refetch =
        isServiceRechargeDetails
            ? serviceRechargeQuery.refetch
            : type === 'WITHDRAWAL'
            ? withdrawalRefetch
            : type === 'RECHARGE'
            ? headerType === 'online'
                ? airpayRefetch
                : rechargeRefetch
            : supportRefetch;

    const isLoading =
        isServiceRechargeDetails
            ? serviceRechargeQuery.isLoading
            : type === 'WITHDRAWAL'
            ? withdrawalLoading
            : type === 'RECHARGE'
            ? headerType === 'online'
                ? airpayLoading
                : rechargeLoading
            : supportLoading;

    const isError =
        isServiceRechargeDetails
            ? serviceRechargeQuery.isError
            : type === 'WITHDRAWAL'
            ? withdrawalError
            : type === 'RECHARGE'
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
        isServiceRechargeDetails,
        serviceRechargeDetailsData: serviceRechargeQuery.data,
        scrollY,
        onScroll,
        scrollRef,
        headerText: isHistoryDetails
            ? 'Bill Payment Details'
            : isComplaintDetails
            ? 'Complaint Details'
            : type === 'SUPPORT'
            ? ref
            : type === 'WITHDRAWAL'
            ? 'Withdrawal Details'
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
        withdrawalAttachmentData,
        attachmentLink,
        loadingAttachmentId,
        modalType,
        showModal,
        setShowModal,
        supportDetailsData,
        rechargeDetailsData:
            headerType === 'online' ? airpayDetailsData : rechargeDetailsData,
        withdrawalDetailsData,
        selectedAttachment,
        backToProfile,
        onBackNavigate,
        headerType,
        billPaymentData,
        isHistoryDetails,
        complaintData,
        isComplaintDetails,
    };
};

export default useTrackDetailsViewModel;
