import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../theme';

export const SetNewPasswordFormStyles = StyleSheet.create({
    np_container: {
        marginTop: ms(40),
    },
    np_resend_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(5),
        marginTop: ms(10),
    },
    np_resend_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: ms(14),
    },
    np_resend_text_link: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
    },
});
