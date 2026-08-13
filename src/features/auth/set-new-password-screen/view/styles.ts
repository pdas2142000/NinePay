import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '@theme';

export const SetNewPasswordFormStyles = StyleSheet.create({
    np_content: {
        gap: ms(12),
    },
    np_form_card: {
        paddingHorizontal: ms(14),
        paddingTop: ms(14),
        paddingBottom: ms(12),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_resend_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(5),
        alignSelf: 'center',
        marginTop: ms(-2),
        paddingHorizontal: ms(10),
        paddingVertical: ms(6),
        borderRadius: ms(20),
        backgroundColor: colors.np_primary + '06',
    },
    np_resend_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: ms(11),
    },
    np_resend_text_link: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
    },
    np_button_box: {
        marginTop: ms(2),
    },
});
