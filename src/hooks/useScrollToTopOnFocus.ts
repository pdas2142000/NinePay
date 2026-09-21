import { RefObject, useCallback, useEffect } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Animated from 'react-native-reanimated';

export const useScrollToTopOnFocus = (
    scrollRef: RefObject<Animated.ScrollView | null>,
    animated: boolean = false,
    dependency?: unknown,
) => {
    const scrollToTop = useCallback(() => {
        scrollRef.current?.scrollTo({
            y: 0,
            animated,
        });
    }, [scrollRef, animated]);

    useFocusEffect(
        useCallback(() => {
            scrollToTop();
        }, [scrollToTop]),
    );

    useEffect(() => {
        scrollToTop();
    }, [scrollToTop, dependency]);
};
