import { View, Text } from 'react-native';
import React from 'react';
import { HomeHeaderStyles as styles } from './HomeHeaderStyles';
import ImageBox from '../../../../../components/image-box/ImageBox';
import SupportIcon from '@svgs/support.svg';
import BellIcon from '@svgs/bell.svg';
import { colors, IconProps } from '../../../../../theme';
import Animated, {
    Extrapolation,
    interpolate,
    SharedValue,
    useAnimatedStyle,
    withTiming,
} from 'react-native-reanimated';

interface HomeHeaderProps {
    scrollY: SharedValue<number>;
}

const AnimatedView = Animated.createAnimatedComponent(View);

const HomeHeader: React.FC<HomeHeaderProps> = ({ scrollY }) => {
    const animatedStyle = useAnimatedStyle(() => {
        const elevation = interpolate(
            scrollY.value,
            [0, 20],
            [0, 4],
            Extrapolation.CLAMP,
        );

        const shadowOpacity = interpolate(
            scrollY.value,
            [0, 20],
            [0, 0.12],
            Extrapolation.CLAMP,
        );

        return {
            elevation: withTiming(elevation, {
                duration: 180,
            }),

            shadowOpacity: withTiming(shadowOpacity, {
                duration: 180,
            }),
        };
    });

    return (
        <AnimatedView style={[styles.np_header_container, animatedStyle]}>
            <View style={styles.np_header_left_box}>
                <View style={styles.np_image_box}>
                    <ImageBox source={require('@images/user.png')} />
                </View>
                <Text style={styles.np_header_name}>HI, PRATIK</Text>
            </View>
            <View style={styles.np_header_right_box}>
                <View style={styles.np_btn_box}>
                    <SupportIcon {...IconProps(18)} fill={colors.np_primary} />
                </View>
                <View style={styles.np_btn_box}>
                    <BellIcon {...IconProps(18)} fill={colors.np_primary} />
                </View>
            </View>
        </AnimatedView>
    );
};

export default HomeHeader;
