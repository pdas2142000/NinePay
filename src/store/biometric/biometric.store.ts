import { AppState, AppStateStatus } from 'react-native';
import ReactNativeBiometrics from 'react-native-biometrics';
import * as Keychain from 'react-native-keychain';
import { create } from 'zustand';

const BIOMETRIC_KEY = 'biometric_enabled';
const rnBiometrics = new ReactNativeBiometrics({ allowDeviceCredentials: true });
let appStateSubscription: { remove: () => void } | undefined;

type BiometricState = {
    isUnlocked: boolean;
    isBiometricEnabled: boolean;
    isBiometricLoading: boolean;
    isAuthenticating: boolean;
    skipAppLock: boolean;
    initialize: () => Promise<void>;
    authenticate: () => Promise<void>;
    lockApp: () => void;
    toggleBiometricLock: () => Promise<void>;
    setSkipAppLock: (value: boolean) => void;
    startAppStateListener: () => void;
    stopAppStateListener: () => void;
};

/**
 * Stores biometric-lock state and owns its native lifecycle. App calls
 * initialize and starts the app-state listener once, replacing the old
 * provider-mounted effects.
 */
export const useBiometricStore = create<BiometricState>((set, get) => ({
    isUnlocked: true,
    isBiometricEnabled: false,
    isBiometricLoading: true,
    isAuthenticating: false,
    skipAppLock: false,

    /** Loads the biometric preference from Keychain during app startup. */
    initialize: async () => {
        try {
            const credentials = await Keychain.getGenericPassword({ service: BIOMETRIC_KEY });

            if (credentials) {
                const { enabled } = JSON.parse(credentials.password) as { enabled: boolean };
                set({ isBiometricEnabled: enabled, isUnlocked: !enabled });
            }
        } finally {
            set({ isBiometricLoading: false });
        }
    },

    /** Prompts for biometrics and unlocks the app only after a successful result. */
    authenticate: async () => {
        if (!get().isBiometricEnabled) {
            set({ isUnlocked: true });
            return;
        }

        set({ isAuthenticating: true });
        try {
            const { available } = await rnBiometrics.isSensorAvailable();
            if (!available) {
                set({ isUnlocked: true });
                return;
            }

            const { success } = await rnBiometrics.simplePrompt({
                promptMessage: 'Unlock to use NinePay', cancelButtonText: 'Cancel',
            });
            set({ isUnlocked: success });
        } catch {
            set({ isUnlocked: false });
        } finally {
            set({ isAuthenticating: false });
        }
    },

    /** Locks the app only when biometric protection is enabled. */
    lockApp: () => {
        if (get().isBiometricEnabled) {
            set({ isUnlocked: false });
        }
    },

    /** Persists the new biometric preference and synchronizes the lock state. */
    toggleBiometricLock: async () => {
        const enabled = !get().isBiometricEnabled;
        await Keychain.setGenericPassword(BIOMETRIC_KEY, JSON.stringify({ enabled }), {
            service: BIOMETRIC_KEY,
        });
        set({ isBiometricEnabled: enabled, isUnlocked: !enabled });
    },

    /** Temporarily prevents the background listener from locking the app. */
    setSkipAppLock: (skipAppLock) => set({ skipAppLock }),

    /** Starts one global listener that locks the app when it enters background. */
    startAppStateListener: () => {
        appStateSubscription?.remove();
        appStateSubscription = AppState.addEventListener('change', (state: AppStateStatus) => {
            if (state === 'background' && !get().skipAppLock) {
                get().lockApp();
            }
        });
    },

    /** Removes the global app-state listener during application cleanup. */
    stopAppStateListener: () => {
        appStateSubscription?.remove();
        appStateSubscription = undefined;
    },
}));
