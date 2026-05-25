import {
    ImageBackground,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import React, { useState } from 'react';
import { ProfileScreenStyles as styles } from './styles';
import ProfileMenu from './profile-menu/ProfileMenu';
import { AccountMenuData, DangerZoneData, SupportData } from './helper';
import ImageBox from '../../../../components/image-box/ImageBox';
import UserShopIcon from '@svgs/user_shop.svg';
import UserIdIcon from '@svgs/id-badge.svg';
import { colors, IconProps } from '../../../../theme';
import Pulse from '../../../../components/pluse/Pluse';
import ActionModal from '../../../../components/action-modal/ActionModal';
import { useAuth } from '../../../../context/auth-context/AuthContext';

const ProfileScreen: React.FC = () => {
    const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
    const [modalType, setModalType] = useState<string>('');

    const { logout } = useAuth();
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
                                isDenger: true,
                                setModalType,
                                setIsModalVisible,
                            }}
                        />
                    </View>
                </View>
            </ScrollView>
            <ActionModal
                {...{
                    isModalVisible: isModalVisible,
                    setIsModalVisible: setIsModalVisible,
                    header:
                        modalType === 'logout'
                            ? 'Logout Account'
                            : 'Delete Account',
                    onCloseModal: () => setIsModalVisible(false),
                    isModalCenter: false,
                }}
            >
                <View style={styles.modalContent}>
                    <Text style={styles.modalTitle}>
                        {modalType === 'logout'
                            ? 'Are you sure you want to sign out?'
                            : 'Are you sure you want to delete your account?'}
                    </Text>

                    <Text style={styles.modalDescription}>
                        {modalType === 'logout'
                            ? 'You will be signed out of your account and can sign in again anytime to continue using the app.'
                            : 'Deleting your account will permanently remove all your information and you won’t be able to recover it later.'}
                    </Text>

                    <View style={styles.modalButtonContainer}>
                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={() => setIsModalVisible(false)}
                        >
                            <Text style={styles.cancelButtonText}>Cancel</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.actionButton,
                                {
                                    backgroundColor:
                                        modalType === 'logout'
                                            ? colors.np_primary
                                            : colors.np_error,
                                },
                            ]}
                            onPress={() => {
                                if (modalType === 'logout') {
                                    logout();
                                } else {
                                    logout();
                                }
                            }}
                        >
                            <Text style={styles.actionButtonText}>
                                {modalType === 'logout'
                                    ? 'Log Out'
                                    : 'Delete Account'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ActionModal>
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
