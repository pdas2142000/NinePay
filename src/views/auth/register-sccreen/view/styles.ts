import { StyleSheet } from 'react-native';
import { colors, fonts, haddingFonts, ms } from '../../../../theme';

export const RegisterScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
    },
    np_container_wrapper: {
        flex: 1,
    },
    np_content_header: {
        marginTop: ms(5),
        gap: ms(2),
    },
    np_header_text: {
        color: colors.np_text,
        fontFamily: haddingFonts.Font_600,
        fontSize: ms(20),
    },
    np_sub_header_text: {
        color: colors.np_gray,
        fontFamily: fonts.Font_500,
        fontSize: ms(14),
        lineHeight: ms(18),
    },
    np_form_wrapper: {
        flexGrow: 1,
        paddingTop: ms(20),
    },
    np_image_box: {
        width: '93%',
        height: ms(240),
        marginTop: ms(40),
        alignSelf: 'center',
    },
    np_text_box: {
        alignSelf: 'center',
    },
    np_text: {
        textAlign: 'center',
    },

    /**Re-send otp */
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
