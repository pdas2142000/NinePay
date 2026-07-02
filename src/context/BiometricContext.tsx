import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from 'react';

import { AppState, AppStateStatus } from 'react-native';
import ReactNativeBiometrics from 'react-native-biometrics';
import * as Keychain from 'react-native-keychain';

interface BiometricContextType {
    isUnlocked: boolean;
    isBiometricEnabled: boolean;
    authenticate: () => Promise<void>;
    lockApp: () => void;
    toggleBiometricLock: () => void;
    isBiometricLoading: boolean;
    isAuthenticating: boolean;
    setSkipAppLock: (value: boolean) => void;
}

const BIOMETRIC_KEY = 'biometric_enabled';

const BiometricContext = createContext({} as BiometricContextType);

const rnBiometrics = new ReactNativeBiometrics({
    allowDeviceCredentials: true, // PIN fallback
});

export const BiometricProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);
    const [isUnlocked, setIsUnlocked] = useState(true);
    const [isBiometricLoading, setIsBiometricLoading] = useState(true);
    const [isAuthenticating, setIsAuthenticating] = useState(false);
    const [skipAppLock, setSkipAppLock] = useState(false);

    const saveBiometricStatus = async (enabled: boolean) => {
        await Keychain.setGenericPassword(
            BIOMETRIC_KEY,
            JSON.stringify({ enabled }),
            {
                service: BIOMETRIC_KEY,
            },
        );
    };

    const loadBiometricStatus = useCallback(async () => {
        try {
            const credentials = await Keychain.getGenericPassword({
                service: BIOMETRIC_KEY,
            });

            if (credentials) {
                const { enabled } = JSON.parse(credentials.password);

                setIsBiometricEnabled(enabled);
                setIsUnlocked(!enabled);
            }
        } catch (error) {
            console.log('loadBiometricStatus:', error);
        } finally {
            setIsBiometricLoading(false);
        }
    }, []);

    const authenticate = useCallback(async () => {
        if (!isBiometricEnabled) {
            setIsUnlocked(true);
            return;
        }
        setIsAuthenticating(true);
        try {
            const { available } = await rnBiometrics.isSensorAvailable();
            if (!available) {
                setIsUnlocked(true);
                return;
            }
            const { success } = await rnBiometrics.simplePrompt({
                promptMessage: 'Unlock to use NinePay',
                cancelButtonText: 'Cancel',
            });
            if (success) {
                setIsUnlocked(true);
            }
        } catch (error) {
            console.log('authenticate:', error);
            setIsUnlocked(false);
        } finally {
            setIsAuthenticating(false);
        }
    }, [isBiometricEnabled]);

    const lockApp = useCallback(() => {
        if (isBiometricEnabled) {
            setIsUnlocked(false);
        }
    }, [isBiometricEnabled]);

    const toggleBiometricLock = useCallback(async () => {
        const nextValue = !isBiometricEnabled;

        await saveBiometricStatus(nextValue);

        setIsBiometricEnabled(nextValue);
        setIsUnlocked(!nextValue);
    }, [isBiometricEnabled]);

    useEffect(() => {
        loadBiometricStatus();
    }, [loadBiometricStatus]);

    useEffect(() => {
        const subscription = AppState.addEventListener(
            'change',
            (state: AppStateStatus) => {
                console.log('AppState:', state, 'skipAppLock:', skipAppLock);

                if (state === 'background' && !skipAppLock) {
                    lockApp();
                }
            },
        );

        return () => subscription.remove();
    }, [lockApp, skipAppLock]);

    return (
        <BiometricContext.Provider
            value={{
                isUnlocked,
                isBiometricEnabled,
                isBiometricLoading,
                authenticate,
                lockApp,
                toggleBiometricLock,
                isAuthenticating,
                setSkipAppLock,
            }}
        >
            {children}
        </BiometricContext.Provider>
    );
};

export const useBiometric = () => useContext(BiometricContext);
