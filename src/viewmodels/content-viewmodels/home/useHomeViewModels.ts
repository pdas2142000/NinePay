/*React Imports*/
import { useCallback, useEffect, useRef } from 'react';
import { StatusBar } from 'react-native';

/*Local Import*/
import { colors } from '../../../theme';
import { useWalletStatus } from '../../../services/content/home-service/home.query';
import { useAuth } from '../../../context/auth-context/AuthContext';
import { useAnimatedHeader } from '../../../hooks/useAnimatedHeader';
import { usePullToRefresh } from '../../../hooks/usePullToRefresh';

/**Liabary */
import Animated from 'react-native-reanimated';
import { useFocusEffect } from '@react-navigation/native';
import { useWallet } from '../../../context/wallet-context/WalletContext';
import combineLoading from '../../../utils/combineLoading';

const useHomeViewModels = () => {
    const { extractUserData } = useAuth();
    const { setWalletDetails } = useWallet();

    const userId = extractUserData()?.['custom:user_id'] || '';

    const { scrollY, onScroll, headerAnimatedStyle } = useAnimatedHeader();

    const {
        data: walletStatusData,
        refetch: refreshWalletStatus,
        isLoading: dashboardWalletLoading,
        isError: dashboardError,
    } = useWalletStatus(userId);

    const DashboardLoading = combineLoading(dashboardWalletLoading);

    const { refreshing, onRefresh } = usePullToRefresh([refreshWalletStatus]);

    const scrollRef = useRef<Animated.ScrollView>(null);

    useEffect(() => {
        if (walletStatusData) {
            setWalletDetails(walletStatusData);
        }
    }, [walletStatusData, setWalletDetails]);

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
        onRefresh,
        refreshing,
        DashboardLoading,
        isError: dashboardError,
    };
};

export default useHomeViewModels;
