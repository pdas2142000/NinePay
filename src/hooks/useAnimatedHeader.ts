import { useState } from 'react';
import { runOnJS } from 'react-native-worklets';
import {
    useAnimatedScrollHandler,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

type UseAnimatedHeaderProps = {
    threshold?: number;
    duration?: number;
    initialTranslateY?: number;
};

export const useAnimatedHeader = ({
    threshold = 50,
    duration = 250,
    initialTranslateY = -20,
}: UseAnimatedHeaderProps = {}) => {
    const [scrollValue, setScrollValue] = useState<number>(0);

    const showHeader = useSharedValue(0);
    const translateY = useSharedValue(initialTranslateY);

    const handleScrollPosition = (y: number) => {
        setScrollValue(y);
    };

    const onScroll = useAnimatedScrollHandler({
        onScroll: (event) => {
            const currentY = event.contentOffset.y;

            runOnJS(handleScrollPosition)(currentY);

            const shouldShowHeader = currentY > threshold;

            showHeader.value = withTiming(shouldShowHeader ? 1 : 0, {
                duration,
            });

            translateY.value = withTiming(
                shouldShowHeader ? 0 : initialTranslateY,
                { duration },
            );
        },
    });

    const headerAnimatedStyle = useAnimatedStyle(() => {
        return {
            opacity: showHeader.value,
            transform: [
                {
                    translateY: translateY.value,
                },
            ],
        };
    });

    return {
        scrollValue,
        onScroll,
        headerAnimatedStyle,
        showHeader,
    };
};
