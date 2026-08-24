/**React Imports */
import React, { useEffect, useState } from 'react';
import { Keyboard, Text, TouchableOpacity, View } from 'react-native';

/**Library */
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

/** Library */
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

/**Local Import */
import { customTabStyles as styles } from './styles';

/**Component */
import { colors, fonts, IconProps, ms } from '@theme';
import { BottomScreenType } from '../../stack-navigation/navigationConfig.types';

const TAB_BAR_HEIGHT = ms(55);

interface CustomTabBarProps extends BottomTabBarProps {
    tabs: BottomScreenType[];
}

/**Main export */
export function CustomTabBar({ state, navigation, tabs }: CustomTabBarProps) {
    const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
    const visibilityProgress = useSharedValue(1);

    useEffect(() => {
        const showSubscription = Keyboard.addListener('keyboardDidShow', () => {
            setIsKeyboardVisible(true);
            visibilityProgress.value = withTiming(0, {
                duration: 220,
                easing: Easing.inOut(Easing.cubic),
            });
        });
        const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
            setIsKeyboardVisible(false);
            visibilityProgress.value = withTiming(1, {
                duration: 260,
                easing: Easing.out(Easing.cubic),
            });
        });

        return () => {
            showSubscription.remove();
            hideSubscription.remove();
        };
    }, [visibilityProgress]);

    /** Keep the tab mounted and animate it below the viewport for a soft exit. */
    const animatedVisibilityStyle = useAnimatedStyle(() => ({
        height: visibilityProgress.value * TAB_BAR_HEIGHT,
        opacity: visibilityProgress.value,
        overflow: 'visible',
        transform: [
            {
                translateY: (1 - visibilityProgress.value) * 90,
            },
        ],
    }));

    return (
        <Animated.View
            pointerEvents={isKeyboardVisible ? 'none' : 'auto'}
            style={animatedVisibilityStyle}
        >
            <SafeAreaView edges={[]} style={{ backgroundColor: 'transparent' }}>
                <View style={styles.as_main_wrapper}>
                    {state.routes.map((route, index) => {
                        const isFocused = state.index === index;

                        const handlePress = () => {
                            const event = navigation.emit({
                                type: 'tabPress',
                                target: route.key,
                                canPreventDefault: true,
                            });

                            if (!isFocused && !event.defaultPrevented) {
                                navigation.navigate(route.name, route.params);
                            }
                        };

                        const currentTab = tabs?.find(
                            (tab) => tab?.name === route?.name,
                        );

                        if (!currentTab) return null;
                        const IconComponent =
                            isFocused && currentTab.ActiveIcon
                                ? currentTab.ActiveIcon
                                : currentTab.Icon;
                        const isCenter = currentTab.name === 'WalletScreen';

                        return (
                            <TouchableOpacity
                                key={index}
                                activeOpacity={0.8}
                                onPress={handlePress}
                                onLongPress={() =>
                                    navigation.emit({
                                        type: 'tabLongPress',
                                        target: route.key,
                                    })
                                }
                                style={[
                                    styles.as_content_box,
                                    isCenter && styles.as_center_btn_wrapper,
                                ]}
                            >
                                {isCenter ? (
                                    <View style={styles.as_center_btn}>
                                        <View style={styles.as_center_btn_icon}>
                                            <IconComponent
                                                {...IconProps(22)}
                                                fill={colors.np_white}
                                            />
                                        </View>
                                    </View>
                                ) : (
                                    <>
                                        <IconComponent
                                            {...IconProps(currentTab.size)}
                                            fill={
                                                isFocused
                                                    ? colors.np_primary
                                                    : colors.np_gray + '99'
                                            }
                                        />
                                        <Text
                                            style={[
                                                styles.as_button_text,
                                                {
                                                    color: isFocused
                                                        ? colors.np_primary
                                                        : colors.np_gray + '99',
                                                    fontFamily: isFocused
                                                        ? fonts.Font_700
                                                        : fonts.Font_500,
                                                },
                                            ]}
                                        >
                                            {currentTab.label}
                                        </Text>
                                    </>
                                )}
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </SafeAreaView>
        </Animated.View>
    );
}
