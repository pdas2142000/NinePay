/** React */
import React, { useEffect, useState } from 'react';
import { StatusBar } from 'react-native';

/** Screens */
import SplashScreen from '../../features/onboarding/splash-screen/view';

/** Local Import */
import LockScreen from '@features/onboarding/lock-screen/view';
import { AuthStack, MainStack } from './stacks';
import { useBiometric } from '@store/biometric/biometric.selector';
import { useAuthSessionStore } from '@store/auth-session/authSession.store';

/** Library */
import { SafeAreaView } from 'react-native-safe-area-context';

/** Main Export */
const MINIMUM_SPLASH_DURATION_MS = 1000;

const AppNavigation: React.FC = () => {
    const [isMinimumSplashTimeElapsed, setIsMinimumSplashTimeElapsed] =
        useState(false);
    const token = useAuthSessionStore((state) => state.token);
    const isLoading = useAuthSessionStore((state) => state.isLoading);
    const { isUnlocked, isBiometricEnabled, isBiometricLoading } =
        useBiometric();

    const shouldShowLockScreen = !!token && isBiometricEnabled && !isUnlocked;

    useEffect(() => {
        const timer = setTimeout(
            () => setIsMinimumSplashTimeElapsed(true),
            MINIMUM_SPLASH_DURATION_MS,
        );

        return () => clearTimeout(timer);
    }, []);

    if (isLoading || isBiometricLoading || !isMinimumSplashTimeElapsed) {
        return <SplashScreen />;
    } else {
        return (
            <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
                <StatusBar
                    translucent
                    backgroundColor="transparent"
                    barStyle="dark-content"
                />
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
