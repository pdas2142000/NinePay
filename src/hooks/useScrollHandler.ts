import { useRef } from 'react';
import Animated, {
    useAnimatedScrollHandler,
    useSharedValue,
} from 'react-native-reanimated';

const useScrollHandler = () => {
    const scrollRef = useRef<Animated.ScrollView>(null);
    const scrollY = useSharedValue(0);

    const onScroll = useAnimatedScrollHandler({
        onScroll: (event) => {
            scrollY.value = event.contentOffset.y;
        },
    });

    return {
        scrollY,
        onScroll,
        scrollRef,
    };
};

export default useScrollHandler;
