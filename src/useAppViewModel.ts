import { useCallback, useEffect, useRef, useState } from 'react';
import NetInfo, {
    NetInfoCellularGeneration,
    NetInfoState,
} from '@react-native-community/netinfo';
import { askNotificationPermission } from '@core/media/notification.service';
import messaging from '@react-native-firebase/messaging';
import { showNotification } from '@utils/notification';
import { useInvalidateQueries } from '@hooks';
import { homeKeys } from '@features/retailer/tab-screen/home-screen/api/home.key';
import { useAuth } from '@store/auth-session/authSession.selector';

export const useAppViewModel = () => {
    const [isConnected, setIsConnected] = useState<boolean | null>(true);
    const [isNetworkModalVisible, setIsNetworkModalVisible] = useState(false);
    const [connectionLabel, setConnectionLabel] = useState('Weak connection');
    const [isCheckingNetwork, setIsCheckingNetwork] = useState(false);

    const wasPoorConnection = useRef(false);
    const { invalidate } = useInvalidateQueries();
    const { userId } = useAuth();

    const updateNetworkState = useCallback((state: NetInfoState) => {
        setIsConnected(state.isConnected);

        let isPoorConnection = state.isInternetReachable === false;
        let nextConnectionLabel = 'Internet unavailable';

        if (state.type === 'cellular') {
            const generation = state.details.cellularGeneration;
            isPoorConnection =
                isPoorConnection ||
                generation === NetInfoCellularGeneration['2g'];
            nextConnectionLabel = generation
                ? `${generation.toUpperCase()} mobile data`
                : 'Mobile data';
        } else if (state.type === 'wifi') {
            const strength = state.details.strength;
            isPoorConnection =
                isPoorConnection || (strength !== null && strength <= 30);
            nextConnectionLabel =
                strength === null ? 'Wi-Fi' : `Wi-Fi · ${strength}% signal`;
        }

        if (
            isPoorConnection &&
            state.isConnected &&
            !wasPoorConnection.current
        ) {
            setConnectionLabel(nextConnectionLabel);
            setIsNetworkModalVisible(true);
        }

        if (!isPoorConnection) {
            setIsNetworkModalVisible(false);
        }

        wasPoorConnection.current = Boolean(
            isPoorConnection && state.isConnected,
        );
    }, []);

    // 1. Network Check Logic
    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(updateNetworkState);
        return () => unsubscribe();
    }, [updateNetworkState]);

    const checkConnectionAgain = async () => {
        setIsCheckingNetwork(true);
        try {
            const state = await NetInfo.refresh();
            updateNetworkState(state);
        } finally {
            setIsCheckingNetwork(false);
        }
    };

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
            await Promise.all([
                invalidate(homeKeys.walletStatus(userId)),
                invalidate(['maintenance-settings', 'onboard']),
                invalidate(['maintenance-settings', 'wallet']),
            ]);
        });
        return unsubscribe;
    }, [invalidate, userId]);

    // Expose only what the View needs to know
    return {
        isConnected,
        isNetworkModalVisible,
        setIsNetworkModalVisible,
        connectionLabel,
        isCheckingNetwork,
        checkConnectionAgain,
    };
};
