import { RouteProp } from '@react-navigation/native';

type TrackRequestSingleRouteParams = {
    id: string;
    ref?: string;
};

export type RouteParams = RouteProp<
    { TrackRequestSingleScreen: TrackRequestSingleRouteParams },
    'TrackRequestSingleScreen'
>;

export type AttachmentModalType = 'IMAGE' | 'VIDEO' | 'AUDIO';

export interface attachmentDataType {
    attachmentId: string;
    fileType: string;
    label: AttachmentModalType;
    Icon?: React.ComponentType<any>;
    size?: number;
    fileName: string;
    fileSize: string;
}

export interface IssueInfoBoxProps {
    title: string;
    value: string;
}

/**
 * single get request
 */
export interface TicketAttachment {
    attachmentId: string;
    ticketId: string;
    uploadedBy: string;
    fileType: string;
    originalFilename: string;
    mimeType: string;
    fileSizeBytes: number;
    sha256Checksum: string;
    uploadStatus: string;
    cdnUrl: string;
    createdAt: string;
    ticketStatus: string;
}

export interface SingleTicketDetailsResponse {
    ticketId: string;
    ticketRef: string;
    userId: string;
    displayId: string;
    category: string;
    subCategory: string;
    message: string;
    adminRemarks: string;
    status: string;
    attachments: TicketAttachment[];
    createdAt: string;
    updatedAt: string;
}

export interface listItemDataProps {
    data?: attachmentDataType;
    isFetching: boolean;
    loadingAttachmentId: string | null;
}

export interface CompleteSupportTicketProps {
    ticketId: string | null;
}
