import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { colors, IconProps } from '../../../../../theme';
import { ProfileMenuStyles as styles } from './styles';
import RightIcon from '@svgs/angle-right.svg';

type ProfileMenuProps = {
    Data: any;
    title: string;
    isDenger?: boolean;
};

const ProfileMenu: React.FC<ProfileMenuProps> = ({ Data, title, isDenger }) => {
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

            {Data.map((item: any) => {
                const Icon = item?.icon;
                return (
                    <View key={item?.id}>
                        <TouchableOpacity
                            style={styles.np_profile_btn}
                            activeOpacity={0.5}
                            // onPress={() => navigate(item?.screen)}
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
