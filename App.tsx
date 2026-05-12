/**React Imports */
import React, { useEffect, useState } from 'react';

/** Liabary*/
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import NetInfo from '@react-native-community/netinfo';

/** Local Imports */
import { AuthProvider } from './src/context/auth-context/AuthContext';
import NetworkErrorScreen from './src/views/onboarding/network-error-screen';
import AppNavigation from './src/navigation/stack-navigation';
import { UserProfileProvider } from './src/context/user-profile-context/UserProfileContext';

/**
 * App Entry Point
 * @returns
 */
const App = () => {
    const [IsConnected, SetIsConnected] = useState<boolean | null>(true);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener((state) => {
            SetIsConnected(state.isConnected);
        });
        return () => {
            unsubscribe();
        };
    }, []);

    const queryClient = new QueryClient();
    return (
        <>
            <GestureHandlerRootView style={{ flex: 1 }}>
                <SafeAreaProvider>
                    <QueryClientProvider client={queryClient}>
                        {IsConnected ? (
                            <>
                                <NavigationContainer>
                                    <UserProfileProvider>
                                        <AuthProvider>
                                            <AppNavigation />
                                        </AuthProvider>
                                    </UserProfileProvider>
                                </NavigationContainer>
                                <Toaster
                                    {...{
                                        closeButton: true,
                                        duration: 1500,
                                    }}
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

export default App;
