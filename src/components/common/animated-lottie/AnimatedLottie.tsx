import React from 'react';
import LottieView from 'lottie-react-native';
import { StyleProp, ViewStyle } from 'react-native';

interface AnimatedLottieProps {
    source: any;
    autoPlay?: boolean;
    loop?: boolean;
    style?: StyleProp<ViewStyle>;
}

const AnimatedLottie: React.FC<AnimatedLottieProps> = ({
    source,
    autoPlay = true,
    loop = true,
    style,
}) => {
    return (
        <LottieView
            source={source}
            autoPlay={autoPlay}
            loop={loop}
            style={[defaultStyle.animation, style]}
        />
    );
};

const defaultStyle = {
    animation: {
        width: '100%',
        height: '100%',
    } as ViewStyle,
};

export default AnimatedLottie;
