import { useEffect, useMemo, useState } from 'react';

import { useAttachment } from '../api/trackDetails.query';
import type {
    attachmentDataType,
    WithdrawalDetailsResponse,
} from '../model/trackDetails.model';
import type {
    RechargeRequestDetailsResponse,
    SupportTicketDetailsResponse,
} from '@features/retailer/shared/model/retailerShared.model';
import { formatFileSize } from '@utils';

import PhotoIcon from '@svgs/help-center/photo.svg';
import VideoIcon from '@svgs/help-center/video.svg';
import MicIcon from '@svgs/help-center/mic.svg';

type Document = {
    documentId: string;
    mimeType: string;
    fileName: string;
    fileSize: number;
};

const toAttachmentType = (mimeType: string) =>
    mimeType.startsWith('image/')
        ? 'IMAGE'
        : mimeType.startsWith('video/')
        ? 'VIDEO'
        : 'AUDIO';

const toDocumentAttachment = (document: Document): attachmentDataType => {
    const label = toAttachmentType(document.mimeType);

    return {
        attachmentId: document.documentId,
        fileType: document.mimeType,
        label,
        Icon:
            label === 'IMAGE'
                ? PhotoIcon
                : label === 'VIDEO'
                ? VideoIcon
                : MicIcon,
        size: label === 'VIDEO' ? 23 : label === 'AUDIO' ? 20 : 18,
        fileName: document.fileName,
        fileSize: formatFileSize(document.fileSize),
    };
};

interface UseAttachmentPreviewViewModelParams {
    type: string;
    supportDetails?: SupportTicketDetailsResponse;
    rechargeDetails?: RechargeRequestDetailsResponse;
    withdrawalDetails?: WithdrawalDetailsResponse;
}

/** Owns attachment shaping, download state and preview-modal state. */
const useAttachmentPreviewViewModel = ({
    type,
    supportDetails,
    rechargeDetails,
    withdrawalDetails,
}: UseAttachmentPreviewViewModelParams) => {
    const [showModal, setShowModal] = useState(false);
    const [selectedAttachment, setSelectedAttachment] =
        useState<attachmentDataType | null>(null);
    const [loadingAttachmentId, setLoadingAttachmentId] = useState<
        string | null
    >(null);

    const attachments = useMemo(() => {
        if (withdrawalDetails) {
            return withdrawalDetails.documents.map(toDocumentAttachment);
        }

        if (rechargeDetails) {
            return rechargeDetails.documents.map(toDocumentAttachment);
        }

        return (
            supportDetails?.attachments.map((item) => {
                const label =
                    item.fileType === 'IMAGE'
                        ? 'IMAGE'
                        : item.fileType === 'VIDEO'
                        ? 'VIDEO'
                        : 'AUDIO';

                return {
                    attachmentId: item.attachmentId,
                    fileType: item.fileType,
                    label,
                    Icon:
                        label === 'IMAGE'
                            ? PhotoIcon
                            : label === 'VIDEO'
                            ? VideoIcon
                            : MicIcon,
                    size: label === 'VIDEO' ? 23 : label === 'AUDIO' ? 20 : 18,
                    fileName: item.originalFilename,
                    fileSize: formatFileSize(item.fileSizeBytes),
                };
            }) ?? []
        );
    }, [rechargeDetails, supportDetails, withdrawalDetails]);

    const { data: attachmentLink, isFetching } = useAttachment(
        selectedAttachment?.attachmentId ?? '',
        type,
    );

    useEffect(() => {
        if (!isFetching) setLoadingAttachmentId(null);
    }, [isFetching]);

    const openPreview = (attachment: attachmentDataType) => {
        setSelectedAttachment(attachment);
        setLoadingAttachmentId(attachment.attachmentId);
        setTimeout(() => setShowModal(true), 200);
    };

    return {
        attachments,
        attachmentLink,
        isFetching,
        loadingAttachmentId,
        showModal,
        setShowModal,
        selectedAttachment,
        openPreview,
    };
};

export default useAttachmentPreviewViewModel;
