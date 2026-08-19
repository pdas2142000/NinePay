/**React Imports */
import React, { useEffect } from 'react';
import { Text, View } from 'react-native';

/**Library */
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
} from 'react-native-reanimated';

/**Icons */
import HeartIcon from '@svgs/heart.svg';

/**Styles */
import { AppFooterStyles as styles } from './styles';
import { colors, IconProps } from '@theme';

const AnimatedHeart = Animated.createAnimatedComponent(HeartIcon);

const AppFooter: React.FC = () => {
    const scale = useSharedValue(1);

    useEffect(() => {
        scale.value = withRepeat(
            withSequence(
                withTiming(1.3, {
                    duration: 700,
                    easing: Easing.out(Easing.ease),
                }),
                withTiming(1, {
                    duration: 700,
                    easing: Easing.in(Easing.ease),
                }),
            ),
            -1,
            false,
        );
    }, [scale]);

    const animatedHeartStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    return (
        <View style={styles.np_footer_container}>
            <View style={styles.np_divider_box}>
                <View style={styles.np_divider} />
                <Animated.View
                    style={[styles.np_heart_box, animatedHeartStyle]}
                >
                    <AnimatedHeart {...IconProps(13)} fill={colors.np_error} />
                </Animated.View>
                <View style={styles.np_divider} />
            </View>
            <View style={styles.np_inner_container}>
                <Text style={styles.np_support_text}>Made with love by</Text>
                <Text style={styles.np_brand_text}>NinePay</Text>
            </View>
            {/* <View style={styles.np_refer_box}>
                <Text style={styles.np_refer_text}>
                    Refer & earn ₹150 Pay Voucher
                </Text>
            </View> */}
        </View>
    );
};

export default AppFooter;
