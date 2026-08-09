/**React Imports */
import { ImageBackground, Text, View } from 'react-native';
import React from 'react';

/*Local Import*/
import { ProfileScreenStyles as styles } from './styles';
import ProfileMenu from './profile-menu/ProfileMenu';
import {
    AccountMenuData,
    LegalData,
    SupportData,
} from '../helper/profile.helper';
import { colors, IconProps } from '../../../../../theme';
import useProfileViewModels from '../viewmodel/useProfileViewModels';
import ProfileSkeleton from './profile-skeleton/ProfileSkeleton';

/**Components */
import ImageBox from '@comp/image-box/ImageBox';
import Pulse from '@comp/pluse/Pluse';
import ActionModal from '@comp/action-modal/ActionModal';
import StatusButton from '@comp/status-button/StatusButton';
import AnimateView from '@comp/animate-view/AnimateView';
import ContentLayout from '../../../../../components/layout/content-layout/ContentLayout';

/**Icons */
import UserShopIcon from '@svgs/user_shop.svg';
import UserIdIcon from '@svgs/id-badge.svg';
import ActionInfo from '@comp/action-info/ActionInfo';
import Spinner from '@comp/spinner/Spinner';

/**Main Export*/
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
    } = useProfileViewModels();

    return (
        <>
            <ContentLayout
                {...{
                    screenName: 'Profile',
                    onScroll: onScroll,
                    scrollY: scrollY,
                    scrollRef: scrollRef,
                    isScrollWhenLoading: isLoading,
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
                            <ImageBackground
                                source={require('@images/profile_bg.png')}
                                resizeMode="stretch"
                                style={styles.np_profile_banner_image}
                            >
                                <View style={styles.np_banner_top}>
                                    <View style={styles.np_profile_image}>
                                        {isProfileImageLoading ? (
                                            <Spinner
                                                {...{
                                                    size: 24,
                                                }}
                                            />
                                        ) : (
                                            <ImageBox
                                                {...{
                                                    source:
                                                        profileImage ||
                                                        require('@images/user.png'),
                                                    resizeMode: 'cover',
                                                }}
                                            />
                                        )}
                                    </View>
                                    <View
                                        style={styles.np_profile_info_container}
                                    >
                                        <Text style={styles.np_profile_name}>
                                            {userData.userName || ''}
                                        </Text>
                                        <Text style={styles.np_profile_email}>
                                            {userData.userEmail || ''}
                                        </Text>
                                    </View>
                                </View>
                                <View style={styles.np_banner_bottom}>
                                    <View style={styles.np_shop_info_wrapper}>
                                        <View
                                            style={
                                                styles.np_shop_info_container
                                            }
                                        >
                                            <UserShopIcon
                                                {...IconProps(13)}
                                                fill={colors.np_white}
                                            />
                                            <Text style={styles.np_shop_name}>
                                                {userProfileData?.businessName ||
                                                    '--'}
                                            </Text>
                                        </View>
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
                                            >
                                                {userData.userDisplayId || ''}
                                            </Text>
                                        </View>
                                    </View>
                                    {/* STATUS */}
                                    <View style={styles.np_status_container}>
                                        <Pulse
                                            size={6}
                                            color={colors.np_green_light}
                                            duration={1500}
                                        />
                                        <Text style={styles.np_status_text}>
                                            {userData.userRole?.toLocaleLowerCase() ||
                                                '--'}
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
