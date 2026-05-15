import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CustomTabstyles as styles } from './styles';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { BottomTabScreens } from '../../helper';
import { colors, fonts, IconProps } from '../../../theme';

export function MyTabBar({
    state,
    descriptors,
    navigation,
}: BottomTabBarProps) {
    return (
        <SafeAreaView>
            <View style={styles.as_main_wrapper}>
                {state.routes.map((route, index) => {
                    const { options } = descriptors[route.key];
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

                    const currentTab = BottomTabScreens.find(
                        (tab) => tab.name === route.name,
                    );
                    if (!currentTab) return null;

                    const IconComponent = currentTab.Icon;
                    const tabStyle = {
                        color: isFocused
                            ? colors.np_primary
                            : colors.np_gray + '99',
                        fontFamily: isFocused ? fonts.Font_700 : fonts.Font_500,
                    };

                    return (
                        <TouchableOpacity
                            key={index}
                            style={styles.as_content_box}
                            activeOpacity={0.7}
                            accessibilityRole="button"
                            accessibilityState={
                                isFocused ? { selected: true } : {}
                            }
                            accessibilityLabel={
                                options.tabBarAccessibilityLabel
                            }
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
                                fill={tabStyle.color}
                            />
                            <Text style={[styles.as_button_text, tabStyle]}>
                                {currentTab.label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
                {/* <TouchableOpacity
                    style={styles.as_content_box}
                    onPress={() => Navigation.openDrawer()}
                >
                    <MenuIcon {...IconProps(20)} fill={Colors.mw_gray} />
                    <Text
                        style={[
                            styles.as_button_text,
                            { color: Colors.mw_gray },
                        ]}
                    >
                        Menu
                    </Text>
                </TouchableOpacity> */}
            </View>
        </SafeAreaView>
    );
}
