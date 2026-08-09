import { RouteProp } from '@react-navigation/native';
import { RequestTabType } from '@features/retailer/stack-screen/track-request-screen/model/trackRequestFilter.model';

export type TrackDetailsRouteProp = RouteProp<
    {
        TrackDetailsScreen: {
            id: string;
            ref?: string;
            type: RequestTabType;
            backToProfile?: boolean;
            headerType?: string;
        };
    },
    'TrackDetailsScreen'
>;

/**Support Ticket Details */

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

export interface SupportTicketDetailsResponse {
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

/**Recharge Request Details */
export type RechargeRequestDocument = {
    documentId: string;
    rechargeRequestId: string;
    withdrawRequestId: string;
    transactionType: string;
    mimeType: string;
    fileSize: number;
    fileName: string;
};

export type RechargeTicketDetailsResponse = {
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

export interface attachmentDataType {
    attachmentId: string;
    fileType: string;
    label: string;
    Icon?: React.ComponentType<any>;
    size?: number;
    fileName: string;
    fileSize: string;
}

export interface listItemDataProps {
    data: attachmentDataType;
    isFetching: boolean;
    loadingAttachmentId: string | null;
}

export interface RechargeDetailsProps {
    getStatusColor: (status: string) => string;
    rechargeDetailsData: any;
    headerType?: string;
}

export interface SupportDetailsProps {
    supportDetailsData: SupportTicketDetailsResponse;
    getStatusColor: (status: string) => string;
}

export interface AirpaySingleTransactionProps {
    userId: string | null;
    orderId: string;
    headerType?: string;
}

export interface AirpaySingleTransactionResponse {
    airpayTopupId: string;
    userId: string;
    walletId: string;
    orderId: string;
    airpayTransactionId: string;
    merchantId: string;
    amount: number;
    billedAmount: number;
    currencyCode: string;
    isoCurrency: string;
    transactionPaymentStatus:
        | 'SUCCESS'
        | 'FAILED'
        | 'INITIATED'
        | 'PENDING'
        | 'PAYMENT_FORM_CREATED';
    transactionStatus: number;
    statusMessage: string;
    chmod: string;
    risk: string;
    transactionType: number;
    transactionReason: string;
    customVar: string;
    apSecureHash: string;
    paymentMethod: string;
    transactionTime: string;
    paidAt: string;
    failedAt: string;
    verifiedAt: string;
    createdAt: string;
    updatedAt: string;
}
