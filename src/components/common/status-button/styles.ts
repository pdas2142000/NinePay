/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { fonts, ms } from '@theme';

export const StatusButtonStyles = StyleSheet.create({
    np_status_button: {
        borderWidth: ms(0.8),
        height: ms(45),
        borderRadius: ms(100),
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: ms(10),
    },
    np_back_text: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
    },
});
