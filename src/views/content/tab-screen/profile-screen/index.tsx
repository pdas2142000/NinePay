import { ImageBackground, ScrollView, Text, View } from 'react-native';
import React from 'react';
import { ProfileScreenStyles as styles } from './styles';
import ProfileMenu from './profile-menu/ProfileMenu';
import { AccountMenuData, DangerZoneData, SupportData } from './helper';
import ImageBox from '../../../../components/image-box/ImageBox';
import UserShopIcon from '@svgs/user_shop.svg';
import UserIdIcon from '@svgs/id-badge.svg';
import { colors, IconProps } from '../../../../theme';
import Pulse from '../../../../components/pluse/Pluse';

const ProfileScreen: React.FC = () => {
    return (
        <View style={styles.np_container}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.np_scroll_view_container}
            >
                <View style={styles.np_content}>
                    <Text style={styles.np_title}>Profile</Text>
                    <View style={styles.np_profile_banner}>
                        <ImageBackground
                            source={require('@images/profile_bg.png')} // your image path
                            resizeMode="stretch"
                            style={styles.np_profile_banner_image}
                        >
                            <View style={styles.np_banner_top}>
                                <View style={styles.np_profile_image}>
                                    <ImageBox
                                        {...{
                                            source: require('@images/man.jpg'),
                                            resizeMode: 'cover',
                                        }}
                                    />
                                </View>
                                <View style={styles.np_profile_info_container}>
                                    <Text style={styles.np_profile_name}>
                                        Pratik kumar das
                                    </Text>
                                    <Text style={styles.np_profile_email}>
                                        Pdas2142000@gmail.com
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.np_banner_bottom}>
                                <View style={styles.np_shop_info_wrapper}>
                                    <View style={styles.np_shop_info_container}>
                                        <UserShopIcon
                                            {...IconProps(13)}
                                            fill={colors.np_white}
                                        />
                                        <Text style={styles.np_shop_name}>
                                            Sunrise Super Shop
                                        </Text>
                                    </View>
                                    <View style={styles.np_shop_info_container}>
                                        <UserIdIcon
                                            {...IconProps(13)}
                                            fill={colors.np_white}
                                        />
                                        <Text style={styles.np_shop_name}>
                                            SHP1000002
                                        </Text>
                                    </View>
                                </View>
                                <View style={styles.np_status_container}>
                                    <Pulse
                                        {...{
                                            size: 6,
                                            color: colors.np_green_light,
                                            duration: 1500,
                                        }}
                                    />
                                    <Text style={styles.np_status_text}>
                                        Retailler
                                    </Text>
                                </View>
                            </View>
                        </ImageBackground>
                    </View>
                    <View style={styles.np_menu_container}>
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
                        <ProfileMenu
                            {...{
                                Data: DangerZoneData,
                                title: 'Danger Zone',
                                isDenger:true
                            }}
                        />
                    </View>
                </View>
            </ScrollView>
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
