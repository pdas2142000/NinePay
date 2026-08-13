/** React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

/** Main Export */
export const LoginScreenStyles = StyleSheet.create({
    np_login_content: {
        gap: ms(12),
    },
    np_login_card: {
        paddingHorizontal: ms(14),
        paddingTop: ms(14),
        paddingBottom: ms(12),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_form_fields: {
        gap: 0,
    },
    np_forget_box: {
        alignItems: 'flex-end',
        alignSelf: 'flex-end',
        marginTop: ms(-2),
        paddingVertical: ms(3),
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
        fontSize: ms(12),
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
    },
    np_footer_container: {
        alignItems: 'center',
        alignSelf: 'center',
        paddingHorizontal: ms(12),
        paddingVertical: ms(7),
        flexDirection: 'row',
        justifyContent: 'center',
        gap: ms(5),
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(20),
        backgroundColor: colors.np_primary + '05',
    },
    np_text: {
        color: colors.np_text + '80',
        fontSize: ms(11),
        fontFamily: fonts.Font_500,
    },
    np_link: {
        color: colors.np_primary,
        fontSize: ms(11),
        fontFamily: fonts.Font_600,
        textDecorationColor: colors.np_primary,
    },
});
