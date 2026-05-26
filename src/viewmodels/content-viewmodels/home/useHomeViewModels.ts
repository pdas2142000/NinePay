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

type WalletStatusType =
    | 'PENDING'
    | 'DOCUMENT_SUBMITED'
    | 'UNDER_REVIEW'
    | 'APPROVED';

const useHomeViewModels = () => {
    const { scrollY, onScroll, headerAnimatedStyle } = useAnimatedHeader();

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
    };
};

export default useHomeViewModels;
