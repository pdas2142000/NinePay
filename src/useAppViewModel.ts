import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { askNotificationPermission } from '@core/media/notification.service';
import messaging from '@react-native-firebase/messaging';
import { showNotification } from '@utils/notification';

export const useAppViewModel = () => {
    const [isConnected, setIsConnected] = useState<boolean | null>(true);

    // 1. Network Check Logic
    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener((state) => {
            setIsConnected(state.isConnected);
        });
        return () => unsubscribe();
    }, []);

    // 2. Notification Permission Logic
    useEffect(() => {
        askNotificationPermission();
    }, []);

    // 3. Foreground Notification Listener Logic
    useEffect(() => {
        const unsubscribe = messaging().onMessage(async (remoteMessage) => {
            await showNotification(
                remoteMessage.notification?.title,
                remoteMessage.notification?.body,
            );
        });
        return unsubscribe;
    }, []);

    // Expose only what the View needs to know
    return {
        isConnected,
    };
};
