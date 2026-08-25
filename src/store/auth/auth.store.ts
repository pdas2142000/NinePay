import { create } from 'zustand';
import { AuthState, VerificationField } from './auth.type';
import { formatText } from '@utils';

const initialFormData = {
    role: null,
    phone: null,
    email: null,
    aadhaar_number: null,
    pan_number: null,
    bank_account: null,
    gst: null,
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
            subHeader: `Enter the verification details for your ${formatText(
                key,
            )}.`,
            formData: {
                ...state.formData,
                [key]: value,
            },
        })),

    setBankAccount: (bankAccount) =>
        set((state) => ({
            formData: {
                ...state.formData,
                bank_account: bankAccount,
            },
        })),

    setGst: (gst) =>
        set((state) => ({
            formData: {
                ...state.formData,
                gst,
            },
        })),

    clearFormData: () =>
        set((state) => ({
            ...state,
            formData: initialFormData,
        })),
}));