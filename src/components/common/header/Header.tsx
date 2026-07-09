/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/**Local Import */
import { HeaderStyles as styles } from './styles';
import { colors, IconProps } from '../../../theme';

/**Services */
import { goBack } from '../../../navigation/navigationService';

/**Icons */
import LeftIcon from '@svgs/left.svg';

/**Liabary */
import Animated, {
    Extrapolation,
    interpolate,
    useAnimatedStyle,
} from 'react-native-reanimated';

/**Types */
interface HeaderProps {
    title?: string;
    children?: React.ReactNode;
    isScreenBack?: boolean;
    screenHeaderScrollValue?: any;
    bottomContent?: React.ReactNode;
}

/**Main Export */
const Header: React.FC<HeaderProps> = ({
    title,
    children,
    isScreenBack,
    screenHeaderScrollValue,
    bottomContent,
}) => {
    const animatedStyle = useAnimatedStyle(() => {
        return {
            shadowOpacity: interpolate(
                screenHeaderScrollValue?.value ?? 0,
                [0, 20],
                [0, 0.2],
                Extrapolation?.CLAMP,
            ),

            elevation: interpolate(
                screenHeaderScrollValue?.value ?? 0,
                [0, 20],
                [0, 8],
                Extrapolation?.CLAMP,
            ),
        };
    });

    return (
        <Animated.View style={[styles.np_screen_header_box, animatedStyle]}>
            <View style={styles.np_screen_header_inner_box}>
                {isScreenBack && (
                    <TouchableOpacity
                        onPress={() => goBack()}
                        style={styles.np_icon_box}
                    >
                        <LeftIcon {...IconProps(23)} fill={colors.np_primary} />
                    </TouchableOpacity>
                )}
                <View style={styles.np_screen_header_text_box}>
                    {title && (
                        <Text style={styles.np_screen_header_text}>
                            {title}
                        </Text>
                    )}
                    <View style={styles.np_screen_header_child}>
                        {children}
                    </View>
                </View>
            </View>
            {bottomContent && (
                <View style={styles.np_bottom_content}>{bottomContent}</View>
            )}
        </Animated.View>
    );
};

export default Header;
