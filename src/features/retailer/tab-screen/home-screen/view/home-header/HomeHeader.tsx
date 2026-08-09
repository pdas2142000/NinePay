/**React Imports */
import { View, TouchableOpacity, Pressable } from 'react-native';
import React from 'react';

/*Local Import*/
import { HomeHeaderStyles as styles } from './HomeHeaderStyles';
import { colors, IconProps } from '../../../../../../theme';
import { navigate } from '../../../../../../navigation/navigationService';

/**Components */
import ImageBox from '@comp/image-box/ImageBox';

/**Icons*/
import SupportIcon from '@svgs/support.svg';
import BellIcon from '@svgs/bell.svg';
import LanguageIcon from '@svgs/language.svg';

/**Liabary*/
import Animated, {
    interpolateColor,
    useAnimatedStyle,
} from 'react-native-reanimated';
import { useAuth } from '@store/auth-session/authSession.selector';
import { useUserKycDetails } from '@features/retailer/tab-screen/profile-screen/api/profile.query';
import { useGetSingleDocument } from '@services/content/user-profile/userProfile.query';
import combineLoading from '../../../../../../utils/combineLoading';
import Spinner from '@comp/spinner/Spinner';

interface HomeHeaderProps {
    scrollY: any;
}

/**Main Export */
const HomeHeader: React.FC<HomeHeaderProps> = ({ scrollY }) => {
    /**
     * Text Color Animation
     */
    const animatedTextStyle = useAnimatedStyle(() => {
        return {
            color: interpolateColor(
                scrollY.value,
                [0, 10],
                [colors.np_white, colors.np_primary],
            ),
        };
    });

    const { extractUserData, userId } = useAuth();
    const username = extractUserData()?.name;
    const firstName = username?.trim().split(/\s+/)[0] || '';

    const { data: userKycDetails, isLoading: kycLoading } =
        useUserKycDetails(userId);

    const profileDocumentId = userKycDetails?.documents?.find(
        (doc) => doc.documentType === 'SELFIE',
    )?.documentId;

    const { data: profileImage, isLoading: profileImageLoading } =
        useGetSingleDocument(profileDocumentId ?? '');

    const isProfileImageLoading = combineLoading(
        kycLoading,
        profileImageLoading,
    );

    return (
        <Animated.View style={[styles.np_header_container]}>
            {/* Left */}
            <Pressable
                style={styles.np_header_left_box}
                onPress={() => navigate('ProfileScreen')}
            >
                <View style={styles.np_image_box}>
                    {isProfileImageLoading ? (
                        <Spinner
                            {...{
                                size: 20,
                            }}
                        />
                    ) : (
                        <ImageBox
                            {...{
                                source: profileImage,
                                resizeMode: 'cover',
                                fallbackSource: require('@images/user.png'),
                            }}
                        />
                    )}
                </View>
                <Animated.Text
                    style={[styles.np_header_name, animatedTextStyle]}
                >
                    HI,{' '}
                    <Animated.Text
                        style={{
                            color: colors.np_orange,
                        }}
                    >
                        {firstName} {''}
                    </Animated.Text>
                </Animated.Text>
            </Pressable>
            <View style={styles.np_header_right_box}>
                <TouchableOpacity
                    activeOpacity={0.8}
                    // onPress={onNavigation}
                    style={[styles.np_btn_box]}
                >
                    <LanguageIcon {...IconProps(18)} fill={colors.np_primary} />
                </TouchableOpacity>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => navigate('ContactUsScreen')}
                    style={[styles.np_btn_box]}
                >
                    <SupportIcon {...IconProps(18)} fill={colors.np_primary} />
                </TouchableOpacity>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => navigate('NotificationScreen')}
                    style={[styles.np_btn_box]}
                >
                    <BellIcon {...IconProps(18)} fill={colors.np_primary} />
                </TouchableOpacity>
            </View>
        </Animated.View>
    );
};

export default HomeHeader;
