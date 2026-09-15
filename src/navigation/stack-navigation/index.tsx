/** React */
import React from 'react';
import { StatusBar } from 'react-native';

/** Screens */
import SplashScreen from '../../features/onboarding/splash-screen/view';
import MaintenanceScreen from '@features/onboarding/maintenance-screen/view';

/** Local Import */
import LockScreen from '@features/onboarding/lock-screen/view';
import { AuthStack, MainStack } from './stacks';
import useAppNavigationViewModel from './viewmodel/useAppNavigationViewModel';

/** Library */
import { SafeAreaView } from 'react-native-safe-area-context';

interface MaintenanceSettings {
    maintenanceTitle: string;
    maintenanceMessage: string;
}

/** Main Export */
const AppNavigation: React.FC<{
    maintenanceSettings: MaintenanceSettings | null;
}> = ({ maintenanceSettings }) => {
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

    if (maintenanceSettings) {
        return (
            <MaintenanceScreen
                title={maintenanceSettings.maintenanceTitle}
                message={maintenanceSettings.maintenanceMessage}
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
