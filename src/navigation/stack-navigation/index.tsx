/** React */
import React from 'react';

/** Screens */
import SplashScreen from '../../features/onboarding/splash-screen/view';

/** Local Import */
import LockScreen from '@features/onboarding/lock-screen/view';
import { AuthStack, MainStack } from './StackNavigation';
import { useBiometric } from '@store/biometric/biometric.selector';
import { useAuthSessionStore } from '@store/auth-session/authSession.store';

/** Liabary*/
import { SafeAreaView } from 'react-native-safe-area-context';

/** Main Export */
const AppNavigation: React.FC = () => {
    const token = useAuthSessionStore((state) => state.token);
    const isLoading = useAuthSessionStore((state) => state.isLoading);
    const { isUnlocked, isBiometricEnabled, isBiometricLoading } = useBiometric();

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
