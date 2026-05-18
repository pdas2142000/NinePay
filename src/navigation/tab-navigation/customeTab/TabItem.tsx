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

/**
 * TabItem Component
 *
 * Custom Bottom Tab Button Component
 * with smooth Reanimated interactions.
 *
 * Features:
 * - Active Tab Highlight
 * - Press Scale Animation
 * - Smooth Spring Animation
 * - Entrance Animation
 * - Accessibility Support
 * - Optimized Performance
 *
 * Animation Types:
 * - Initial tab entry animation
 * - Press in/out animation
 * - Active tab scaling
 *
 * Performance:
 * - Uses Reanimated shared values
 * - Runs animations on UI thread
 * - Minimal React re-renders
 */

const TabItem: React.FC<TabItemProps> = ({
    /**
     * Current tab route object
     */
    route,

    /**
     * Current tab index
     */
    index,

    /**
     * Navigation state
     */
    state,

    /**
     * Tab descriptors
     *
     * Contains screen options/configurations.
     */
    descriptors,

    /**
     * Navigation object
     */
    navigation,

    /**
     * External styles
     */
    styles,
}) => {
    /**
     * Extract Screen Options
     */
    const { options } = descriptors[route.key];

    /**
     * Check Active Tab State
     *
     * true  = current selected tab
     * false = inactive tab
     */
    const isFocused = state.index === index;

    /**
     * Animated TouchableOpacity Component
     *
     * Converts TouchableOpacity into
     * Reanimated-compatible component.
     */
    const AnimatedTouchableOpacity =
        Animated.createAnimatedComponent(TouchableOpacity);

    /**
     * Animation Shared Values
     */

    /**
     * Scale Animation Shared Value
     *
     * Default:
     * - Active Tab   -> 1.02
     * - Inactive Tab -> 1
     *
     * Creates subtle active tab emphasis.
     */
    const pressedScale = useSharedValue(isFocused ? 1.02 : 1);

    /**
     * Active Tab Animation Effect
     *
     * Runs whenever tab focus changes.
     *
     * withSpring():
     * Creates natural smooth spring animation.
     *
     * damping:
     * Controls bounce amount.
     *
     * stiffness:
     * Controls spring speed.
     */
    useEffect(() => {
        pressedScale.value = withSpring(isFocused ? 1.02 : 1, {
            damping: 12,
            stiffness: 140,
        });
    }, [isFocused, pressedScale]);

    /**
     * Animated Button Style
     *
     * Automatically updates whenever
     * pressedScale changes.
     *
     * Runs on UI thread for smooth performance.
     */
    const buttonAnimatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                {
                    scale: pressedScale.value,
                },
            ],
        };
    });

    /**
     * Tab Press Handler
     *
     * Handles navigation when user taps tab.
     *
     * Flow:
     * 1. Emit tabPress event
     * 2. Check if event prevented
     * 3. Navigate if allowed
     */
    const handlePress = () => {
        const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
        });

        /**
         * Navigate only if:
         * - Tab is not already focused
         * - Event is not prevented
         */
        if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
        }
    };

    /**
     * Find Current Tab Configuration
     *
     * Retrieves:
     * - Icon
     * - Label
     * - Size
     */
    const currentTab = BottomTabScreens.find((tab) => tab.name === route.name);

    /**
     * Safety Check
     *
     * Prevent rendering if tab config missing.
     */
    if (!currentTab) return null;

    /**
     * Current Tab Icon Component
     */
    const IconComponent = currentTab.Icon;

    return (
        /**
         * AnimateView
         *
         * Entry Animation Wrapper
         *
         * Creates staggered bottom-up animation
         * when tab bar first appears.
         */
        <AnimateView
            /**
             * Stagger Animation Delay
             *
             * Example:
             * Tab 1 -> 0ms
             * Tab 2 -> 140ms
             * Tab 3 -> 280ms
             */
            delay={index * 140}
            /**
             * Initial vertical position
             */
            translateY={30}
            /**
             * Initial scale before animation
             */
            initialScale={0.8}
            /**
             * Final scale
             */
            scale={1}
            /**
             * Animation duration
             */
            duration={500}
        >
            <AnimatedTouchableOpacity
                style={[
                    /**
                     * Base tab button styles
                     */
                    styles.as_content_box,

                    /**
                     * Active tab styles
                     */
                    isFocused && styles.as_active_tab,

                    /**
                     * Animated scale styles
                     */
                    buttonAnimatedStyle,
                ]}
                /**
                 * Opacity when pressed
                 */
                activeOpacity={0.7}
                /**
                 * Accessibility Support
                 */
                accessibilityRole="button"
                /**
                 * Screen reader selected state
                 */
                accessibilityState={isFocused ? { selected: true } : {}}
                /**
                 * Accessibility label
                 */
                accessibilityLabel={options.tabBarAccessibilityLabel}
                /**
                 * Press In Animation
                 *
                 * Shrinks button slightly
                 * for tactile feedback.
                 */
                onPressIn={() => {
                    pressedScale.value = withSpring(0.92);
                }}
                /**
                 * Press Out Animation
                 *
                 * Restores button scale.
                 *
                 * Active tab gets slightly larger scale.
                 */
                onPressOut={() => {
                    pressedScale.value = withSpring(isFocused ? 1.05 : 1);
                }}
                /**
                 * Handle Tab Navigation
                 */
                onPress={handlePress}
                /**
                 * Long Press Event
                 */
                onLongPress={() =>
                    navigation.emit({
                        type: 'tabLongPress',
                        target: route.key,
                    })
                }
            >
                {/**
                 * Tab Icon
                 *
                 * Dynamic color based on active state.
                 */}
                <IconComponent
                    {...IconProps(currentTab.size)}
                    fill={isFocused ? colors.np_primary : colors.np_text + 'B3'}
                />

                {/**
                 * Animated Label Container
                 *
                 * Expands only for active tab.
                 */}
                <View
                    style={[
                        styles.label_container,
                        {
                            /**
                             * Expand width when active
                             */
                            width: isFocused ? ms(52) : 0,

                            /**
                             * Fade label visibility
                             */
                            opacity: isFocused ? 1 : 0,
                        },
                    ]}
                >
                    <Text
                        /**
                         * Prevent text overflow
                         */
                        numberOfLines={2}
                        style={[
                            styles.as_button_text,
                            {
                                color: colors.np_primary,
                            },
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
