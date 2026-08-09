/**React Imports */
import React, { useEffect } from 'react';
import {
    View,
    StyleSheet,
    DimensionValue,
    StyleProp,
    ViewStyle,
} from 'react-native';

/**Library */
import LinearGradient from 'react-native-linear-gradient';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
    Easing,
} from 'react-native-reanimated';

/**Types */
interface Props {
    width: DimensionValue;
    height: number;
    borderRadius?: number;
    style?: StyleProp<ViewStyle>;
}

const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);

/**Main Export */
export const Skeleton = ({
    width,
    height,
    borderRadius = 12,
    style,
}: Props) => {
    const translateX = useSharedValue(-500);

    useEffect(() => {
        translateX.value = withRepeat(
            withTiming(500, {
                duration: 1500,
                easing: Easing.linear,
            }),
            -1,
            false,
        );
    }, [translateX]);

    const shimmerStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX.value }, { rotate: '-30deg' }],
    }));

    return (
        <View
            style={[
                styles.container,
                {
                    width,
                    height,
                    borderRadius,
                },
                style,
            ]}
        >
            <AnimatedGradient
                colors={[
                    'rgba(255,255,255,0)',
                    'rgba(92, 97, 144, 0.09)',
                    'rgba(255,255,255,0)',
                ]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.shimmer, shimmerStyle]}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#ECECF1',
        overflow: 'hidden',
    },
    shimmer: {
        position: 'absolute',
        width: 120,
        height: '300%',
        top: '-100%',
    },
});
