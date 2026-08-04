/** React Import */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, haddingFonts, ms } from '../../../../../theme';

/** Main Export */
export const VerifyOTPScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        gap: ms(20),
    },
    np_container_wrapper: {
        flex: 1,
        marginTop: ms(20),
    },
    np_content_header: {
        marginTop: ms(5),
        gap: ms(2),
    },
    np_header_text: {
        color: colors.np_black,
        fontFamily: haddingFonts.Font_600,
        fontSize: ms(23),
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
    np_button_wrapper: {
        width: '100%',
        marginTop: ms(24),
        gap: ms(12),
    },
    np_otp_help_card: {
        padding: ms(16),
        borderRadius: ms(15),
        backgroundColor: colors.np_primary + '08',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        gap: ms(10),
    },
    np_otp_help_title: {
        color: colors.np_black,
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
        marginBottom: ms(2),
    },
    np_otp_help_point_row: {
        flexDirection: 'row',
        gap: ms(8),
    },
    np_otp_help_point_text: {
        flex: 1,
        color: colors.np_gray,
        fontFamily: fonts.Font_500,
        fontSize: ms(12.5),
        lineHeight: ms(17),
        marginTop: ms(-4),
    },
});
