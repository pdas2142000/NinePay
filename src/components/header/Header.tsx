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

/**Types */
interface HeaderProps {
    title: string;
    children?: any;
}

/**Main Export */
const Header: React.FC<HeaderProps> = ({ title, children }) => {
    return (
        <View style={styles.np_screen_header_box}>
            <TouchableOpacity
                onPress={() => goBack()}
                style={styles.np_icon_box}
            >
                <LeftIcon {...IconProps(23)} fill={colors.np_primary} />
            </TouchableOpacity>
            <View style={styles.np_screen_header_text_box}>
                <Text style={styles.np_screen_header_text}>{title}</Text>
                {children}
            </View>
        </View>
    );
};

export default Header;
