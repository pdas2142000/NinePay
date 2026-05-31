/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';

/**Liabary */
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

/**Local Import */
import { CustomTabstyles as styles } from './styles';

/**Component */
import AnimateView from '../../../components/common/animate-view/AnimateView';
import { colors, fonts, IconProps } from '../../../theme';
import { BottomTabScreens } from '../../helper';

/**Main export */
export function MyTabBar({ state, navigation }: BottomTabBarProps) {
    return (
        <SafeAreaView style={{ backgroundColor: 'transparent' }}>
            <AnimateView
                translateY={80}
                initialScale={0.95}
                scale={1}
                duration={700}
                style={{ backgroundColor: colors.np_white }}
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

                        const currentTab = BottomTabScreens.find(
                            (tab) => tab.name === route.name,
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
            </AnimateView>
        </SafeAreaView>
    );
}
