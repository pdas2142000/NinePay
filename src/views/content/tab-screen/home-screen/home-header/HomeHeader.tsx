/**React Imports */
import { View, TouchableOpacity, Pressable } from 'react-native';
import React from 'react';

/*Local Import*/
import { HomeHeaderStyles as styles } from './HomeHeaderStyles';
import { colors, IconProps } from '../../../../../theme';
import { navigate } from '../../../../../navigation/navigationService';

/**Components */
import ImageBox from '../../../../../components/image-box/ImageBox';

/**Svgs */
import SupportIcon from '@svgs/support.svg';
import BellIcon from '@svgs/bell.svg';
import LanguageIcon from '@svgs/language.svg';
import Animated, {
    interpolateColor,
    useAnimatedProps,
    useAnimatedStyle,
} from 'react-native-reanimated';

interface HomeHeaderProps {
    scrollY: any;
}
const AnimatedLanguageIcon = Animated.createAnimatedComponent(LanguageIcon);
const AnimatedBellIcon = Animated.createAnimatedComponent(BellIcon);
const AnimatedSupportIcon = Animated.createAnimatedComponent(SupportIcon);
/**Main Export */
const HomeHeader: React.FC<HomeHeaderProps> = ({ scrollY }) => {
    const onNavigation = () => {
        navigate('WorkInProgress');
    };

    /**
     * Header Background Animation
     */
    const animatedHeaderStyle = useAnimatedStyle(() => {
        return {
            backgroundColor: interpolateColor(
                scrollY.value,
                [185, 220],
                [colors.np_primary_dark, colors.np_white],
            ),
        };
    });

    /**
     * Text Color Animation
     */
    const animatedTextStyle = useAnimatedStyle(() => {
        return {
            color: interpolateColor(
                scrollY.value,
                [0, 185],
                [colors.np_white, colors.np_primary],
            ),
        };
    });

    /**
     * Icon Box Background Animation
     */
    const animatedIconBoxStyle = useAnimatedStyle(() => {
        return {
            backgroundColor: interpolateColor(
                scrollY.value,
                [0, 185],
                ['rgba(255,255,255,0.15)', '#F4F4F4'],
            ),
        };
    });

    /**
     * Icon Color Animation
     */

    const animatedIconStyle = useAnimatedProps(() => {
        return {
            fill: interpolateColor(
                scrollY.value,
                [0, 185],
                [colors.np_white, colors.np_primary],
            ),
        };
    });

    return (
        <Animated.View
            style={[styles.np_header_container, animatedHeaderStyle]}
        >
            {/* Left */}
            <Pressable
                style={styles.np_header_left_box}
                onPress={() => navigate('ProfileScreen')}
            >
                <View style={styles.np_image_box}>
                    <ImageBox source={require('@images/man.jpg')} />
                </View>

                <Animated.Text
                    style={[styles.np_header_name, animatedTextStyle]}
                >
                    HI,{' '}
                    <Animated.Text
                        style={{
                            color: colors.np_orange,
                        }}
                    >
                        PRATIK
                    </Animated.Text>
                </Animated.Text>
            </Pressable>

            {/* Right */}
            <View style={styles.np_header_right_box}>
                {/* Language */}
                <Animated.View
                    style={[styles.np_btn_box, animatedIconBoxStyle]}
                >
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={onNavigation}
                    >
                        <AnimatedLanguageIcon
                            {...IconProps(18)}
                            animatedProps={animatedIconStyle}
                        />
                    </TouchableOpacity>
                </Animated.View>

                {/* Support */}
                <Animated.View
                    style={[styles.np_btn_box, animatedIconBoxStyle]}
                >
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={onNavigation}
                    >
                        <AnimatedSupportIcon
                            {...IconProps(18)}
                            animatedProps={animatedIconStyle}
                        />
                    </TouchableOpacity>
                </Animated.View>

                {/* Bell */}
                <Animated.View
                    style={[styles.np_btn_box, animatedIconBoxStyle]}
                >
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={onNavigation}
                    >
                        <AnimatedBellIcon
                            {...IconProps(18)}
                            animatedProps={animatedIconStyle}
                        />
                    </TouchableOpacity>
                </Animated.View>
            </View>
        </Animated.View>
    );
};

export default HomeHeader;
