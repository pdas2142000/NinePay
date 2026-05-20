/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/**Local Import */
import { HeaderStyles as styles } from './styles';
import { colors, IconProps } from '../../theme';

/**Services */
import { goBack } from '../../navigation/navigationService';

/**Icons */
import LeftIcon from '@svgs/left.svg';
import AnimateView from '../animate-view/AnimateView';

/**Types */
interface HeaderProps {
    title: string;
    subText?: string;
}

/**Main Export */
const Header: React.FC<HeaderProps> = ({ title, subText }) => {
    return (
        <View style={styles.np_screen_header_box}>
            <AnimateView
                {...{
                    translateX: -20,
                    duration: 400,
                    delay: 150,
                }}
            >
                <TouchableOpacity
                    onPress={() => goBack()}
                    style={styles.np_icon_box}
                >
                    <LeftIcon {...IconProps(23)} fill={colors.np_primary} />
                </TouchableOpacity>
            </AnimateView>
            <View style={styles.np_screen_header_text_box}>
                <AnimateView
                    {...{
                        translateY: 10,
                        duration: 450,
                        delay: 250,
                    }}
                >
                    <Text style={styles.np_screen_header_text}>{title}</Text>
                </AnimateView>

                {subText && (
                    <AnimateView
                        {...{
                            translateY: 10,
                            duration: 450,
                            delay: 250,
                        }}
                    >
                        <Text style={styles.np_screen_header_sub_text}>
                            {subText}
                        </Text>
                    </AnimateView>
                )}
            </View>
        </View>
    );
};

export default Header;
