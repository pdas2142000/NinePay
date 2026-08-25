export type RegistrationStep = 'SET_ROLE' | 'VERIFY';
export type VerificationField =
    | 'role'
    | 'phone'
    | 'email'
    | 'aadhaar_number'
    | 'pan_number'
    | 'bank_account';

// Define the shape of your form data
export interface RegistrationFormData {
    role: string | null;
    phone: mobileResponse | null;
    email: emailResponse | null;
    aadhaar_number: AadhaarVerificationResponse | null;
    pan_number: PanVerificationResponse | null;
    bank_account: VerifiedBankAccount | null;
    gst: VerifiedGst | null;
}

export interface VerifiedBankAccount {
    accountHolderName: string;
    beneficiaryAccountNumber: string;
    beneficiaryIfscCode: string;
    transactionId: string;
    referenceId: string;
    status: string;
    message: string;
    bank_name: string;
}

export interface VerifiedGst {
    gstin: string;
    gstinStatus: string;
    status: string;
    message: string;
}

export interface AuthState {
    step: RegistrationStep;
    header: string;
    subHeader: string;
    formData: RegistrationFormData;

    setRegistrationStep: () => void;
    setVerificationStep: (key: VerificationField, value: any) => void;
    setBankAccount: (bankAccount: VerifiedBankAccount) => void;
    setGst: (gst: VerifiedGst | null) => void;
    clearFormData: () => void;
}

export interface mobileResponse {
    isPhoneVerified: boolean;
    status: string;
    phoneNumber: string;
}

export interface emailResponse {
    status: string;
    isEmailVerified: boolean;
    email: string;
}

export interface AadhaarVerificationResponse {
    status: boolean;
    statusCode: number;
    message: string;
    adhaarNumber: string;
    data: AadhaarVerificationData;
}

export interface AadhaarVerificationData {
    ref_id: number;
    status: string;
    care_of: string;
    address: string;
    dob: string;
    gender: string;
    name: string;
    split_address: SplitAddress;
    year_of_birth: number;
    mobile_hash: string;
    photo_link: string;
    share_code: number;
    xml_file: string;
}

export interface SplitAddress {
    country: string;
    dist: string;
    house: string;
    landmark: string;
    pincode: number;
    po: string;
    state: string;
    street: string;
    subdist: string;
    vtc: string;
}

export interface PanVerificationResponse {
    status: boolean;
    statusCode: number;
    message: string;
    verificationStatus: string;
    data: PanVerificationData;
    panNumber: string;
}

export interface PanVerificationData {
    aadhaarSeedingStatus: string;
    aadhaarSeedingStatusDesc: string;
    lastUpdatedAt: string | null;
    message: string;
    namePanCard: string;
    pan: string;
    panStatus: string;
    registeredName: string;
    type: string;
    valid: boolean;
}