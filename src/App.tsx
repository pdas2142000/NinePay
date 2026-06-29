/**React Imports */
import React from 'react';

/** Liabary*/
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

/** Local Imports */
import NetworkErrorScreen from '../src/views/onboarding/network-error-screen';
import AppNavigation from '../src/navigation/stack-navigation';
import { UserProfileProvider } from '../src/context/user-profile-context/UserProfileContext';
import AppToast from '../src/components/common/app-toast/AppToast';
import { navigationRef } from '../src/navigation/navigationService';
import { linking } from '../src/navigation/linking';
import { colors } from '../src/theme';
import { useAppViewModel } from '@viewmodels/useAppViewModel';

/**Context */
import { ToastProvider } from '@context/toast-context/ToastContext';
import { AuthProvider } from '@context/auth-context/AuthContext';
import { AuthOtpProvider } from '@context/auth-otp-context/AuthOtpContext';
import { WalletProvider } from '@context/wallet-context/WalletContext';
import { LogBox, StatusBar } from 'react-native';
import { BiometricProvider } from '@context/BiometricContext';

/**
 * App Entry Point
 * @returns
 */
const App = () => {
    const { isConnected } = useAppViewModel();

    LogBox.ignoreAllLogs();

    const queryClient = new QueryClient();

    return (
        <>
            <GestureHandlerRootView style={{ flex: 1 }}>
                <SafeAreaProvider>
                    <StatusBar
                        barStyle="light-content"
                        backgroundColor={colors.np_primary_dark}
                        translucent={false}
                    />
                    <QueryClientProvider client={queryClient}>
                        {isConnected ? (
                            <>
                                <ToastProvider>
                                    <BiometricProvider>
                                        <NavigationContainer
                                            {...{
                                                ref: navigationRef,
                                                linking: linking,
                                            }}
                                        >
                                            <UserProfileProvider>
                                                <AuthProvider>
                                                    <AuthOtpProvider>
                                                        <WalletProvider>
                                                            <AppNavigation />
                                                        </WalletProvider>
                                                    </AuthOtpProvider>
                                                </AuthProvider>
                                            </UserProfileProvider>
                                        </NavigationContainer>
                                    </BiometricProvider>
                                    <AppToast />
                                </ToastProvider>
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
