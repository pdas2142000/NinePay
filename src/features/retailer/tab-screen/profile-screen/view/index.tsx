/**React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/**Library */
import LinearGradient from 'react-native-linear-gradient';

/**Local Import */
import { ProfileScreenStyles as styles } from './styles';
import ProfileMenu from './profile-menu/ProfileMenu';
import {
    AccountMenuData,
    LegalData,
    SupportData,
} from '../helper/profile.helper';
import useProfileViewModel from '../viewmodel/useProfileViewModel';
import ProfileSkeleton from './profile-skeleton/ProfileSkeleton';

/**Components */
import Pulse from '@comp/pulse';
import Spinner from '@comp/spinner';
import ImageBox from '@comp/image-box';
import { ContentLayout } from '@layout';
import ActionInfo from '@comp/action-info';
import AnimateView from '@comp/animate-view';
import ActionModal from '@comp/action-modal';
import StatusButton from '@comp/status-button';

/**Icons */
import UserShopIcon from '@svgs/user-shop.svg';
import UserIdIcon from '@svgs/id-badge.svg';

/**Styles */
import { colors, IconProps } from '@theme';
import Button from '@comp/button';
import { useToast } from '@store/toast/toast.selector';

/**Main Export */
const ProfileScreen: React.FC = () => {
    const {
        isModalVisible,
        setIsModalVisible,
        setModalType,
        scrollY,
        onScroll,
        scrollRef,
        userData,
        onRefresh,
        refreshing,
        userProfileData,
        isLoading,
        handleLogout,
        isLogoutLoading,
        profileImage,
        isProfileImageLoading,
        appVersion,
    } = useProfileViewModel();
    const { showToast } = useToast();

    return (
        <>
            <ContentLayout
                {...{
                    screenName: 'Profile',
                    onScroll: onScroll,
                    scrollY: scrollY,
                    scrollRef: scrollRef,
                    refreshing: refreshing,
                    onRefresh: onRefresh,
                    enableRefresh: true,
                    headerChildren: (
                        <Text style={styles.np_app_version_text}>
                            App Version: {appVersion}
                        </Text>
                    ),
                }}
            >
                {isLoading ? (
                    <ProfileSkeleton />
                ) : (
                    <View style={styles.np_content}>
                        <View style={styles.np_profile_banner}>
                            <LinearGradient
                                colors={['#070D5B', '#252C7B', '#5558E8']}
                                locations={[0, 0.58, 1]}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                style={styles.np_profile_banner_image}
                            >
                                <View style={styles.np_decor_circle_one} />
                                <View style={styles.np_decor_circle_two} />
                                <View style={styles.np_decor_orbit}>
                                    <View style={styles.np_decor_orbit_inner} />
                                </View>
                                <View style={styles.np_decor_dots}>
                                    {Array.from({ length: 6 }, (_, index) => (
                                        <View
                                            key={index}
                                            style={styles.np_decor_dot}
                                        />
                                    ))}
                                </View>
                                <LinearGradient
                                    colors={[
                                        'rgba(255,255,255,0)',
                                        'rgba(255,255,255,0.10)',
                                        'rgba(255,255,255,0)',
                                    ]}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.np_banner_shine}
                                />
                                <View style={styles.np_banner_top}>
                                    <View style={styles.np_profile_image_frame}>
                                        <View style={styles.np_profile_image}>
                                            {isProfileImageLoading ? (
                                                <Spinner size={24} />
                                            ) : (
                                                <ImageBox
                                                    source={
                                                        profileImage ||
                                                        require('@images/user.png')
                                                    }
                                                    resizeMode="cover"
                                                />
                                            )}
                                        </View>
                                        <View
                                            style={styles.np_profile_online_dot}
                                        />
                                    </View>
                                    <View
                                        style={styles.np_profile_info_container}
                                    >
                                        <Text
                                            style={styles.np_profile_name}
                                            numberOfLines={1}
                                        >
                                            {userData.userName || ''}
                                        </Text>
                                        <Text
                                            style={styles.np_profile_email}
                                            numberOfLines={1}
                                        >
                                            {userData.userEmail || ''}
                                        </Text>
                                        <View
                                            style={styles.np_status_container}
                                        >
                                            <Pulse
                                                size={5}
                                                color={colors.np_green_light}
                                                duration={1500}
                                            />
                                            <Text style={styles.np_status_text}>
                                                {userData.userRole?.toLocaleLowerCase() ||
                                                    '--'}
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                                <View style={styles.np_banner_bottom}>
                                    <View style={styles.np_shop_info_wrapper}>
                                        <View
                                            style={
                                                styles.np_shop_info_container
                                            }
                                        >
                                            <UserIdIcon
                                                {...IconProps(13)}
                                                fill={colors.np_white}
                                            />
                                            <Text
                                                style={[
                                                    styles.np_shop_name,
                                                    {
                                                        textTransform:
                                                            'uppercase',
                                                    },
                                                ]}
                                                numberOfLines={1}
                                                selectable
                                            >
                                                {userData.userDisplayId || ''}
                                            </Text>
                                        </View>
                                        {userProfileData?.businessName && (
                                            <View
                                                style={
                                                    styles.np_shop_info_container
                                                }
                                            >
                                                <UserShopIcon
                                                    {...IconProps(13)}
                                                    fill={colors.np_white}
                                                />
                                                <Text
                                                    style={styles.np_shop_name}
                                                    numberOfLines={1}
                                                >
                                                    {userProfileData?.businessName ||
                                                        '--'}
                                                </Text>
                                            </View>
                                        )}
                                    </View>
                                </View>
                            </LinearGradient>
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
                                    Data: LegalData,
                                    title: 'Legal',
                                }}
                            />
                        </View>
                        <StatusButton
                            {...{
                                onPress: () => {
                                    setModalType('logout');
                                    setIsModalVisible(true);
                                },
                                Color: colors.np_error + '12',
                                textColor: colors.np_error,
                                text: 'Log Out',
                            }}
                        />
                        <Button
                            {...{
                                title: 'Test Toast',
                                onPress: () => {
                                    showToast('success', 'Test Toast');
                                },
                            }}
                        />
                    </View>
                )}
            </ContentLayout>
            <ActionModal
                {...{
                    isModalVisible,
                    setIsModalVisible,
                    header: 'Logout Account',
                    onCloseModal: () => setIsModalVisible(false),
                    isModalCenter: false,
                }}
            >
                <AnimateView
                    delay={0}
                    duration={350}
                    translateY={40}
                    initialScale={0.92}
                    scale={1}
                >
                    <ActionInfo
                        {...{
                            setIsCloseModal: setIsModalVisible,
                            onClick: handleLogout,
                            title: 'Are you sure you want to logout?',
                            description:
                                'You will be signed out of your account and can sign in again anytime to continue using the app.',
                            isLoading: isLogoutLoading,
                        }}
                    />
                </AnimateView>
            </ActionModal>
        </>
    );
};

export default ProfileScreen;
