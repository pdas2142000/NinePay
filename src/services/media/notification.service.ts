/**Liabary */
import {
    getMessaging,
    getToken,
    requestPermission,
    AuthorizationStatus,
} from '@react-native-firebase/messaging';

/**Services */
import { requestNotificationPermission } from './permission.service';

export const askNotificationPermission = async (): Promise<boolean> => {
    const permissionGranted = await requestNotificationPermission();

    if (!permissionGranted) {
        return false;
    }

    const messaging = getMessaging();

    const authStatus = await requestPermission(messaging);

    return (
        authStatus === AuthorizationStatus.AUTHORIZED ||
        authStatus === AuthorizationStatus.PROVISIONAL
    );
};

export const getFCMTokenOnly = async (): Promise<string | null> => {
    try {
        const messaging = getMessaging();
        return await getToken(messaging);
    } catch (error) {
        console.log('FCM Token Error =>', error);
        return null;
    }
};
