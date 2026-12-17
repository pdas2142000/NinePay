/**React Imports */
import React, { forwardRef } from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';

/**Library */
import LottieView from 'lottie-react-native';

interface AnimatedLottieProps {
    source: any;
    autoPlay?: boolean;
    loop?: boolean;
    style?: StyleProp<ViewStyle>;
}

const AnimatedLottie = forwardRef<LottieView, AnimatedLottieProps>(
    ({ source, autoPlay = true, loop = true, style }, ref) => {
        return (
            <LottieView
                ref={ref}
                source={source}
                autoPlay={autoPlay}
                loop={loop}
                style={[styles.animation, style]}
            />
        );
    }, 
);

export default AnimatedLottie;

const styles = StyleSheet.create({
    animation: {
        width: '100%',
        height: '100%',
    },
});
