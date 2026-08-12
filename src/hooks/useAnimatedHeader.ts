import {
    Extrapolation,
    interpolate,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    useSharedValue,
} from 'react-native-reanimated';

interface UseAnimatedHeaderProps {
    threshold?: number;
    initialTranslateY?: number;
    revealDistance?: number;
}

export const useAnimatedHeader = ({
    threshold = 56,
    initialTranslateY = -80,
    revealDistance = 64,
}: UseAnimatedHeaderProps = {}) => {
    const scrollY = useSharedValue(0);

    const onScroll = useAnimatedScrollHandler({
        onScroll: (event) => {
            scrollY.value = event.contentOffset.y;
        },
    });

    const headerAnimatedStyle = useAnimatedStyle(() => {
        const revealEnd = threshold + revealDistance;

        return {
            opacity: interpolate(
                scrollY.value,
                [threshold, revealEnd],
                [0, 1],
                Extrapolation.CLAMP,
            ),
            transform: [
                {
                    translateY: interpolate(
                        scrollY.value,
                        [threshold, revealEnd],
                        [initialTranslateY, 0],
                        Extrapolation.CLAMP,
                    ),
                },
                {
                    scale: interpolate(
                        scrollY.value,
                        [threshold, revealEnd],
                        [0.98, 1],
                        Extrapolation.CLAMP,
                    ),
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
