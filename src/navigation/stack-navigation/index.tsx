/** React */
import React from 'react';

/** Screens */
import SplashScreen from '../../views/onboarding/splash-screen/view';

/** Local Import */
import LockScreen from '@screens/onboarding/lock-screen/view';
import { AuthStack, MainStack } from './StackNavigation';
import { useBiometric } from '@store/biometric/biometric.selector';
import { useAuth } from '@store/auth-session/authSession.selector';

/** Liabary*/
import { SafeAreaView } from 'react-native-safe-area-context';

/** Main Export */
const AppNavigation: React.FC = () => {

    const { token, isLoading } = useAuth();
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
