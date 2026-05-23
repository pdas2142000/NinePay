import { Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { ProfileScreenStyles as styles } from './styles';
import LeftIcon from '@svgs/left.svg';
import { colors, IconProps } from '../../../../theme';
import { goBack } from '../../../../navigation/navigationService';
import ProfileMenu from './profile-menu/ProfileMenu';
import { AccountMenuData, SupportData } from './helper';
import ImageBox from '../../../../components/image-box/ImageBox';

const ProfileScreen: React.FC = () => {
    return (
        <View style={styles.np_container}>
            <View style={styles.mw_container}>
                <View style={styles.mw_content}>
                    <TouchableOpacity
                        style={styles.mw_back_button}
                        onPress={() => goBack()}
                    >
                        <LeftIcon {...IconProps(18)} fill={colors.np_primary} />
                    </TouchableOpacity>
                    <View style={styles.mw_profile_info_container}>
                        <View style={styles.mw_profile_banner}>
                            <View style={styles.mw_profile_image}>
                                <ImageBox
                                    {...{
                                        source: require('@images/man.jpg'),
                                        resizeMode: 'cover',
                                    }}
                                />
                            </View>
                            <View style={styles.mw_profile_info}>
                                <Text style={styles.mw_profile_name}>
                                    Pratik
                                </Text>
                                <Text style={styles.mw_profile_email}>
                                    pdas2142000@gmail.com
                                </Text>
                            </View>
                        </View>
                        <ProfileMenu
                            {...{
                                Data: AccountMenuData,
                                title: 'Account',
                            }}
                        />
                        <ProfileMenu
                            {...{
                                Data: SupportData,
                                title: 'Support',
                            }}
                        />
                    </View>
                </View>
            </View>
        </View>
    );
};

export default ProfileScreen;

// https://cdn.pixabay.com/photo/2016/11/21/12/42/beard-1845166_1280.jpg

// GENERAL
// - Profile Details
// - Shop Details
// - Notification
// - Language

// SUPPORT
// - Help & Support
// - FAQ
// - Contact Us
// - Privacy Policy
// - Terms & Conditions
// - About App

// DANGER ZONE
// - Logout
// - Delete Account
