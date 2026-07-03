/**React Imports */
import React from 'react';
import { LogBox, StatusBar, Text, View } from 'react-native';

/** Liabary*/
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

/** Local Imports */
import AppToast from '../src/components/common/app-toast/AppToast';
import { navigationRef } from '../src/navigation/navigationService';
import { linking } from '../src/navigation/linking';
import { colors } from '../src/theme';
import { initializeCrashlytics } from './utils/crashlytics';

/**Context */
import { ToastProvider } from '@context/toast-context/ToastContext';
import { AuthProvider } from '@context/auth-context/AuthContext';
import { AuthOtpProvider } from '@context/auth-otp-context/AuthOtpContext';
import { WalletProvider } from '@context/wallet-context/WalletContext';
import { BiometricProvider } from '@context/BiometricContext';
import { UserProfileProvider } from '@context/user-profile-context/UserProfileContext';

/**
 * App Entry Point
 * @returns
 */
initializeCrashlytics();
const App = () => {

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
                                                    <View>
                                                        <Text>
                                                            Refactor progress
                                                        </Text>
                                                    </View>
                                                </WalletProvider>
                                            </AuthOtpProvider>
                                        </AuthProvider>
                                    </UserProfileProvider>
                                </NavigationContainer>
                            </BiometricProvider>
                            <AppToast />
                        </ToastProvider>
                    </QueryClientProvider>
                </SafeAreaProvider>
            </GestureHandlerRootView>
        </>
    );
};

export default App;
