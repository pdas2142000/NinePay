/*React Imports*/
import { useCallback, useRef } from 'react';
import { StatusBar } from 'react-native';

/*Local Import*/
import { useAnimatedHeader } from '../../../hooks/useAnimatedHeader';
import { colors } from '../../../theme';
import { useWalletStatus } from '../../../services/content/home-service/home.query';
import { useAuth } from '../../../context/auth-context/AuthContext';
import { usePullToRefresh } from '../../../hooks/usePullToRefresh';
import { WalletStatusType } from '../../../models/content-models/home-model/home.model';

/**Liabary */
import Animated from 'react-native-reanimated';
import { useFocusEffect } from '@react-navigation/native';

const useHomeViewModels = () => {
    const { extractUserData } = useAuth();

    const userId = extractUserData()?.['custom:user_id'] || '';

    const { scrollY, onScroll, headerAnimatedStyle } = useAnimatedHeader();
    const { data: walletStatusData, refetch: refreshWalletStatus } =
        useWalletStatus(userId);

    const { refreshing, onRefresh } = usePullToRefresh([refreshWalletStatus]);

    const scrollRef = useRef<Animated.ScrollView>(null);
    const WalletStatus: WalletStatusType | undefined =
        walletStatusData?.walletUserStatus;

    /**
     * Reset scroll when screen focused
     */
    useFocusEffect(
        useCallback(() => {
            scrollRef.current?.scrollTo({
                y: 0,
                animated: false,
            });
            scrollY.value = 0;
            StatusBar.setBarStyle('light-content');
            StatusBar.setBackgroundColor(colors.np_primary_dark);
            return () => {};
        }, [scrollY]),
    );

    /**
     * Return
     */
    return {
        scrollY,
        onScroll,
        headerAnimatedStyle,
        scrollRef,
        WalletStatus,
        onRefresh,
        refreshing,
    };
};

export default useHomeViewModels;
