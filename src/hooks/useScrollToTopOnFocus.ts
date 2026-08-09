import { RefObject, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Animated from 'react-native-reanimated';

export const useScrollToTopOnFocus = (
    scrollRef: RefObject<Animated.ScrollView | null>,
    animated: boolean = false,
) => {
    useFocusEffect(
        useCallback(() => {
            scrollRef.current?.scrollTo({
                y: 0,
                animated,
            });
        }, [animated, scrollRef]),
    );
};
