/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/*Local Import*/
import { HomeHeaderStyles as styles } from './HomeHeaderStyles';
import { colors, IconProps } from '../../../../../theme';
import { navigate } from '../../../../../navigation/navigationService';

/**Components */
import ImageBox from '../../../../../components/image-box/ImageBox';

/**Svgs */
import SupportIcon from '@svgs/support.svg';
import BellIcon from '@svgs/bell.svg';

/**Main Export */
const HomeHeader: React.FC = () => {
    const onNavigation = () => {
        navigate('WorkInProgress');
    };
    return (
        <>
            {/* Header */}
            <View style={[styles.np_header_container]}>
                {/* Left */}
                <View style={styles.np_header_left_box}>
                    <View style={styles.np_image_box}>
                        <ImageBox source={require('@images/user.png')} />
                    </View>
                    <Text style={styles.np_header_name}>
                        HI,{' '}
                        <Text style={{ color: colors.np_orange }}>PRATIK</Text>
                    </Text>
                </View>

                {/* Right */}
                <View style={styles.np_header_right_box}>
                    <TouchableOpacity
                        onPress={onNavigation}
                        activeOpacity={0.8}
                        style={styles.np_btn_box}
                    >
                        <SupportIcon
                            {...IconProps(18)}
                            fill={colors.np_primary}
                        />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={onNavigation}
                        activeOpacity={0.8}
                        style={styles.np_btn_box}
                    >
                        <BellIcon {...IconProps(18)} fill={colors.np_primary} />
                    </TouchableOpacity>
                </View>
            </View>
        </>
    );
};

export default HomeHeader;
