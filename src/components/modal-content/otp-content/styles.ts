import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../theme';

export const OtpContentStyles = StyleSheet.create({
    np_container: {
        padding: ms(16),
    },
    np_text: {
        textAlign: 'center',
        fontFamily: fonts.Font_500,
        color: colors.np_text + '80',
        fontSize: ms(14),
        lineHeight: ms(20),
        marginBottom: ms(20),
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
    np_info_footer_box: {
        backgroundColor: colors.np_secondary + '0D',
        paddingHorizontal: ms(12),
        paddingVertical: ms(7),
        borderRadius: ms(100),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        marginTop: ms(5),
    },
    np_info_circle: {
        width: ms(7),
        height: ms(7),
        borderRadius: ms(100),
        backgroundColor: colors.np_primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_info_text_box: {
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 1,
    },
    np_info_footer_text: {
        fontFamily: fonts.Font_700,
        fontSize: ms(11),
        color: colors.np_primary,
        lineHeight: ms(15),
    },
});
