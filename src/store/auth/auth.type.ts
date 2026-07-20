export type RegistrationStep = 'SET_ROLE' | 'VERIFY';
export type VerificationField =
    | 'role'
    | 'phone'
    | 'email'
    | 'aadhaar_number'
    | 'pan_number';

// Define the shape of your form data
export interface RegistrationFormData {
    role: string | null;
    phone: any | null;
    email: any | null;
    aadhaar_number: any | null;
    pan_number: any | null;
}

export interface AuthState {
    step: RegistrationStep;
    header: string;
    subHeader: string;
    formData: RegistrationFormData;

    setRegistrationStep: () => void;
    setVerificationStep: (key: VerificationField, value: any) => void;
    clearFormData: () => void;
}
