/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';

/** Library */
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

/**Local Import */
import { customTabStyles as styles } from './styles';

/**Component */
import { colors, fonts, IconProps } from '@theme';
import { BottomScreenType } from '../../stack-navigation/navigationConfig.types';

interface CustomTabBarProps extends BottomTabBarProps {
    tabs: BottomScreenType[];
}

/**Main export */
export function CustomTabBar({ state, navigation, tabs }: CustomTabBarProps) {
    return (
        <SafeAreaView
            edges={[]}
            style={{ backgroundColor: 'transparent' }}
        >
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
    );
}
