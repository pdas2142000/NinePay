import { View, Text, StatusBar } from 'react-native';
import React, { useState } from 'react';
import { HomeHeaderStyles as styles } from './HomeHeaderStyles';
import ImageBox from '../../../../../components/image-box/ImageBox';
import SupportIcon from '@svgs/support.svg';
import BellIcon from '@svgs/bell.svg';
import { colors, IconProps } from '../../../../../theme';
import Animated, {
    SharedValue,
    useAnimatedReaction,
    useAnimatedStyle,
    useDerivedValue,
    withTiming,
} from 'react-native-reanimated';
import { runOnJS } from 'react-native-worklets';

interface HomeHeaderProps {
    scrollY: SharedValue<number>;
}

const AnimatedView = Animated.createAnimatedComponent(View);

const HomeHeader: React.FC<HomeHeaderProps> = ({ scrollY }) => {
    const [barStyle, setBarStyle] = useState<'light-content' | 'dark-content'>(
        'dark-content',
    );

    // ✅ derived boolean (NO direct .value usage in render)
    const isScrolled = useDerivedValue(() => {
        return scrollY.value > 30;
    });

    // ✅ sync status bar safely
    useAnimatedReaction(
        () => isScrolled.value,
        (current) => {
            runOnJS(setBarStyle)(current ? 'light-content' : 'dark-content');
        },
    );

    // ✅ animated header style
    const animatedStyle = useAnimatedStyle(() => {
        return {
            backgroundColor: withTiming(
                isScrolled.value ? colors.np_primary : colors.np_white,
                {
                    duration: 200,
                },
            ),
            elevation: withTiming(isScrolled.value ? 6 : 0, {
                duration: 200,
            }),
        };
    });

    return (
        <>
            {/* Status Bar */}
            <StatusBar
                backgroundColor={
                    isScrolled.value ? colors.np_primary : colors.np_white
                }
                barStyle={barStyle}
            />

            {/* Header */}
            <AnimatedView style={[styles.np_header_container, animatedStyle]}>
                {/* Left */}
                <View style={styles.np_header_left_box}>
                    <View style={styles.np_image_box}>
                        <ImageBox source={require('@images/user.png')} />
                    </View>

                    <Text style={styles.np_header_name}>HI, PRATIK</Text>
                </View>

                {/* Right */}
                <View style={styles.np_header_right_box}>
                    <View style={styles.np_btn_box}>
                        <SupportIcon
                            {...IconProps(18)}
                            fill={colors.np_primary}
                        />
                    </View>

                    <View style={styles.np_btn_box}>
                        <BellIcon {...IconProps(18)} fill={colors.np_primary} />
                    </View>
                </View>
            </AnimatedView>
        </>
    );
};

export default HomeHeader;
