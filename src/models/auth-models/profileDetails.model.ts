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
    email: string;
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

