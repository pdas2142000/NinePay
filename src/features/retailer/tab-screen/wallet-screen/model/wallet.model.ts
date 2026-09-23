/**Components */
import { PickerType } from '@comp/custom-date-picker';

/**Library */
import { Control } from 'react-hook-form';

/**React Imports */
import { KeyboardTypeOptions } from 'react-native';

export type PaymentMode =
    | 'CASH_DEPOSIT'
    | 'CHEQUE_DEPOSIT'
    | 'NEFT'
    | 'RTGS'
    | 'UPI'
    | 'BANK_TRANSFER';

export type DepositMoneyPayload = {
    amount: number;
    paymentMode: PaymentMode;
    transactionId: string;
    remarks: string;
    paymentDate: string; // ISO date string
    companyBankAccountId: string;
};

export type DepositMoneyMutationPayload = {
    data: DepositMoneyPayload;
    userId: string;
};

export interface DepositMoneyResponse {
    walletRechargeId: string;
    customeRequestId: string;
    rechargeRequestId: string;
    userId: string;
    walletId: string;
    amount: number;
    paymentMode: string;
    transactionId: string;
    status: string;
}

export type DocumentResponse = {
    receipt: boolean;
    fileName: string;
    rechargeRequestId: string;
    customeRequestId: string;
};

export interface WalletBannerProps {
    isShowInfo?: boolean;
    ImageComponent?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

interface DropdownItem {
    id: string;
    value: string;
}

type DepositMode = 'UPI' | 'RTGS' | 'NEFT' | 'CHEQUE' | 'BANK_ACCOUNT' | 'CDM';

export interface RechargeWalletformValue {
    select_bank: string;
    amount: string;
    deposit_mode: DepositMode;
    transaction_date: {
        date: string;
    };
    transaction_id: string;
    note: string;
}
export interface DepositSlipformValue {
    file: string;
}

export interface RechargeWalletBuilderItem {
    name: keyof RechargeWalletformValue;
    parent: string;
    type: string;
    label: boolean;
    placeholder: boolean;
    control: Control<RechargeWalletformValue>;
    Icon?: any;
    size?: number;
    options: DropdownItem[];
    dateType?: PickerType;
    keyboardType?: KeyboardTypeOptions;
    length?: number;
    flag?: string;
}
export interface DepositSlipBuilderItem {
    name: keyof DepositSlipformValue;
    parent: string;
    type: string;
    label: boolean;
    placeholder: boolean;
    control: Control<DepositSlipformValue>;
    Icon?: any;
    size?: number;
}

export interface WalletSubmissionResponse {
    walletSubmissionId: string;
    userId: string;
    userFullName: string;
    businessName: string;
    walletActivationStatus: string;
    role: string;
    userPhone: string;
    userEmail: string;
    submissionStatus: string;
    submittedAt: string; // ISO date string
    resubmissionCount: number;
    documentCount: number;
}

export interface WalletDetails {
    walletSubmissionId: string;
    userId: string;
    walletId: string;
    submissionStatus: string;
    submittedAt: string;
    reviewedBy: string;
    reviewedAt: string;
    rejectionReason: string;
    adminNotes: string;
    resubmissionCount: number;

    bankDetails: BankDetails;
    businessDetails: BusinessDetails;
    documents: WalletDocument[];
}

export interface BankDetails {
    bankDetailsId: string;
    accountHolderName: string;
    bankName: string;
    accountNumber: string;
    ifscCode: string;
    branchName: string;
    branchCity: string;
    branchAddress: string;
    createdAt: string;
}

export interface BusinessDetails {
    businessDetailsId: string;
    businessName: string;
    businessAddress: string;
    businessType: string;
    businessRegistrationNumber: string;
    gstNumber: string;
    panNumber: string;
    aadharNumber: string;
    state: string;
    district: string;
    city: string;
    pincode: string;
    latitude: number;
    longitude: number;
    isGstRegistered: boolean;
    isShopRegistered: boolean;
    createdAt: string;
}

export interface WalletDocument {
    walletSubmissionId: string;
    userId: string;
    walletId: string;

    s3Bucket: string;
    s3Key: string;
    originalFilename: string;
    mimeType: string;
    fileSizeBytes: number;
    sha256Checksum: string;
    uploadedAt: string;

    documentType: string;
    documentId: string;
    rechargeRequestId: string;
}

export interface WalletInfoResponse {
    walletSubmissionId: string;
    walletId: string;
    bankDetails: BankDetails;
    businessDetails: BusinessDetails;
    documents: WalletDocument[];
}

export interface BankAccountResponseType {
    companyBankAccountId: string;
    bankLogoUrl: string;
    qrCodeUrl: string;
    bankName: string;
    branchName: string;
    accountHolderName: string;
    accountNumber: string;
    ifscCode: string;
    upiId: string;
    accountType: 'SAVINGS' | 'CURRENT';
    isPrimary: boolean;
}

export interface MergedTransactionType {
    requestType?: 'RECHARGE' | 'WITHDRAWAL';
    amount?: number;
    paymentMode?: string;
    transactionId?: string;
    rechargeRequestId?: string;
    withdrawRequestId?: string;
    customeWithdrawRequestId?: string;
    isReceiptUploaded?: boolean;
    status?: string | null;
    walletId?: string;
    customeRechargeRequestId?: string;
    email?: string;
    fullName?: string;
    phone?: string;
    role?: string;
    createdAt?: string;

    companyBankName?: string | null;
    companyBankLogoUrl?: string | null;

    // Airpay Response
    merchantId?: number;
    apTransactionId?: number;
    transactionStatus?: string | null;
    message?: string;
    apSecureHash?: number;
    orderId?: string;
    chmod?: string;
    topupStatus?: string;
    pgType?: string;
    currencyCode?: number;
    risk?: number;
    transactionType?: number;
    transactionPaymentStatus?: string;
    transactionTime?: string;
    reason?: string | null;
    merchantName?: string | null;
    customvar?: string;
    billedAmount?: number;
    customerVpa?: string | null;

    method?: string;
    action?: string;
    userId?: string;
    isoCurrency?: string;
    checksum?: string;
    encryptedRequest?: string;
    paymentActionUrl?: string;

    updatedAt?: string;
}

export interface BankVerificationResponse {
    accountHolderName: string;
    beneficiaryAccountNumber: string;
    beneficiaryIfscCode: string;
    transactionId: string;
    referenceId: string;
    status: string;
    message: string;
}

export interface BankVerificationApiResponse {
    account_holder_name?: string;
    beneficiary_account_number?: string;
    beneficiary_ifsc_code?: string;
    transaction_id?: string;
    reference_id?: string;
    accountHolderName?: string;
    beneficiaryAccountNumber?: string;
    beneficiaryIfscCode?: string;
    transactionId?: string;
    referenceId?: string;
    status: string;
    message: string;
}

export interface IfscVerificationPayload {
    ifscCode: string;
}

export interface IfscVerificationData {
    bankName: string;
    branchName: string;
    branchAddress: string;
    branchCity: string;
    ifscCode: string;
    countryCode: string;
    networkType: string;
    stateCode: string;
}

export interface IfscVerificationResponse {
    status: boolean;
    statusCode: number;
    message: string;
    data: IfscVerificationData;
}

export type TransactionsProps = {
    transactionHistoryLoading: boolean;
    transactionHistoryData?: MergedTransactionType[] | null;
    TotalListItemCount: number;
};
