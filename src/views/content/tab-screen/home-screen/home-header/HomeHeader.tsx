import { View, Text } from 'react-native';
import React from 'react';
import { HomeHeaderStyles as styles } from './HomeHeaderStyles';
import ImageBox from '../../../../../components/image-box/ImageBox';
import SupportIcon from '@svgs/support.svg';
import BellIcon from '@svgs/bell.svg';
import { colors, IconProps } from '../../../../../theme';

const HomeHeader: React.FC = () => {
    return (
        <>
            {/* Header */}
            <View style={[styles.np_header_container]}>
                {/* Left */}
                <View style={styles.np_header_left_box}>
                    <View style={styles.np_image_box}>
                        <ImageBox source={require('@images/user.png')} />
                    </View>

                    <Text style={styles.np_header_name}>HI, PRATIK</Text>
                </View>

                {/* Right */}
                <View style={styles.np_header_right_box}>
                    <View style={styles.np_btn_box}>
                        <SupportIcon
                            {...IconProps(18)}
                            fill={colors.np_primary}
                        />
                    </View>

                    <View style={styles.np_btn_box}>
                        <BellIcon {...IconProps(18)} fill={colors.np_primary} />
                    </View>
                </View>
            </View>
        </>
    );
};

export default HomeHeader;
