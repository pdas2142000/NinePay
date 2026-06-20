/**React Imports */
import React, { useEffect, useState } from 'react';

/** Liabary*/
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import NetInfo from '@react-native-community/netinfo';
import DeviceInfo from 'react-native-device-info';

/** Local Imports */
import NetworkErrorScreen from '../src/views/onboarding/network-error-screen';
import AppNavigation from '../src/navigation/stack-navigation';
import { UserProfileProvider } from '../src/context/user-profile-context/UserProfileContext';
import AppToast from '../src/components/common/app-toast/AppToast';
import { navigationRef } from '../src/navigation/navigationService';

/**Context */
import { ToastProvider } from '../src/context/toast-context/ToastContext';
import { AuthProvider } from '../src/context/auth-context/AuthContext';
import { linking } from '../src/navigation/linking';
import { LogBox, StatusBar } from 'react-native';
import { colors } from '../src/theme';
import { AuthOtpProvider } from '../src/context/auth-otp-context/AuthOtpContext';
import { WalletProvider } from './context/wallet-context/WalletContext';
import { config } from './config/config';

/**
 * App Entry Point
 * @returns
 */
const App = () => {
    const [IsConnected, SetIsConnected] = useState<boolean | null>(true);
    console.log(DeviceInfo.getBundleId(), config?.API_URL);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener((state) => {
            SetIsConnected(state.isConnected);
        });
        return () => {
            unsubscribe();
        };
    }, []);

    const queryClient = new QueryClient();
    LogBox.ignoreAllLogs();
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
                        {IsConnected ? (
                            <>
                                <ToastProvider>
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
