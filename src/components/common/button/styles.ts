/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const ButtonStyles = StyleSheet.create({
    np_button_wrapper: {
        width: '100%',
        borderRadius: ms(100),
        overflow: 'hidden',
        marginTop: ms(20),
    },
    np_button: {
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: ms(10),
        flex: 1,
        paddingHorizontal: ms(16),
        height: '100%',
    },
    np_text: {
        color: colors.np_white,
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
    },
    np_disabled: {
        opacity: 0.6,
    },
});
