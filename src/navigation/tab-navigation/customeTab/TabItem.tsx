/**React Imports */
import { useEffect } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/**Liabary */
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';

/**Local Import */
import { BottomTabScreens } from '../../helper';
import AnimateView from '../../../components/animate-view/AnimateView';
import { colors, IconProps, ms } from '../../../theme';

/**Types */
type TabItemProps = {
    route: any;
    index: number;
    state: BottomTabBarProps['state'];
    descriptors: BottomTabBarProps['descriptors'];
    navigation: BottomTabBarProps['navigation'];
    styles: any;
};

const TabItem: React.FC<TabItemProps> = ({
    route,
    index,
    state,
    descriptors,
    navigation,
    styles,
}) => {
    const { options } = descriptors[route.key];
    const isFocused = state.index === index;

    /**
     * Animation Component
     */
    const AnimatedTouchableOpacity =
        Animated.createAnimatedComponent(TouchableOpacity);

    /**
     * Animation
     */
    const pressedScale = useSharedValue(isFocused ? 1.02 : 1);

    useEffect(() => {
        pressedScale.value = withSpring(isFocused ? 1.02 : 1, {
            damping: 12,
            stiffness: 140,
        });
    }, [isFocused, pressedScale]);

    const buttonAnimatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: pressedScale.value }],
        };
    });

    /**
     * Tab Press
     */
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

    const currentTab = BottomTabScreens.find((tab) => tab.name === route.name);

    if (!currentTab) return null;

    const IconComponent = currentTab.Icon;

    return (
        <AnimateView
            delay={index * 140}
            translateY={30}
            initialScale={0.8}
            scale={1}
            duration={500}
        >
            <AnimatedTouchableOpacity
                style={[
                    styles.as_content_box,
                    isFocused && styles.as_active_tab,
                    buttonAnimatedStyle,
                ]}
                activeOpacity={0.7}
                accessibilityRole="button"
                accessibilityState={isFocused ? { selected: true } : {}}
                accessibilityLabel={options.tabBarAccessibilityLabel}
                onPressIn={() => {
                    pressedScale.value = withSpring(0.92);
                }}
                onPressOut={() => {
                    pressedScale.value = withSpring(isFocused ? 1.05 : 1);
                }}
                onPress={handlePress}
                onLongPress={() =>
                    navigation.emit({
                        type: 'tabLongPress',
                        target: route.key,
                    })
                }
            >
                <IconComponent
                    {...IconProps(currentTab.size)}
                    fill={isFocused ? colors.np_primary : colors.np_text + 'B3'}
                />
                <View
                    style={[
                        styles.label_container,
                        {
                            width: isFocused ? ms(52) : 0,
                            opacity: isFocused ? 1 : 0,
                        },
                    ]}
                >
                    <Text
                        numberOfLines={2}
                        style={[
                            styles.as_button_text,
                            { color: colors.np_primary },
                        ]}
                    >
                        {currentTab.label}
                    </Text>
                </View>
            </AnimatedTouchableOpacity>
        </AnimateView>
    );
};

export default TabItem;
