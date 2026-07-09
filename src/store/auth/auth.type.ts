export type RegistrationStep = 'SET_ROLE' | 'VERIFY';
export type VerificationField = 'role' | 'phone' | 'email' | 'aadhaar' | 'pan';

// Define the shape of your form data
export interface RegistrationFormData {
    role: string | null;
    phone: any | null;
    email: any | null;
    aadhaar: any | null;
    pan: any | null;
}

export interface AuthState {
    step: RegistrationStep;
    header: string;
    subHeader: string;
    formData: RegistrationFormData;

    setRegistrationStep: () => void;
    setVerificationStep: (key: VerificationField, value: any) => void;
}
