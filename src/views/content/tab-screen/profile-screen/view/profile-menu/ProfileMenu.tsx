import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { colors, IconProps } from '../../../../../../theme';
import { ProfileMenuStyles as styles } from './styles';
import RightIcon from '@svgs/angle-right.svg';
import {
    AccountMenuItem,
    ProfileMenuProps,
} from '../../../../../../models/content-models/profile/profile.model';
import { useBiometric } from '@store/biometric/biometric.selector';
import ToggleSwitch from '@comp/toggle-switch/ToggleSwitch';

const ProfileMenu: React.FC<ProfileMenuProps> = ({
    Data,
    title,
    // setModalType,
    // setIsModalVisible,
}) => {
    const { isBiometricEnabled, toggleBiometricLock } = useBiometric();

    return (
        <View style={[styles.np_profile_details]}>
            <Text style={[styles.np_profile_details_text]}>{title}:</Text>
            {Data.map((item: AccountMenuItem, index: number) => {
                const Icon = item?.icon;
                return (
                    <View key={index}>
                        <TouchableOpacity
                            style={styles.np_profile_btn}
                            activeOpacity={0.5}
                            onPress={item?.onClickButton}
                        >
                            <View style={styles.np_profile_btn_container}>
                                <Icon
                                    {...IconProps(item?.size)}
                                    fill={colors.np_text}
                                />
                                <Text style={styles.np_profile_btn_text}>
                                    {item?.menu}
                                </Text>
                            </View>
                            {item?.navIcon && (
                                <View style={styles.np_direction_box}>
                                    <RightIcon
                                        {...IconProps(18)}
                                        fill={colors.np_text}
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
    );
};

export default ProfileMenu;
