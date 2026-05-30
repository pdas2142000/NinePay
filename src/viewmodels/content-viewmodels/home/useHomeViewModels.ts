/*React Imports*/
import { useCallback, useRef } from 'react';
import { StatusBar } from 'react-native';

/*Local Import*/
import { useAnimatedHeader } from '../../../hooks/useAnimatedHeader';
import { colors } from '../../../theme';

/**Liabary */
import Animated, { useAnimatedReaction } from 'react-native-reanimated';
import { useFocusEffect } from '@react-navigation/native';
import { runOnJS } from 'react-native-worklets';
import { WalletStatusType } from '../../../models/content-models/home-model/home.model';
import { useWalletStatus } from '../../../services/content/home-service/home.query';
import { useAuth } from '../../../context/auth-context/AuthContext';
import { usePullToRefresh } from '../../../hooks/usePullToRefresh';

const useHomeViewModels = () => {
    const { extractUserData } = useAuth();

    const userId = extractUserData()?.['custom:user_id'] || '';

    const { scrollY, onScroll, headerAnimatedStyle } = useAnimatedHeader();
    const { data: walletStatus, refetch: refreshWalletStatus } =
        useWalletStatus(userId);
    console.log('object', walletStatus);

    const { refreshing, onRefresh } = usePullToRefresh([refreshWalletStatus]);

    const scrollRef = useRef<Animated.ScrollView>(null);
    const WalletStatus: WalletStatusType = 'APPROVED';

    /**
     * Update StatusBar
     */
    const updateStatusBar = useCallback((isDark: boolean) => {
        StatusBar.setBarStyle(isDark ? 'dark-content' : 'light-content', true);

        StatusBar.setBackgroundColor(
            isDark ? colors.np_white : colors.np_primary_dark,
            true,
        );
    }, []);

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
     * Animated status bar reaction
     */
    useAnimatedReaction(
        () => scrollY.value > 185,
        (isDark, prev) => {
            if (isDark !== prev) {
                runOnJS(updateStatusBar)(isDark);
            }
        },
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
