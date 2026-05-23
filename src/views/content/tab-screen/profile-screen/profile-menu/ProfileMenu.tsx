import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { colors, IconProps } from '../../../../../theme';
import { navigate } from '../../../../../navigation/navigationService';
import { ProfileMenuStyles as styles } from './styles';
import RightIcon from '@svgs/right.svg';

type ProfileMenuProps = {
    Data: any;
    title: string;
};

const ProfileMenu: React.FC<ProfileMenuProps> = ({ Data, title }) => {
    return (
        <View style={styles.mw_profile_details}>
            <Text style={styles.mw_profile_details_text}>{title}:</Text>

            {Data.map((item: any) => {
                const Icon = item?.icon;
                return (
                    <View key={item?.id}>
                        <TouchableOpacity
                            style={styles.mw_profile_btn}
                            activeOpacity={0.5}
                            onPress={() => navigate(item?.screen)}
                        >
                            <View style={styles.mw_profile_btn_container}>
                                <Icon
                                    {...IconProps(item?.size)}
                                    fill={colors.np_primary}
                                />

                                <Text style={styles.mw_profile_btn_text}>
                                    {item?.menu}
                                </Text>
                            </View>

                            <View style={styles.mw_direction_box}>
                                <RightIcon
                                    {...IconProps(18)}
                                    fill={colors.np_primary}
                                />
                            </View>
                        </TouchableOpacity>
                        {item?.isLine && (
                            <View style={styles.mw_profile_line} />
                        )}
                    </View>
                );
            })}
        </View>
    );
};

export default ProfileMenu;
