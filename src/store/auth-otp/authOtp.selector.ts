import { useShallow } from 'zustand/shallow';
import { useAuthOtpStore } from './authOtp.store';

/** Selects the temporary session required by login, password change, and OTP screens. */
export const useAuthOtp = () =>
    useAuthOtpStore(useShallow((state) => ({
        authData: state.authData,
        setAuthData: state.setAuthData,
        clearAuthData: state.clearAuthData,
    })));
