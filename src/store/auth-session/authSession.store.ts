import { create } from 'zustand';
import { jwtDecode } from 'jwt-decode';
import { configureApiAuthLifecycle, setApiToken } from '@core/network/api';
import { DecodedUser, LoginPayload } from './authSession.type';
import {
    GetAuthUser,
    RemoveAuthUser,
    SetAuthUser,
} from '@core/storage/auth.storage';
import { useWalletStore } from '@store/wallet/wallet.store';

type AuthSessionState = {
    token: string | null;
    user: unknown;
    isLoading: boolean;
    restoreSession: () => Promise<void>;
    login: (data: LoginPayload) => Promise<void>;
    logout: () => Promise<void>;
    extractUserData: () => DecodedUser | null;
};

/**
 * Stores the persisted application session and exposes the session lifecycle.
 * restoreSession is called once from App, so navigation no longer depends on a
 * React Context provider being mounted above it.
 */
export const useAuthSessionStore = create<AuthSessionState>((set, get) => ({
    token: null,
    user: null,
    isLoading: true,

    /** Restores the previously saved token and user when the app starts. */
    restoreSession: async () => {
        try {
            const data = await GetAuthUser();

            if (data) {
                setApiToken(data.token);
                set({ token: data.token, user: data.user });
            }
        } finally {
            set({ isLoading: false });
        }
    },

    /** Saves a successful login in memory and in encrypted local storage. */
    login: async ({ token, user }) => {
        setApiToken(token);
        set({ token, user });
        await SetAuthUser(token, user);
    },

    /** Clears the in-memory and persisted authenticated session. */
    logout: async () => {
        setApiToken(null);
        set({ token: null, user: null });
        useWalletStore.getState().clearWalletDetails();
        await RemoveAuthUser();
    },

    /** Decodes the current ID token into the identity fields used by the app. */
    extractUserData: () => {
        const user = get().user as { idToken?: string } | null;

        if (!user?.idToken) {
            return null;
        }

        try {
            return jwtDecode<DecodedUser>(user.idToken);
        } catch {
            return null;
        }
    },
}));

configureApiAuthLifecycle({
    onTokensRefreshed: (token, user) => {
        useAuthSessionStore.setState({ token, user });
    },
    onSessionExpired: () => {
        useAuthSessionStore.setState({ token: null, user: null });
        useWalletStore.getState().clearWalletDetails();
    },
});
