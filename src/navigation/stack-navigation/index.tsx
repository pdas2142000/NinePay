/** React */
import React from 'react';

/** Screens */
import SplashScreen from '../../views/onboarding/splash-screen';

/** Liabary*/
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthStack, MainStack } from './StackNavigation';
import { useAuth } from '../../context/auth-context/AuthContext';

const AppNavigation: React.FC = () => {
    const { token, isLoading } = useAuth();

    if (isLoading) {
        return <SplashScreen />;
    } else {
        return (
            <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
                {!token ? (
                    <MainStack key="main-stack" />
                ) : (
                    <AuthStack key="auth-stack" />
                )}
            </SafeAreaView>
        );
    }
};

export default AppNavigation;
