export interface UnreadNotificationCountResponse {
    unreadCount: number;
}

/** User Bank Account */
export interface BankAccountItem {
    bankDetailsId: string;
    accountHolderName: string;
    bankName: string;
    accountNumber: string;
    ifscCode: string;
    branchName: string;
    branchCity: string;
    branchAddress: string;
    createdAt: string;
    updatedAt: string;
    primary: boolean;
    operation: string;
    approvalStatus: 'PENDING' | 'APPROVED' | 'REJECTED';
    bankStatus: string;
}

export interface UserBankAccountsResponse {
    userId: string;
    banks: BankAccountItem[];
}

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
    updatedAt?: string;
}

export interface RechargeRequestListResponse {
    content: RechargeRequestItem[];
    totalPages: number;
    pageSize: number;
    pageable: { pageNumber: number; pageSize: number };
    totalElements?: number;
}

export interface PaymentRequestItem {
    cmsTxnId: string;
    collectionNumber: string;
    status: string;
    amount: number;
    submittedAt: string;
    updatedAt: string;
}

export interface PaymentRequestListResponse {
    content: PaymentRequestItem[];
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
    first: boolean;
    last: boolean;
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
    uploadedAt: string;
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
    pgType: string;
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

export type CatalogId = number | string;

export interface CatalogTime {
    hour: number;
    minute: number;
    second: number;
    nano: number;
}

interface CatalogItemBase {
    id: CatalogId;
    displayName: string;
    description: string;
    sortOrder: number;
    enabled: boolean;
    effectiveEnabled: boolean;
    startTime: CatalogTime | null;
    endTime: CatalogTime | null;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
}

export interface ServiceResponse extends CatalogItemBase {
    serviceCode: string;
    serviceName: string;
    serviceIcon: string | null;
}

export interface SubServiceResponse extends CatalogItemBase {
    serviceId: CatalogId;
    serviceCode: string;
    subServiceCode: string;
    subServiceName: string;
    providerCategoryName: string;
    subServiceIcon: string | null;
}

export interface ServiceWithSubServices extends ServiceResponse {
    subServices: SubServiceResponse[];
}

/** Fields consumed by service grids and their navigation. */
export type ServiceDisplay = Pick<
    ServiceResponse,
    'id' | 'serviceCode' | 'serviceName' | 'displayName'
> & {
    subServices: Pick<
        SubServiceResponse,
        'id' | 'subServiceCode' | 'subServiceName' | 'displayName'
    >[];
};
