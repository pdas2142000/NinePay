/**
 * Profile details props
 */
export interface ProfileDetailsProps {
    nextStep: () => void;
    setStep: (step: number) => void;
}

/**
 * Profile details form values
 */
export interface ProfileDetailsFormValues {
    fullname: string;
    confirm_fullname: string;
    email: string;
    confirm_email: string;
    phone: string;
    district: string;
    state: string;
    role: string;
    pincode: string;
    full_address: string;
    pan_number: string;
    aadhaar_number: string;
    gstin?: any;
}

export type UserProfileResponse = {
    userId: string;
    displayId: string;
    role: string;
    onboardedBy: string;
    fullName: string;
    email: string;
    phone: string;
    panNumber: string;
    gstin: string;
    state: string;
    city: string;
    pincode: string;
    kycStatus: string;
    activePackageId: string;
    createdAt: string;
    updatedAt: string;
    registrationStatus: string;
    declarationAccepted: boolean;
    fullAddress: string;
    aadharNumber: string;
    kycId: string;
    active: boolean;
};

