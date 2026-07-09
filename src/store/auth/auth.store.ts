import { create } from 'zustand';
import { AuthState, VerificationField } from './auth.type';

const initialFormData = {
    role: null,
    phone: null,
    email: null,
    aadhaar: null,
    pan: null,
};

export const useAuthStore = create<AuthState>((set) => ({
    step: 'SET_ROLE',

    header: 'Registration',
    subHeader:
        'Please select the role that best describes you to continue with the registration process.',
    formData: initialFormData,

    setRegistrationStep: () =>
        set({
            step: 'SET_ROLE',
            header: 'Registration',
            subHeader:
                'Please select the role that best describes you to continue with the registration process.',
            formData: initialFormData,
        }),

    setVerificationStep: (key: VerificationField, value: any) =>
        set((state: AuthState) => ({
            step: 'VERIFY',
            header: 'Verify Account',
            subHeader: `Enter the verification details for your ${key}.`,
            formData: {
                ...state.formData,
                [key]: value,
            },
        })),
}));
