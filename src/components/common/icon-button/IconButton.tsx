/**React Imports */
import {
    TouchableOpacity,
    StyleSheet,
    ViewStyle,
    StyleProp,
    TouchableOpacityProps,
} from 'react-native';
import React from 'react';

/**Local Import */
import { colors, ms } from '../../../theme';

/**Types */
interface IconButtonProps extends TouchableOpacityProps {
    children: React.ReactNode;
    btnStyles?: StyleProp<ViewStyle>;
}

/**Main Export */
const IconButton: React.FC<IconButtonProps> = ({
    children,
    btnStyles = styles.np_button_color,
    ...props
}) => {
    return (
        <TouchableOpacity
            style={[styles.np_button, btnStyles]}
            activeOpacity={0.8}
            {...props}
        >
            {children}
        </TouchableOpacity>
    );
};

export default IconButton;

const styles = StyleSheet.create({
    np_button: {
        width: ms(30),
        height: ms(30),
        borderRadius: ms(8),
        borderWidth: ms(1),
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_button_color: {
        backgroundColor: colors.np_text + '0D',
        borderColor: colors.np_text + '0D',
    },
});
