/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React from 'react';

/**Local Import */
import { ProfileMenuStyles as styles } from './styles';
import { AccountMenuItem, ProfileMenuProps } from '../../model/profile.model';

/**Context */
import { useBiometric } from '@store/biometric/biometric.selector';

/**Components */
import ToggleSwitch from '@comp/toggle-switch';
import SectionHeader from '@comp/section-header';

/**Icons */
import RightIcon from '@svgs/angle-right.svg';

/**Styles */
import { colors, IconProps } from '@theme';

/**Main Export */
const ProfileMenu: React.FC<ProfileMenuProps> = ({
    Data,
    title,
    unreadNotificationCount = 0,
    // setModalType,
    // setIsModalVisible,
}) => {
    const { isBiometricEnabled, toggleBiometricLock } = useBiometric();

    return (
        <View>
            <SectionHeader title={title} style={styles.np_section_heading} />
            <View style={styles.np_profile_details}>
                {Data.map((item: AccountMenuItem) => {
                    const Icon = item?.icon;
                    const showUnreadCount =
                        item.type === 'notification' &&
                        unreadNotificationCount > 0;
                    return (
                        <View key={`${item.id}-${item.type}`}>
                            <TouchableOpacity
                                style={styles.np_profile_btn}
                                activeOpacity={0.5}
                                onPress={item?.onClickButton}
                                accessibilityRole="button"
                                accessibilityLabel={
                                    showUnreadCount
                                        ? `${item.menu}, ${unreadNotificationCount} unread`
                                        : item.menu
                                }
                            >
                                <View style={styles.np_profile_btn_container}>
                                    <View style={styles.np_menu_icon_box}>
                                        <Icon
                                            {...IconProps(item?.size)}
                                            fill={colors.np_primary}
                                        />
                                    </View>
                                    <Text style={styles.np_profile_btn_text}>
                                        {item?.menu}
                                    </Text>
                                </View>
                                <View style={styles.np_profile_actions}>
                                    {showUnreadCount && (
                                        <View style={styles.np_unread_badge}>
                                            <Text
                                                numberOfLines={1}
                                                style={
                                                    styles.np_unread_badge_text
                                                }
                                            >
                                                {unreadNotificationCount}
                                            </Text>
                                        </View>
                                    )}
                                    {item?.navIcon && (
                                        <View style={styles.np_direction_box}>
                                            <RightIcon
                                                {...IconProps(15)}
                                                fill={colors.np_primary}
                                            />
                                        </View>
                                    )}
                                    {item?.type === 'app_lock' && (
                                        <ToggleSwitch
                                            {...{
                                                isActive: isBiometricEnabled,
                                                onToggle: toggleBiometricLock,
                                                nagativeText: 'Off',
                                                positiveText: 'On',
                                                toggleColor: colors.np_primary,
                                            }}
                                        />
                                    )}
                                </View>
                            </TouchableOpacity>
                            {item?.isLine && (
                                <View style={styles.np_profile_line} />
                            )}
                        </View>
                    );
                })}
            </View>
        </View>
    );
};

export default ProfileMenu;
