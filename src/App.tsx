/**React Imports */
import React, { useEffect } from 'react';
import { LogBox } from 'react-native';

/** Liabary*/
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

/** Local Imports */
import NetworkErrorScreen from '../src/views/onboarding/network-error-screen/view';
import AppNavigation from '../src/navigation/stack-navigation';
import AppToast from '../src/components/common/app-toast/AppToast';
import { navigationRef } from '../src/navigation/navigationService';
import { linking } from '../src/navigation/linking';
import { useAppViewModel } from '@viewmodels/useAppViewModel';
import { initializeCrashlytics } from './utils/crashlytics';

/**Context */
import { useAuthSessionStore } from '@store/auth-session/authSession.store';
import { useBiometricStore } from '@store/biometric/biometric.store';

/**
 * App Entry Point
 * @returns
 */
initializeCrashlytics();
const App = () => {
    const { isConnected } = useAppViewModel();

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

    const queryClient = new QueryClient();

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

export default App;
