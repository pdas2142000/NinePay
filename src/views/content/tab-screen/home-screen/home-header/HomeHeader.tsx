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
import LanguageIcon from '@svgs/language.svg';

interface HomeHeaderProps {
    scrollValue: number;
}

/**Main Export */
const HomeHeader: React.FC<HomeHeaderProps> = ({ scrollValue }) => {
    const onNavigation = () => {
        navigate('WorkInProgress');
    };
    const shouldChangeBG = scrollValue > 148 ? true : false;
    return (
        <>
            {/* Header */}
            <View
                style={[
                    styles.np_header_container,
                    shouldChangeBG && styles.np_bg_update,
                ]}
            >
                {/* Left */}
                <View style={styles.np_header_left_box}>
                    <View style={styles.np_image_box}>
                        <ImageBox source={require('@images/man.jpg')} />
                    </View>
                    <Text
                        style={[
                            styles.np_header_name,
                            shouldChangeBG && styles.np_bg_update_text,
                        ]}
                    >
                        HI,{' '}
                        <Text style={{ color: colors.np_orange }}>PRATIK</Text>
                    </Text>
                </View>
                {/* Right */}
                <View style={styles.np_header_right_box}>
                    <TouchableOpacity
                        onPress={onNavigation}
                        activeOpacity={0.8}
                        style={[
                            styles.np_btn_box,
                            shouldChangeBG && styles.bp_bg_update_icon_box,
                        ]}
                    >
                        <LanguageIcon
                            {...IconProps(18)}
                            fill={
                                shouldChangeBG
                                    ? colors.np_primary
                                    : colors.np_white
                            }
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={onNavigation}
                        activeOpacity={0.8}
                        style={[
                            styles.np_btn_box,
                            shouldChangeBG && styles.bp_bg_update_icon_box,
                        ]}
                    >
                        <SupportIcon
                            {...IconProps(18)}
                            fill={
                                shouldChangeBG
                                    ? colors.np_primary
                                    : colors.np_white
                            }
                        />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={onNavigation}
                        activeOpacity={0.8}
                        style={[
                            styles.np_btn_box,
                            shouldChangeBG && styles.bp_bg_update_icon_box,
                        ]}
                    >
                        <BellIcon
                            {...IconProps(18)}
                            fill={
                                shouldChangeBG
                                    ? colors.np_primary
                                    : colors.np_white
                            }
                        />
                    </TouchableOpacity>
                </View>
            </View>
        </>
    );
};

export default HomeHeader;
