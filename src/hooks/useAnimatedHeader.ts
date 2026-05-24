import {
    useAnimatedScrollHandler,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

interface UseAnimatedHeaderProps {
    threshold?: number;
    duration?: number;
    initialTranslateY?: number;
}

export const useAnimatedHeader = ({
    threshold = 185,
    duration = 250,
    initialTranslateY = -20,
}: UseAnimatedHeaderProps = {}) => {
    const scrollY = useSharedValue(0);

    const showHeader = useSharedValue(0);
    const translateY = useSharedValue(initialTranslateY);

    const onScroll = useAnimatedScrollHandler({
        onScroll: (event) => {
            const currentY = event.contentOffset.y;

            scrollY.value = currentY;

            const shouldShowHeader = currentY > threshold;

            showHeader.value = withTiming(shouldShowHeader ? 1 : 0, {
                duration,
            });

            translateY.value = withTiming(
                shouldShowHeader ? 0 : initialTranslateY,
                {
                    duration,
                },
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
        scrollY,
        onScroll,
        headerAnimatedStyle,
    };
};
