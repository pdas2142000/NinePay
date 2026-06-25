import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { askNotificationPermission } from '@services/media/notification.service';
import messaging from '@react-native-firebase/messaging';
import { notification } from '../utils/notification';
import { LogBox } from 'react-native';
import { QueryClient } from '@tanstack/react-query';
import DeviceInfo from 'react-native-device-info';
import { config } from '../config/config';

export const useAppViewModel = () => {
    const [isConnected, setIsConnected] = useState<boolean | null>(true);

    console.log(DeviceInfo.getBundleId(), config?.API_URL);
    console.log('Registered:', messaging().isDeviceRegisteredForRemoteMessages);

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
            console.log('A new FCM message arrived!', remoteMessage);
            await notification(
                remoteMessage.notification?.title,
                remoteMessage.notification?.body,
            );
        });
        return unsubscribe;
    }, []);

    LogBox.ignoreAllLogs();

    const queryClient = new QueryClient();

    // Expose only what the View needs to know
    return {
        isConnected,
        queryClient,
    };
};
