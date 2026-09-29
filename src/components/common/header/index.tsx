/**React Imports */
import { View, Text, TouchableOpacity, BackHandler } from 'react-native';
import React, { useCallback } from 'react';

/**Library */
import Animated, {
    Extrapolation,
    interpolate,
    useAnimatedStyle,
} from 'react-native-reanimated';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**Icons */
import LeftIcon from '@svgs/left.svg';

/**Styles */
import { HeaderStyles as styles } from './styles';
import { colors, IconProps } from '@theme';

/**Types */
interface HeaderProps {
    title?: string;
    children?: React.ReactNode;
    isScreenBack?: boolean;
    screenHeaderScrollValue?: any;
    bottomContent?: React.ReactNode;
    navBackType?: string;
    isNestedBack?: boolean;
    nestedBackHandler?: any;
}

/**Main Export */
const Header: React.FC<HeaderProps> = ({
    title,
    children,
    isScreenBack,
    screenHeaderScrollValue,
    bottomContent,
    navBackType,
    isNestedBack,
    nestedBackHandler,
}) => {
    const navigation = useNavigation<any>();
    const insets = useSafeAreaInsets();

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

    const handdleBack = useCallback(() => {
        if (navBackType === 'ROLE') {
            navigation.reset({
                index: 0,
                routes: [{ name: 'LoginScreen' }],
            });
        } else if (navBackType === 'VERIFY_FILED') {
            navigation.reset({
                index: 0,
                routes: [{ name: 'SetRolesScreen' }],
            });
        } else if (navBackType === 'VERIFY_OTP') {
            navigation.reset({
                index: 0,
                routes: [{ name: 'VerifyScreen' }],
            });
        } else if (isNestedBack) {
            nestedBackHandler();
        } else {
            navigation.goBack();
        }
    }, [navBackType, navigation, isNestedBack, nestedBackHandler]);

    useFocusEffect(
        useCallback(() => {
            if (!isScreenBack && !navBackType && !isNestedBack) {
                return;
            }

            const backHandler = BackHandler.addEventListener(
                'hardwareBackPress',
                () => {
                    handdleBack();
                    return true;
                },
            );

            return () => backHandler.remove();
        }, [handdleBack, isNestedBack, isScreenBack, navBackType]),
    );

    return (
        <Animated.View
            style={[
                styles.np_screen_header_box,
                { paddingTop: insets.top },
                animatedStyle,
            ]}
        >
            <View style={styles.np_screen_header_inner_box}>
                {isScreenBack && (
                    <TouchableOpacity
                        onPress={handdleBack}
                        style={styles.np_icon_box}
                    >
                        <LeftIcon {...IconProps(23)} fill={colors.np_primary} />
                    </TouchableOpacity>
                )}
                <View style={styles.np_screen_header_text_box}>
                    {title && (
                        <Text
                            numberOfLines={1}
                            style={styles.np_screen_header_text}
                        >
                            {title}
                        </Text>
                    )}
                </View>
                {children ? (
                    <View style={styles.np_screen_header_child}>
                        {children}
                    </View>
                ) : null}
            </View>
            {bottomContent && (
                <View style={styles.np_bottom_content}>{bottomContent}</View>
            )}
        </Animated.View>
    );
};

export default Header;
