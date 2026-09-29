/**React Imports */
import React, { useEffect, useState } from 'react';
import { Keyboard, Text, TouchableOpacity, View } from 'react-native';

/**Library */
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
    Easing,
    interpolate,
    interpolateColor,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

/**Local Import */
import { customTabStyles as styles } from './styles';
import { BottomScreenType } from '../../stack-navigation/navigationConfig.types';

/**Theme */
import { colors, IconProps, ms } from '@theme';

const TAB_BAR_HEIGHT = ms(60);
const INACTIVE_TAB_WIDTH = ms(38);
const ACTIVE_TAB_WIDTH = ms(92);
const ACTIVE_LABEL_WIDTH = ms(48);
const AnimatedTouchableOpacity =
    Animated.createAnimatedComponent(TouchableOpacity);

interface CustomTabBarProps extends BottomTabBarProps {
    tabs: BottomScreenType[];
}

interface TabBarItemProps {
    route: BottomTabBarProps['state']['routes'][number];
    isFocused: boolean;
    tab: BottomScreenType;
    navigation: BottomTabBarProps['navigation'];
}

const TabBarItem: React.FC<TabBarItemProps> = ({
    route,
    isFocused,
    tab,
    navigation,
}) => {
    const activeProgress = useSharedValue(isFocused ? 1 : 0);

    useEffect(() => {
        activeProgress.value = withTiming(isFocused ? 1 : 0, {
            duration: 260,
            easing: Easing.out(Easing.cubic),
        });
    }, [activeProgress, isFocused]);

    const buttonAnimatedStyle = useAnimatedStyle(() => ({
        width: interpolate(
            activeProgress.value,
            [0, 1],
            [INACTIVE_TAB_WIDTH, ACTIVE_TAB_WIDTH],
        ),
        backgroundColor: interpolateColor(
            activeProgress.value,
            [0, 1],
            [colors.np_primary + '08', colors.np_primary + '12'],
        ),
        borderColor: interpolateColor(
            activeProgress.value,
            [0, 1],
            [colors.np_primary + '0D', colors.np_primary + '26'],
        ),
    }));

    const iconAnimatedStyle = useAnimatedStyle(() => ({
        backgroundColor: interpolateColor(
            activeProgress.value,
            [0, 1],
            [colors.np_primary + '00', colors.np_primary],
        ),
        transform: [
            {
                scale: interpolate(activeProgress.value, [0, 1], [1, 1.04]),
            },
        ],
    }));

    const labelAnimatedStyle = useAnimatedStyle(() => ({
        width: interpolate(
            activeProgress.value,
            [0, 1],
            [0, ACTIVE_LABEL_WIDTH],
        ),
        opacity: activeProgress.value,
        transform: [
            {
                translateX: interpolate(activeProgress.value, [0, 1], [-3, 0]),
            },
        ],
    }));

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

    const IconComponent =
        isFocused && tab.ActiveIcon ? tab.ActiveIcon : tab.Icon;
    const iconSize = Math.max(tab.size - ms(2), ms(10));

    return (
        <AnimatedTouchableOpacity
            activeOpacity={0.86}
            onPress={handlePress}
            onLongPress={() =>
                navigation.emit({
                    type: 'tabLongPress',
                    target: route.key,
                })
            }
            accessibilityRole="button"
            accessibilityState={{ selected: isFocused }}
            accessibilityLabel={tab.label}
            style={[styles.as_tab_button, buttonAnimatedStyle]}
        >
            <Animated.View style={[styles.as_icon_box, iconAnimatedStyle]}>
                <IconComponent
                    {...IconProps(iconSize)}
                    fill={isFocused ? colors.np_white : colors.np_primary}
                />
            </Animated.View>
            <Animated.View
                pointerEvents="none"
                style={[styles.as_label_box, labelAnimatedStyle]}
            >
                <Text numberOfLines={1} style={styles.as_button_text}>
                    {tab.label}
                </Text>
            </Animated.View>
        </AnimatedTouchableOpacity>
    );
};

/**Main export */
export function CustomTabBar({ state, navigation, tabs }: CustomTabBarProps) {
    const insets = useSafeAreaInsets();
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

    const bottomSpacing = Math.min(insets.bottom, ms(4));
    const fullTabBarHeight = TAB_BAR_HEIGHT + bottomSpacing;
    const animatedVisibilityStyle = useAnimatedStyle(() => ({
        height: visibilityProgress.value * fullTabBarHeight,
        opacity: visibilityProgress.value,
        transform: [
            {
                translateY: (1 - visibilityProgress.value) * fullTabBarHeight,
            },
        ],
    }));

    return (
        <Animated.View
            pointerEvents={isKeyboardVisible ? 'none' : 'auto'}
            style={[styles.as_tab_bar, animatedVisibilityStyle]}
        >
            <View
                style={[styles.as_safe_area, { paddingBottom: bottomSpacing }]}
            >
                <View style={styles.as_main_wrapper}>
                    {state.routes.map((route, index) => {
                        const currentTab = tabs.find(
                            (tab) => tab.name === route.name,
                        );

                        if (!currentTab) return null;

                        return (
                            <TabBarItem
                                key={route.key}
                                route={route}
                                tab={currentTab}
                                isFocused={state.index === index}
                                navigation={navigation}
                            />
                        );
                    })}
                </View>
            </View>
        </Animated.View>
    );
}
