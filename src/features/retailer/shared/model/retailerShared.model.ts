export interface PgTransactionItem {
    userId: string;
    fullName: string;
    email: string;
    phone: string;
    role: string;
    orderId: string;
    chmod: string;
    amount: number;
    topupStatus: string;
    transactionPaymentStatus: string;
    pgType: string;
    createdAt: string;
    updatedAt: string;
}

export interface PgTransactionListResponse {
    data: PgTransactionItem[];
    currentPage: number;
    pageSize: number;
    totalElements: number;
    totalPages: number;
    last: boolean;
}

export interface SupportTicketItem {
    category: string;
    createdAt: string;
    displayId: string;
    message: string;
    status: string;
    subCategory: string;
    ticketId: string;
    ticketRef: string;
    updatedAt: string;
    userId: string;
}

export interface SupportTicketListResponse {
    data: SupportTicketItem[];
    isLast: boolean;
    totalPages: number;
    pageSize: number;
    currentPage: number;
    totalElements: number;
}

export interface RechargeRequestItem {
    amount: number;
    paymentMode: string;
    transactionId: string;
    rechargeRequestId: string;
    isReceiptUploaded: boolean;
    status: string;
    walletId: string;
    customeRechargeRequestId: string;
    email: string;
    phone: string;
    role: string;
    createdAt: string;
    companyBankName: string;
    companyBankLogoUrl: string;
}

export interface RechargeRequestListResponse {
    content: RechargeRequestItem[];
    totalPages: number;
    pageSize: number;
    pageable: { pageNumber: number; pageSize: number };
    totalElements?: number;
}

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

export interface SupportTicketDetailsResponse extends SupportTicketItem {
    adminRemarks: string;
    attachments: TicketAttachment[];
}

export interface RechargeRequestDocument {
    documentId: string;
    rechargeRequestId: string;
    withdrawRequestId: string;
    transactionType: string;
    mimeType: string;
    fileSize: number;
    fileName: string;
}

export interface RechargeRequestDetailsResponse extends RechargeRequestItem {
    adminId: string;
    action: string;
    documents: RechargeRequestDocument[];
    companyAccountHolderName: string;
    companyIfscCode: string;
    companyAccountNumber: string;
    branchName: string;
    accountType: string;
    isPrimary: boolean;
    isActive: boolean;
    upiId: string;
}

export interface PgTransactionStatusResponse {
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

export interface KycDocument {
    documentId: string;
    kycId: string;
    documentType: string;
    originalFilename: string;
    mimeType: string;
    fileSizeBytes: number;
    sha256Checksum: string;
    uploadedAt: string;
    registrationStatus: string;
}

export interface KycSubmissionResponse {
    kycId: string;
    userId: string;
    submissionStatus: string;
    submittedAt: string;
    reviewedBy: string;
    reviewedAt: string;
    rejectionReason: string;
    adminNotes: string | null;
    resubmissionCount: number;
    documents: KycDocument[];
}
