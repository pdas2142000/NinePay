import { useShallow } from 'zustand/shallow';
import { useBiometricStore } from './biometric.store';

/** Selects biometric state and actions used by lock, profile, and upload flows. */
export const useBiometric = () =>
    useBiometricStore(useShallow((state) => ({
        isUnlocked: state.isUnlocked,
        isBiometricEnabled: state.isBiometricEnabled,
        isBiometricLoading: state.isBiometricLoading,
        isAuthenticating: state.isAuthenticating,
        authenticate: state.authenticate,
        lockApp: state.lockApp,
        toggleBiometricLock: state.toggleBiometricLock,
        setSkipAppLock: state.setSkipAppLock,
    })));
