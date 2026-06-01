/**React Imports */
import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';

/**Liabary */
import Svg, { Circle } from 'react-native-svg';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing,
} from 'react-native-reanimated';

/**Local Import */
import { colors } from '../../../theme';

const AnimatedView = Animated.createAnimatedComponent(View);

interface SpinnerProps {
    size?: number;
    strokeWidth?: number;
    color?: string;
    backgroundColor?: string;
}

const Spinner = ({
    size = 30,
    strokeWidth = 4,
    color = colors.np_primary,
    backgroundColor = colors.np_light_gray,
}: SpinnerProps) => {
    const rotation = useSharedValue(0);

    useEffect(() => {
        rotation.value = withRepeat(
            withTiming(360, {
                duration: 1200,
                easing: Easing.linear,
            }),
            -1,
            false,
        );
    }, [rotation]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            {
                rotate: `${rotation.value}deg`,
            },
        ],
    }));

    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;

    return (
        <AnimatedView style={[styles.container, animatedStyle]}>
            <Svg width={size} height={size}>
                <Circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke={backgroundColor}
                    strokeWidth={strokeWidth}
                    fill="none"
                />

                <Circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke={color}
                    strokeWidth={strokeWidth}
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${circumference * 0.35} ${circumference}`}
                />
            </Svg>
        </AnimatedView>
    );
};

export default Spinner;

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});
