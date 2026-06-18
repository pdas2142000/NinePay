/**React Imports */
import { ImageBackground, Text, View } from 'react-native';
import React from 'react';

/*Local Import*/
import { ProfileScreenStyles as styles } from './styles';
import ProfileMenu from './profile-menu/ProfileMenu';
import { AccountMenuData, SupportData } from './helper';
import { colors, IconProps } from '../../../../theme';
import AnimateView from '../../../../components/common/animate-view/AnimateView';
import useProfileViewModels from '../../../../viewmodels/content-viewmodels/useProfileViewModels';
import ProfileSkeleton from './profile-skeleton/ProfileSkeleton';

/**Components */
import ImageBox from '@comp/image-box/ImageBox';
import Pulse from '@comp/pluse/Pluse';
import ActionModal from '@comp/action-modal/ActionModal';
import StatusButton from '@comp/status-button/StatusButton';
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';

/**Icons */
import UserShopIcon from '@svgs/user_shop.svg';
import UserIdIcon from '@svgs/id-badge.svg';
import ActionInfo from '@comp/action-info/ActionInfo';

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
        logout,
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
                }}
            >
                {isLoading ? (
                    <ProfileSkeleton />
                ) : (
                    <View style={styles.np_content}>
                        <AnimateView
                            delay={120}
                            duration={650}
                            translateY={25}
                            initialScale={0.94}
                            style={styles.np_profile_banner}
                        >
                            <ImageBackground
                                source={require('@images/profile_bg.png')}
                                resizeMode="stretch"
                                style={styles.np_profile_banner_image}
                            >
                                <View style={styles.np_banner_top}>
                                    <AnimateView
                                        delay={250}
                                        duration={500}
                                        scale={1}
                                        initialScale={0.7}
                                    >
                                        <View style={styles.np_profile_image}>
                                            <ImageBox
                                                {...{
                                                    source: require('@images/user.png'),
                                                    resizeMode: 'cover',
                                                }}
                                            />
                                        </View>
                                    </AnimateView>
                                    <AnimateView
                                        delay={320}
                                        duration={500}
                                        translateX={20}
                                    >
                                        <View
                                            style={
                                                styles.np_profile_info_container
                                            }
                                        >
                                            <Text
                                                style={styles.np_profile_name}
                                            >
                                                {userData.userName || ''}
                                            </Text>
                                            <Text
                                                style={styles.np_profile_email}
                                            >
                                                {userData.userEmail || ''}
                                            </Text>
                                        </View>
                                    </AnimateView>
                                </View>
                                <AnimateView
                                    delay={420}
                                    duration={500}
                                    translateY={15}
                                    style={styles.np_banner_bottom}
                                >
                                    <AnimateView
                                        delay={520}
                                        duration={450}
                                        translateX={-15}
                                    >
                                        <View
                                            style={styles.np_shop_info_wrapper}
                                        >
                                            <AnimateView
                                                delay={620}
                                                duration={400}
                                                translateY={10}
                                            >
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
                                                        style={
                                                            styles.np_shop_name
                                                        }
                                                    >
                                                        {userProfileData?.businessName ||
                                                            '--'}
                                                    </Text>
                                                </View>
                                            </AnimateView>

                                            <AnimateView
                                                delay={720}
                                                duration={400}
                                                translateY={10}
                                            >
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
                                                        {userData.userDisplayId ||
                                                            ''}
                                                    </Text>
                                                </View>
                                            </AnimateView>
                                        </View>
                                    </AnimateView>

                                    {/* STATUS */}
                                    <AnimateView
                                        delay={820}
                                        duration={450}
                                        translateX={15}
                                        initialScale={0.9}
                                    >
                                        <View
                                            style={styles.np_status_container}
                                        >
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
                                    </AnimateView>
                                </AnimateView>
                            </ImageBackground>
                        </AnimateView>
                        <View style={styles.np_menu_container}>
                            <AnimateView
                                delay={500}
                                duration={550}
                                translateY={20}
                            >
                                <ProfileMenu
                                    {...{
                                        Data: AccountMenuData,
                                        title: 'Account',
                                    }}
                                />
                            </AnimateView>
                            <AnimateView
                                delay={650}
                                duration={550}
                                translateY={20}
                            >
                                <ProfileMenu
                                    {...{
                                        Data: SupportData,
                                        title: 'Support',
                                    }}
                                />
                            </AnimateView>
                        </View>
                        <AnimateView
                            delay={800}
                            duration={550}
                            translateY={25}
                            initialScale={0.9}
                        >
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
                        </AnimateView>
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
                            onClick: () => logout(),
                            title: 'Are you sure you want to logout?',
                            description:
                                'You will be signed out of your account and can sign in again anytime to continue using the app.',
                        }}
                    />
                </AnimateView>
            </ActionModal>
        </>
    );
};

export default ProfileScreen;
