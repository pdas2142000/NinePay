/**React Imports */
import React, { useEffect } from 'react';
import { ViewStyle } from 'react-native';

/**Liabary */
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';

/**Local Import */
import { colors } from '../../../theme';

/**Types */
type PulseProps = {
    size?: number;
    color?: string;
    duration?: number;
    style?: ViewStyle;
};

const Pulse: React.FC<PulseProps> = ({
    size = 10,
    color = colors.np_green_light,
    duration = 1500,
    style,
}) => {
    const scale = useSharedValue(1);
    const opacity = useSharedValue(0.7);

    useEffect(() => {
        scale.value = withRepeat(
            withTiming(2, {
                duration,
                easing: Easing.out(Easing.ease),
            }),
            -1,
            false,
        );

        opacity.value = withRepeat(
            withTiming(0, {
                duration,
                easing: Easing.out(Easing.ease),
            }),
            -1,
            false,
        );
    }, [scale, opacity, duration]);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scale.value }],
            opacity: opacity.value,
        };
    });

    return (
        <Animated.View
            style={[
                {
                    width: size,
                    height: size,
                    borderRadius: size,
                    backgroundColor: color,
                },
                animatedStyle,
                style,
            ]}
        />
    );
};

export default Pulse;
