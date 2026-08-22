/**React Imports */
import { useCallback, useEffect, useRef } from 'react';
import { StatusBar } from 'react-native';

/**Local Import */
import { combineLoading } from '@utils';
import { useHomeBanner, useWalletStatus } from '../api/home.query';
import { useServiceCatalog } from '@features/retailer/shared/api/retailerShared.query';

/**Hooks */
import { useAnimatedHeader, usePullToRefresh } from '@hooks';

/**Library */
import Animated, { useAnimatedReaction } from 'react-native-reanimated';
import { runOnJS } from 'react-native-worklets';
import { useFocusEffect } from '@react-navigation/native';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';
import { useWallet } from '@store/wallet/wallet.selector';

const useHomeViewModel = () => {
    const { userId } = useAuth();
    const { setWalletDetails } = useWallet();

    const { scrollY, onScroll, headerAnimatedStyle } = useAnimatedHeader();

    const updateHomeStatusBarStyle = useCallback((isHeaderVisible: boolean) => {
        StatusBar.setBarStyle(
            isHeaderVisible ? 'dark-content' : 'light-content',
            true,
        );
    }, []);

    useAnimatedReaction(
        () => scrollY.value >= 88,
        (isHeaderVisible, wasHeaderVisible) => {
            if (isHeaderVisible !== wasHeaderVisible) {
                runOnJS(updateHomeStatusBarStyle)(isHeaderVisible);
            }
        },
        [updateHomeStatusBarStyle],
    );

    const {
        data: walletStatusData,
        refetch: refreshWalletStatus,
        isLoading: dashboardWalletLoading,
    } = useWalletStatus(userId); 

    const { data: homeBannerData, refetch: homeBannerRefetch } =
        useHomeBanner();

    const {
        data: serviceCatalogData,
        refetch: serviceCatalogRefetch,
        isLoading: serviceCatalogLoading,
        isError: serviceCatalogError,
    } = useServiceCatalog(userId); 

    const isHomeLoading = combineLoading(
        dashboardWalletLoading,
        serviceCatalogLoading,
    );

    const { refreshing, onRefresh } = usePullToRefresh([
        refreshWalletStatus,
        homeBannerRefetch,
        serviceCatalogRefetch,
    ]);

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
            StatusBar.setBackgroundColor('transparent');
            StatusBar.setTranslucent(true);
            return () => {
                StatusBar.setBarStyle('dark-content');
                StatusBar.setBackgroundColor('transparent');
            };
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
        isHomeLoading,
        homeBannerData,
        serviceCatalogData,
        serviceCatalogError,
    };
};

export default useHomeViewModel;
