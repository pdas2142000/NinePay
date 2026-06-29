/** React */
import React from 'react';

/** Screens */
import SplashScreen from '../../views/onboarding/splash-screen';

/** Liabary*/
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthStack, MainStack } from './StackNavigation';
import { useAuth } from '../../context/auth-context/AuthContext';
import { useBiometric } from '@context/BiometricContext';
import LockScreen from '@screens/onboarding/lock-screen';

const AppNavigation: React.FC = () => {
    const { token, isLoading } = useAuth();
    const { isUnlocked, isBiometricEnabled, isBiometricLoading } =
        useBiometric();

    const shouldShowLockScreen = !!token && isBiometricEnabled && !isUnlocked;

    if (isLoading || isBiometricLoading) {
        return <SplashScreen />;
    } else {
        return (
            <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
                {!token ? (
                    <AuthStack />
                ) : shouldShowLockScreen ? (
                    <LockScreen />
                ) : (
                    <MainStack />
                )}
            </SafeAreaView>
        );
    }
};

export default AppNavigation;
