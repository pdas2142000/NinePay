/** Library */
import messaging from '@react-native-firebase/messaging';

/** Services */
import { requestNotificationPermission } from './permission.service';

export const askNotificationPermission = async (): Promise<boolean> => {
    // 1. Check your custom OS-level runtime permission service first
    const permissionGranted = await requestNotificationPermission();

    if (!permissionGranted) {
        return false;
    }

    // 2. Request FCM registration token permissions properly
    const authStatus = await messaging().requestPermission();

    return (
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL
    );
};

export const getFCMTokenOnly = async (): Promise<string | null> => {
    try {
        // 3. Get token directly from the native messaging instance
        return await messaging().getToken();
    } catch (error) {
        console.log('FCM Token Error =>', error);
        return null;
    }
};
