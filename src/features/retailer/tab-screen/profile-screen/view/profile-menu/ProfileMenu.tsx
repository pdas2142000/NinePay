import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { colors, IconProps } from '@theme';
import { ProfileMenuStyles as styles } from './styles';
import RightIcon from '@svgs/angle-right.svg';
import { AccountMenuItem, ProfileMenuProps } from '../../model/profile.model';
import { useBiometric } from '@store/biometric/biometric.selector';
import ToggleSwitch from '@comp/toggle-switch';

const ProfileMenu: React.FC<ProfileMenuProps> = ({
    Data,
    title,
    // setModalType,
    // setIsModalVisible,
}) => {
    const { isBiometricEnabled, toggleBiometricLock } = useBiometric();

    return (
        <View>
            <View style={styles.np_section_heading}>
                <View style={styles.np_heading_accent} />
                <Text style={styles.np_profile_details_text}>{title}</Text>
            </View>
            <View style={styles.np_profile_details}>
                {Data.map((item: AccountMenuItem) => {
                    const Icon = item?.icon;
                    return (
                        <View key={`${item.id}-${item.type}`}>
                            <TouchableOpacity
                                style={styles.np_profile_btn}
                                activeOpacity={0.5}
                                onPress={item?.onClickButton}
                                accessibilityRole="button"
                                accessibilityLabel={item.menu}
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
                            </TouchableOpacity>
                            {item?.isLine && (
                                <View style={[styles.np_profile_line]} />
                            )}
                        </View>
                    );
                })}
            </View>
        </View>
    );
};

export default ProfileMenu;
