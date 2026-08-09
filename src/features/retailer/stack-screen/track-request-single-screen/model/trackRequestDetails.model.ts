import { RouteProp } from '@react-navigation/native';

type TrackRequestSingleRouteParams = {
    id: string;
    ref?: string;
    type: 'support' | 'withdraw' | 'recharge';
};

export type RouteParams = RouteProp<
    { TrackRequestSingleScreen: TrackRequestSingleRouteParams },
    'TrackRequestSingleScreen'
>;

export type AttachmentModalType = 'IMAGE' | 'VIDEO' | 'AUDIO' | 'image/jpeg';

export interface attachmentDataType {
    attachmentId: string;
    fileType: string;
    label: string;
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

export type RechargeRequestDocument = {
    documentId: string;
    rechargeRequestId: string;
    withdrawRequestId: string;
    transactionType: string;
    mimeType: string;
    fileSize: number;
    fileName: string;
};

export type RechargeRequestDetailsResponse = {
    amount: number;
    paymentMode: string;
    transactionId: string;
    rechargeRequestId: string;
    isReceiptUploaded: boolean;
    status: string;
    adminId: string;
    action: string;
    walletId: string;
    customeRechargeRequestId: string;
    email: string;
    phone: string;
    role: string;
    createdAt: string;
    documents: RechargeRequestDocument[];
    companyBankName: string;
    companyBankLogoUrl: string;
    companyAccountHolderName: string;
    companyIfscCode: string;
    companyAccountNumber: string;
    branchName: string;
    accountType: string;
    isPrimary: boolean;
    isActive: boolean;
    upiId: string;
};
