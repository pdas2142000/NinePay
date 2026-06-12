/**React Imports */
import { TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';

/**Local Import */
import { colors, ms } from '../../../theme';

/**Types */
interface IconButtonProps {
    children: React.ReactNode;
}

/**Main Export */
const IconButton: React.FC<IconButtonProps> = ({ children, ...props }) => {
    return (
        <TouchableOpacity
            // activeOpacity={0.8}
            style={styles.np_button}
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
        backgroundColor: colors.np_text + '0D',
        borderWidth: ms(1),
        borderColor: colors.np_text + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
