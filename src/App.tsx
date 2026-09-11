/**React Imports */
import React, { useEffect } from 'react';
import { LogBox, Platform } from 'react-native';

/** Library*/
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

/** Local Imports */
import NetworkErrorScreen from './features/onboarding/network-error-screen/view';
import UnsupportedAndroidScreen from './features/onboarding/unsupported-android-screen/view';
import AppNavigation from '../src/navigation/stack-navigation';
import AppToast from '@comp/app-toast';
import { navigationRef } from '@navigation/navigationService';
import { linking } from '../src/navigation/linking';
import { useAppViewModel } from './useAppViewModel';
import { initializeCrashlytics } from '@utils/crashlytics';

/**Context */
import { useAuthSessionStore } from '@store/auth-session/authSession.store';
import { useBiometricStore } from '@store/biometric/biometric.store';
import NetworkQualityModal from '@comp/network-quality-modal';
import WalletAccessModal from '@comp/wallet-access-modal';

/**
 * App Entry Point
 * @returns
 */
const MINIMUM_ANDROID_API_LEVEL = 29;

export const isUnsupportedPlatform = (
    os: string,
    version: number | string,
): boolean => os === 'android' && Number(version) < MINIMUM_ANDROID_API_LEVEL;

const SupportedApp = () => {
    const {
        isConnected,
        isNetworkModalVisible,
        setIsNetworkModalVisible,
        connectionLabel,
        isCheckingNetwork,
        checkConnectionAgain,
    } = useAppViewModel();
    const [queryClient] = React.useState(() => new QueryClient());

    useEffect(() => {
        initializeCrashlytics();
    }, []);

    /** Initializes persisted session and biometric state once without providers. */
    useEffect(() => {
        /** Prevent startup storage failures from blocking the initial app render. */
        useAuthSessionStore
            .getState()
            .restoreSession()
            .catch(() => undefined);
        useBiometricStore
            .getState()
            .initialize()
            .catch(() => undefined);
        useBiometricStore.getState().startAppStateListener();

        return () => useBiometricStore.getState().stopAppStateListener();
    }, []);

    LogBox.ignoreAllLogs();

    return (
        <>
            <GestureHandlerRootView style={{ flex: 1 }}>
                <SafeAreaProvider>
                    <QueryClientProvider client={queryClient}>
                        {isConnected ? (
                            <>
                                <NavigationContainer
                                    {...{
                                        ref: navigationRef,
                                        linking: linking,
                                    }}
                                >
                                    <AppNavigation />
                                </NavigationContainer>
                                <AppToast />
                                <WalletAccessModal />
                                <NetworkQualityModal
                                    visible={isNetworkModalVisible}
                                    connectionLabel={connectionLabel}
                                    isChecking={isCheckingNetwork}
                                    onCheckConnection={checkConnectionAgain}
                                    onClose={() =>
                                        setIsNetworkModalVisible(false)
                                    }
                                />
                            </>
                        ) : (
                            <NetworkErrorScreen />
                        )}
                    </QueryClientProvider>
                </SafeAreaProvider>
            </GestureHandlerRootView>
        </>
    );
};

const App = () => {
    const isUnsupportedAndroid = isUnsupportedPlatform(
        Platform.OS,
        Platform.Version,
    );

    if (isUnsupportedAndroid) {
        return <UnsupportedAndroidScreen />;
    }

    return <SupportedApp />;
};

export default App;
