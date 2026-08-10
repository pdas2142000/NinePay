import { create } from 'zustand';

export type AuthOtpData = {
    username: string;
    password: string;
    sessionId: string;
    phoneNumber: string;
    resendTime: number;
};

type AuthOtpState = {
    authData: AuthOtpData;
    setAuthData: (
        data: AuthOtpData | ((current: AuthOtpData) => AuthOtpData),
    ) => void;
    clearAuthData: () => void;
};

const initialAuthData: AuthOtpData = {
    username: '',
    password: '',
    sessionId: '',
    phoneNumber: '',
    resendTime: 0,
};

/** Holds the temporary login challenge session used between login and OTP verification. */
export const useAuthOtpStore = create<AuthOtpState>((set) => ({
    authData: initialAuthData,

    /** Replaces or derives the temporary OTP session without React Context. */
    setAuthData: (data) =>
        set((state) => ({
            authData: typeof data === 'function' ? data(state.authData) : data,
        })),

    /** Removes the temporary challenge session after login completes or is cancelled. */
    clearAuthData: () => set({ authData: initialAuthData }),
}));
