/**React Imports */
import { View, Text } from 'react-native';
import React, { useEffect } from 'react';

/**Local Import */
import { AppFooterStyles as styles } from './styles';
import { colors, IconProps } from '../../../theme';

/**Icons */
import HeartIcon from '@svgs/heart.svg';

/**Liabary */
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
} from 'react-native-reanimated';

const AnimatedHeart = Animated.createAnimatedComponent(HeartIcon);

const AppFooter: React.FC = () => {
    const scale = useSharedValue(1);

    useEffect(() => {
        scale.value = withRepeat(
            withSequence(
                withTiming(1.3, {
                    duration: 200,
                    easing: Easing.out(Easing.ease),
                }),
                withTiming(1, {
                    duration: 200,
                    easing: Easing.in(Easing.ease),
                }),
            ),
            -1,
            true,
        );
    }, [scale]);

    const animatedHeartStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scale.value }],
        };
    });

    return (
        <View style={styles.np_footer_container}>
            <View style={styles.np_inner_container}>
                <Text style={styles.np_text}>You</Text>
                <Animated.View style={animatedHeartStyle}>
                    <AnimatedHeart {...IconProps(20)} fill={colors.np_error} />
                </Animated.View>
                <Text style={styles.np_text}>Ninepay</Text>
            </View>
            <Text style={styles.np_refer_text}>
                Refer & Win ₹150 Pay Voucher
            </Text>
        </View>
    );
};

export default AppFooter;
