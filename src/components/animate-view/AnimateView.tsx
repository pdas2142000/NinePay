import React, { useEffect } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withDelay,
    Easing,
} from 'react-native-reanimated';

interface AnimateViewProps {
    children: React.ReactNode;
    delay?: number;
    duration?: number;
    translateY?: number;
    style?: StyleProp<ViewStyle>;
}

const AnimateView: React.FC<AnimateViewProps> = ({
    children,
    delay = 0,
    duration = 500,
    translateY = 30,
    style,
}) => {
    /**
     * Animation Values
     */
    const opacity = useSharedValue(0);
    const positionY = useSharedValue(translateY);

    useEffect(() => {
        opacity.value = withDelay(
            delay,
            withTiming(1, {
                duration,
                easing: Easing.out(Easing.ease),
            }),
        );

        positionY.value = withDelay(
            delay,
            withTiming(0, {
                duration,
                easing: Easing.out(Easing.exp),
            }),
        );
    }, [delay, duration, opacity, positionY]);

    /**
     * Animated Style
     */
    const animatedStyle = useAnimatedStyle(() => {
        return {
            opacity: opacity.value,
            transform: [
                {
                    translateY: positionY.value,
                },
            ],
        };
    });

    return (
        <Animated.View style={[animatedStyle, style]}>{children}</Animated.View>
    );
};

export default AnimateView;
