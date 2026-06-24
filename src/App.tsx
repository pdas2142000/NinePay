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
import { askNotificationPermission } from '@services/media/notification.service';
import messaging from '@react-native-firebase/messaging'; // or your getMessaging import
import { notification } from './utils/notification';

/**
 * App Entry Point
 * @returns
 */
const App = () => {
    const [IsConnected, SetIsConnected] = useState<boolean | null>(true);
    console.log(DeviceInfo.getBundleId(), config?.API_URL);
    console.log('Registered:', messaging().isDeviceRegisteredForRemoteMessages);

    /**
     * Network Check
     */
    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener((state) => {
            SetIsConnected(state.isConnected);
        });
        return () => {
            unsubscribe();
        };
    }, []);

    /**
     * Ask notification permission
     */
    useEffect(() => {
        askNotificationPermission();
    }, []);

    /**
     * Listen for foreground notifications
     */
    useEffect(() => {
        // Listen for notifications when the app is open on screen
        const unsubscribe = messaging().onMessage(async (remoteMessage) => {
            console.log('Foreground notification received:', remoteMessage);

            // Manually trigger Notifee to display it
            await notification(
                remoteMessage.notification?.title,
                remoteMessage.notification?.body,
            );
        });

        return unsubscribe;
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
