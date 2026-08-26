/**React Imports */
import { KeyboardTypeOptions } from 'react-native';

/**Library */
import { Control } from 'react-hook-form';

export interface ReviewWalletItem {
    label: string;
    value: string;
}

export interface SetupYourWalletFormValue {
    business_name: string;
    business_address: string;
    trade_license_number: string;
    gstin?: string | null;
    district: string;
    state: string;
    city: string;
    pincode: string;
    bank_account_number: string;
    bank_name: string;
    ifsc_code: string;
    bank_branch_name: string;
    bank_branch_city: string;
    bank_branch_address: string;
    bank_account_name: string;
}

interface BaseField {
    name: string;
    control: Control<SetupYourWalletFormValue>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    type?: string;
    Icon?: any;
    size?: number;
    keyboardType?: KeyboardTypeOptions;
    length?: number;
    required?: boolean;
    isDisabled?: boolean;
    isVeifyBtnShow?: boolean;
    isVerified?: boolean;
}
export type BusinessDetailsBuilderItem = BaseField;

export type WalletSetupRequestPayload = {
    userId: string;
    bankDetails: BankDetails;
    businessDetails: BusinessDetails;
    status?: string;
    walletSubmissionId?: string;
};

interface BankDetails {
    userId: string;
    accountHolderName: string;
    bankName: string;
    accountNumber: string;
    ifscCode: string;
    branchName: string;
    branchCity: string;
    branchAddress: string;
}

interface BusinessDetails {
    userId: string;
    businessName: string;
    businessAddress: string;
    businessType: string;
    businessRegistrationNumber: string;
    gstNumber?: string;
    state: string;
    pincode: string;
    district: string;
    city: string;
    latitude: number;
    longitude: number;
    isGstRegistered: boolean;
}

export type WalletSubmissionDocumentResponse = {
    walletSubmissionId: string;
    userId: string;
    walletId: string;
    s3Bucket: string;
    s3Key: string;
    originalFilename: string;
    mimeType: string;
    fileSizeBytes: number;
    sha256Checksum: string;
    uploadedAt: string; // ISO Date string
    documentType: string;
    documentId: string;
    rechargeRequestId: string;
};

/**Gst Verification */
export interface GstVerificationPayload {
    gstin: string;
}

export interface GstVerificationResponse {
    gstin: string;
    gstinStatus: string;
    message: string;
    status: string;
}

export type SetupWalletModalType = 'GST' | 'WALLET_PREVIEW' | null;
