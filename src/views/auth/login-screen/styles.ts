/** React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '../../../theme';

/** Main Export */
export const LoginScreenStyles = StyleSheet.create({
    np_forget_box: {
        alignItems: 'flex-end',
    },
    np_remember_container: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    np_checkbox: {
        width: ms(18),
        height: ms(18),
        borderWidth: 1.5,
        borderColor: colors.np_gray + '47',
        borderRadius: ms(4),
        justifyContent: 'center',
        alignItems: 'center',
    },
    np_checked_box: {
        backgroundColor: colors.np_primary,
        borderColor: colors.np_primary + '8A',
    },
    np_inner_tick: {
        width: ms(8),
        height: ms(8),
        backgroundColor: colors.np_white,
        borderRadius: ms(2),
    },
    np_remember_text: {
        marginLeft: ms(8),
        fontSize: ms(14),
        fontFamily: fonts.Font_500,
        color: colors.np_gray,
    },
    np_forgot_text: {
        fontSize: ms(14),
        color: colors.np_orange,
        fontFamily: fonts.Font_500,
        // textDecorationLine: 'underline',
        textDecorationColor: colors.np_orange + '8A',
    },
    np_footer_container: {
        alignItems: 'center',
        marginVertical: ms(10),
        flexDirection: 'row',
        justifyContent: 'center',
        gap: ms(5),
    },
    np_text: {
        color: colors.np_gray,
        fontSize: ms(14),
        fontFamily: fonts.Font_400,
    },
    np_link: {
        color: colors.np_primary,
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        // textDecorationLine: 'underline',
        textDecorationColor: colors.np_primary,
    },
});