import { useAuthStore } from './auth.store';
import { useShallow } from 'zustand/shallow';

export const useAuthScreen = () =>
    useAuthStore(
        useShallow((state) => ({
            step: state.step,
            header: state.header,
            subHeader: state.subHeader,
            formData: state.formData,
        })),
    );

export const useAuthActions = () =>
    useAuthStore(
        useShallow((state) => ({
            setRegistrationStep: state.setRegistrationStep,
            setVerificationStep: state.setVerificationStep,
            setGst: state.setGst,
            clearFormData: state.clearFormData,
        })),
    );