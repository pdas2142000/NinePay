/** React */
import React from 'react';
import { StatusBar } from 'react-native';

/** Screens */
import SplashScreen from '../../features/onboarding/splash-screen/view';

/** Local Import */
import LockScreen from '@features/onboarding/lock-screen/view';
import { AuthStack, MainStack } from './stacks';
import useAppNavigationViewModel from './viewmodel/useAppNavigationViewModel';

/** Library */
import { SafeAreaView } from 'react-native-safe-area-context';

/** Main Export */
const AppNavigation: React.FC = () => {
    const {
        handleSplashContentReady,
        isAuthenticated,
        shouldShowLockScreen,
        shouldShowSplash,
    } = useAppNavigationViewModel();

    if (shouldShowSplash) {
        return (
            <SplashScreen
                isAuthenticated={isAuthenticated}
                onContentReady={handleSplashContentReady}
            />
        );
    }

    return (
        <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
            <StatusBar
                translucent
                backgroundColor="transparent"
                barStyle="dark-content"
            />
            {!isAuthenticated ? (
                <AuthStack />
            ) : shouldShowLockScreen ? (
                <LockScreen />
            ) : (
                <MainStack />
            )}
        </SafeAreaView>
    );
};

export default AppNavigation;
