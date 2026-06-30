import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { colors, IconProps } from '../../../../../theme';
import { ProfileMenuStyles as styles } from './styles';
import RightIcon from '@svgs/angle-right.svg';
import { navigate } from '../../../../../navigation/navigationService';
import { ProfileMenuProps } from '../../../../../models/content-models/profile/profile.model';
import { useBiometric } from '@context/BiometricContext';
import ToggleSwitch from '@comp/toggle-switch/ToggleSwitch';

const ProfileMenu: React.FC<ProfileMenuProps> = ({
    Data,
    title,
    isDenger,
    setModalType, 
    setIsModalVisible,
}) => {
    const { isBiometricEnabled, toggleBiometricLock } = useBiometric();
    const onButtonClick = (type: string, nav: any) => {
        if (isDenger) {
            setModalType(type);
            setIsModalVisible(true);
        } else {
            if (nav) {
                navigate(nav);
            } else {
                console.log('Navigation route is empty');
            }
        }
    };
    return (
        <View style={[styles.np_profile_details, isDenger && styles.np_denger]}>
            <Text
                style={[
                    styles.np_profile_details_text,
                    isDenger && styles.np_denger_text,
                ]}
            >
                {title}:
            </Text>
            {Data.map((item: any, index: number) => {
                const Icon = item?.icon;
                return (
                    <View key={index}>
                        <TouchableOpacity
                            style={styles.np_profile_btn}
                            activeOpacity={0.5}
                            onPress={() =>
                                onButtonClick(item?.type, item?.screenName)
                            }
                        >
                            <View style={styles.np_profile_btn_container}>
                                <Icon
                                    {...IconProps(item?.size)}
                                    fill={
                                        item?.isDenger
                                            ? colors.np_error
                                            : colors.np_text
                                    }
                                />
                                <Text
                                    style={[
                                        styles.np_profile_btn_text,
                                        item?.isDenger && styles.np_denger_text,
                                    ]}
                                >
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
                            <View
                                style={[
                                    styles.np_profile_line,
                                    item?.isDenger && styles.np_denger_line,
                                ]}
                            />
                        )}
                    </View>
                );
            })}
        </View>
    );
};

export default ProfileMenu;
